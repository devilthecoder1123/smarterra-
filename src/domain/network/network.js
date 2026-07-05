import { ELEMENT_TYPE, isNodeType, isLinkType } from '@/shared/constants/elementTypes';
import { isPipe } from '@/domain/network/elements';
import { nearestPointOnPolyline } from '@/domain/geometry/geometry';

export const createEmptyNetwork = () => ({ byId: {}, allIds: [] });

export const fromElements = (elements) => {
  const byId = {};
  const allIds = [];
  for (const element of elements) {
    byId[element.id] = element;
    allIds.push(element.id);
  }
  return { byId, allIds };
};

export const toElements = (network) => network.allIds.map((id) => network.byId[id]);

export const getElement = (network, id) => network.byId[id];

export const getNodes = (network) =>
  toElements(network).filter((element) => isNodeType(element.type));

export const getLinks = (network) =>
  toElements(network).filter((element) => isLinkType(element.type));

export const getPipes = (network) =>
  toElements(network).filter((element) => element.type === ELEMENT_TYPE.PIPE);

export const incidentPipes = (network, nodeId) =>
  getPipes(network).filter((pipe) => pipe.start === nodeId || pipe.end === nodeId);

export const upsertElement = (network, element) => {
  const exists = Boolean(network.byId[element.id]);
  return {
    byId: { ...network.byId, [element.id]: element },
    allIds: exists ? network.allIds : [...network.allIds, element.id],
  };
};

export const removeElement = (network, id) => {
  const element = network.byId[id];
  if (!element) return { network, removedIds: [] };

  const removedIds = new Set([id]);
  if (isNodeType(element.type)) {
    for (const pipe of incidentPipes(network, id)) {
      removedIds.add(pipe.id);
    }
  }

  const byId = {};
  const allIds = [];
  for (const currentId of network.allIds) {
    if (removedIds.has(currentId)) continue;
    byId[currentId] = network.byId[currentId];
    allIds.push(currentId);
  }

  return { network: { byId, allIds }, removedIds: [...removedIds] };
};

export const applyPatch = (network, changes) => {
  let next = network;

  for (const id of changes.deletes ?? []) {
    next = removeElement(next, id).network;
  }
  for (const id of Object.keys(changes.upserts ?? {})) {
    next = upsertElement(next, changes.upserts[id]);
  }

  return next;
};

export const findNearestPipe = (network, point, maxDistanceMeters = 25) => {
  let best = null;
  for (const pipe of getPipes(network)) {
    if (!isPipe(pipe) || !Array.isArray(pipe.coordinates) || pipe.coordinates.length < 2) {
      continue;
    }
    const projection = nearestPointOnPolyline(point, pipe.coordinates);
    if (
      projection.distance <= maxDistanceMeters &&
      (!best || projection.distance < best.distance)
    ) {
      best = { pipe, ...projection };
    }
  }
  return best;
};
