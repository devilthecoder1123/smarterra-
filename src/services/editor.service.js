import { useEditStore } from '@/store/editStore';
import { ACTION } from '@/shared/constants/actions';
import { AUDIT_TYPE } from '@/shared/constants/auditTypes';
import { ROLE } from '@/shared/constants/roles';
import { now } from '@/shared/utils/clock';
import { DomainError, InvariantError, PermissionError } from '@/domain/shared/errors';

import { createEdit, changeCount } from '@/domain/edit/edit';
import { EDIT_EVENT, assertTransition } from '@/domain/edit/stateMachine';
import { upsertInPatch, deleteInPatch } from '@/domain/edit/patch';
import {
  applyPatch,
  getElement,
  removeElement as removeFromNetwork,
} from '@/domain/network/network';
import { createNode, createPipe, createJunction, isNode, isPipe } from '@/domain/network/elements';
import {
  polylineLengthMeters,
  nearestPointOnPolyline,
  splitPipeGeometry,
} from '@/domain/geometry/geometry';

import { permissionService } from '@/services/permission.service';
import { auditService } from '@/services/audit.service';
import {
  requireCurrentUser,
  requireEdit,
  getPublishedNetwork,
  getNetworkVersion,
} from '@/services/serviceContext';

const projectionOf = (edit) => applyPatch(getPublishedNetwork(), edit.changes);

const diffFields = (before, after) =>
  Object.keys(after)
    .filter((key) => JSON.stringify(before[key]) !== JSON.stringify(after[key]))
    .map((key) => ({ field: key, from: before[key], to: after[key] }));

