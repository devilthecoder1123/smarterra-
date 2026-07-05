import { useMemo, useCallback } from 'react';
import { useUiStore } from '@/store/uiStore';
import {
  WORKSPACE_MODE,
  LAYER_VIEW,
  ADD_MODE_TO_TYPE,
} from '@/features/network-map/workspace.constants';
import { fromLatLng } from '@/features/network-map/mapStyle';

import { useEdit } from '@/shared/hooks/useEdits';
import { usePublishedNetwork, useEditProjection } from '@/shared/hooks/useNetwork';
import { usePermissions } from '@/shared/hooks/usePermissions';
import { useAction } from '@/shared/hooks/useAction';

import { ACTION } from '@/shared/constants/actions';
import { ELEMENT_TYPE } from '@/shared/constants/elementTypes';
import { getElement, findNearestPipe } from '@/domain/network/network';
import { computeDiff } from '@/domain/edit/diff';
import { editorService } from '@/services/editor.service';

const SPLIT_TOLERANCE_M = 40;

export function useWorkspace() {
  const run = useAction();
  const { can } = usePermissions();

  const activeEditId = useUiStore((s) => s.activeEditId);
  const selectedElementId = useUiStore((s) => s.selectedElementId);
  const mode = useUiStore((s) => s.mode);
  const connectStartId = useUiStore((s) => s.connectStartId);
  const layerView = useUiStore((s) => s.layerView);

  const setActiveEdit = useUiStore((s) => s.setActiveEdit);
  const selectElement = useUiStore((s) => s.selectElement);
  const setMode = useUiStore((s) => s.setMode);
  const setConnectStart = useUiStore((s) => s.setConnectStart);
  const setLayerView = useUiStore((s) => s.setLayerView);

  const activeEdit = useEdit(activeEditId);
  const published = usePublishedNetwork();
  const projection = useEditProjection(activeEdit);

  const showProposed = layerView === LAYER_VIEW.PROPOSED && Boolean(activeEdit);
  const network = showProposed ? projection : published;
  const canEdit = can(ACTION.ADD_ELEMENT, activeEdit);

  const selectedElement = selectedElementId ? getElement(network, selectedElementId) : null;

  const diffByElement = useMemo(() => {
    if (!showProposed) return {};
    const map = {};
    for (const entry of computeDiff(published, activeEdit.changes)) {
      map[entry.elementId] = entry.kind;
    }
    return map;
  }, [showProposed, published, activeEdit]);

  const handleMapClick = useCallback(
    (latlng) => {
      const point = fromLatLng(latlng);

      if (ADD_MODE_TO_TYPE[mode]) {
        if (!canEdit) return;
        const type = ADD_MODE_TO_TYPE[mode];

        if (type === ELEMENT_TYPE.JUNCTION) {
          const hit = findNearestPipe(network, point, SPLIT_TOLERANCE_M);
          if (hit) {
            run(() => editorService.splitPipe(activeEditId, hit.pipe.id, point), {
              success: 'Pipe split at the new junction.',
            });
            return;
          }
        }

        const id = run(() => editorService.addNode(activeEditId, type, point), {
          success: `Added ${type}.`,
        });
        if (id) selectElement(id);
        return;
      }

      if (mode === WORKSPACE_MODE.SPLIT_PIPE) {
        if (!canEdit) return;
        const hit = findNearestPipe(network, point, SPLIT_TOLERANCE_M);
        if (!hit) return;
        run(() => editorService.splitPipe(activeEditId, hit.pipe.id, point), {
          success: 'Pipe split at the new junction.',
        });
        return;
      }

      if (mode === WORKSPACE_MODE.SELECT) selectElement(null);
    },
    [mode, canEdit, activeEditId, network, run, selectElement],
  );

  const handleNodeClick = useCallback(
    (nodeId) => {
      if (mode === WORKSPACE_MODE.CONNECT_PIPE && canEdit) {
        if (!connectStartId) {
          setConnectStart(nodeId);
          return;
        }
        if (connectStartId === nodeId) return;
        run(() => editorService.addPipe(activeEditId, connectStartId, nodeId), {
          success: 'Pipe connected.',
        });
        setConnectStart(null);
        return;
      }
      selectElement(nodeId);
    },
    [mode, canEdit, connectStartId, activeEditId, run, selectElement, setConnectStart],
  );

  const handlePipeClick = useCallback(
    (pipeId, latlng) => {
      if (mode === WORKSPACE_MODE.SPLIT_PIPE && canEdit) {
        run(() => editorService.splitPipe(activeEditId, pipeId, fromLatLng(latlng)), {
          success: 'Pipe split at the new junction.',
        });
        return;
      }
      selectElement(pipeId);
    },
    [mode, canEdit, activeEditId, run, selectElement],
  );

  return {
    activeEdit,
    activeEditId,
    network,
    layerView,
    showProposed,
    mode,
    connectStartId,
    selectedElementId,
    selectedElement,
    diffByElement,
    canEdit,
    setActiveEdit,
    selectElement,
    setMode,
    setLayerView,
    handleMapClick,
    handleNodeClick,
    handlePipeClick,
  };
}