export const editorService = {
  createDraftEdit({ title, description = '' }) {
    const user = requireCurrentUser();
    if (user.role !== ROLE.EDITOR) {
      throw new PermissionError('Only Editors can create edits.');
    }
    if (!title?.trim()) throw new DomainError('An edit needs a title.');

    const edit = createEdit({
      authorId: user.id,
      title: title.trim(),
      description: description.trim(),
      baseVersion: getNetworkVersion(),
      timestamp: now(),
    });
    auditService.recordAudit(edit, { type: AUDIT_TYPE.EDIT_CREATED, actorId: user.id });
    useEditStore.getState().addEdit(edit);
    return edit.id;
  },

  updateElementProperties(editId, elementId, props) {
    const user = requireCurrentUser();
    const edit = requireEdit(editId);
    permissionService.assertCan(ACTION.EDIT_ELEMENT, { edit });

    const current = getElement(projectionOf(edit), elementId);
    if (!current) throw new DomainError(`Element "${elementId}" does not exist in this edit.`);

    const updated = { ...current, ...props };
    const changes = diffFields(current, updated);
    if (changes.length === 0) return;

    useEditStore.getState().updateEdit(editId, (draft) => {
      upsertInPatch(draft.changes, updated);
      draft.updatedAt = now();
      auditService.recordAudit(draft, {
        type: AUDIT_TYPE.ELEMENT_UPDATED,
        actorId: user.id,
        payload: { elementId, elementType: current.type, changes },
      });
    });
  },

  addNode(editId, type, coordinates) {
    const user = requireCurrentUser();
    const edit = requireEdit(editId);
    permissionService.assertCan(ACTION.ADD_ELEMENT, { edit });

    const node = createNode(type, { coordinates });
    useEditStore.getState().updateEdit(editId, (draft) => {
      upsertInPatch(draft.changes, node);
      draft.updatedAt = now();
      auditService.recordAudit(draft, {
        type: AUDIT_TYPE.ELEMENT_ADDED,
        actorId: user.id,
        payload: { elementId: node.id, elementType: node.type },
      });
    });
    return node.id;
  },

  addPipe(editId, startId, endId) {
    const user = requireCurrentUser();
    const edit = requireEdit(editId);
    permissionService.assertCan(ACTION.ADD_ELEMENT, { edit });
    if (startId === endId) throw new InvariantError('A pipe must connect two distinct nodes.');

    const projection = projectionOf(edit);
    const start = getElement(projection, startId);
    const end = getElement(projection, endId);
    if (!isNode(start) || !isNode(end)) {
      throw new InvariantError('A pipe can only connect two nodes.');
    }

    const coordinates = [start.coordinates, end.coordinates];
    const pipe = createPipe({
      start: startId,
      end: endId,
      coordinates,
      length: Number(polylineLengthMeters(coordinates).toFixed(2)),
    });

    useEditStore.getState().updateEdit(editId, (draft) => {
      upsertInPatch(draft.changes, pipe);
      draft.updatedAt = now();
      auditService.recordAudit(draft, {
        type: AUDIT_TYPE.ELEMENT_ADDED,
        actorId: user.id,
        payload: { elementId: pipe.id, elementType: pipe.type },
      });
    });
    return pipe.id;
  },

  removeElement(editId, elementId) {
    const user = requireCurrentUser();
    const edit = requireEdit(editId);
    permissionService.assertCan(ACTION.REMOVE_ELEMENT, { edit });

    const projection = projectionOf(edit);
    const element = getElement(projection, elementId);
    if (!element) throw new DomainError(`Element "${elementId}" does not exist in this edit.`);

    const { removedIds } = removeFromNetwork(projection, elementId);
    const published = getPublishedNetwork();

    useEditStore.getState().updateEdit(editId, (draft) => {
      for (const id of removedIds) deleteInPatch(draft.changes, id, published);
      draft.updatedAt = now();
      auditService.recordAudit(draft, {
        type: AUDIT_TYPE.ELEMENT_REMOVED,
        actorId: user.id,
        payload: {
          elementId,
          elementType: element.type,
          cascadedIds: removedIds.filter((id) => id !== elementId),
        },
      });
    });
    return removedIds;
  },

  splitPipe(editId, pipeId, clickPoint) {
    const user = requireCurrentUser();
    const edit = requireEdit(editId);
    permissionService.assertCan(ACTION.ADD_ELEMENT, { edit });

    const pipe = getElement(projectionOf(edit), pipeId);
    if (!isPipe(pipe)) throw new InvariantError('Only a pipe can be split.');

    const projection = nearestPointOnPolyline(clickPoint, pipe.coordinates);
    const junction = createJunction({ coordinates: projection.point });
    const geo = splitPipeGeometry(
      pipe,
      projection.point,
      projection.segmentIndex,
      projection.fraction,
    );

    const shared = { diameter: pipe.diameter, roughness: pipe.roughness, status: pipe.status };
    const pipeA = createPipe({
      start: pipe.start,
      end: junction.id,
      coordinates: geo.firstCoords,
      length: geo.firstLength,
      ...shared,
    });
    const pipeB = createPipe({
      start: junction.id,
      end: pipe.end,
      coordinates: geo.secondCoords,
      length: geo.secondLength,
      ...shared,
    });

    const published = getPublishedNetwork();
    useEditStore.getState().updateEdit(editId, (draft) => {
      deleteInPatch(draft.changes, pipeId, published);
      upsertInPatch(draft.changes, junction);
      upsertInPatch(draft.changes, pipeA);
      upsertInPatch(draft.changes, pipeB);
      draft.updatedAt = now();
      auditService.recordAudit(draft, {
        type: AUDIT_TYPE.PIPE_SPLIT,
        actorId: user.id,
        payload: {
          originalPipeId: pipeId,
          junctionId: junction.id,
          newPipeIds: [pipeA.id, pipeB.id],
        },
      });
    });
    return { junctionId: junction.id, pipeAId: pipeA.id, pipeBId: pipeB.id };
  },

  submitForApproval(editId) {
    const user = requireCurrentUser();
    const edit = requireEdit(editId);
    permissionService.assertCan(ACTION.SUBMIT_FOR_APPROVAL, { edit });
    if (changeCount(edit) === 0) {
      throw new InvariantError('This edit has no changes to submit.');
    }
    const nextStatus = assertTransition(EDIT_EVENT.SUBMIT_FOR_APPROVAL, edit.status);

    useEditStore.getState().updateEdit(editId, (draft) => {
      draft.status = nextStatus;
      draft.rejectionReason = null;
      draft.updatedAt = now();
      auditService.recordAudit(draft, {
        type: AUDIT_TYPE.SUBMITTED_FOR_APPROVAL,
        actorId: user.id,
      });
    });
  },
};
