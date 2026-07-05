import { ELEMENT_TYPE, PIPE_STATUS } from '@/shared/constants/elementTypes';
import { DIFF_KIND } from '@/domain/edit/diff';

const NODE_COLOR = {
  [ELEMENT_TYPE.JUNCTION]: '#2563eb',
  [ELEMENT_TYPE.RESERVOIR]: '#0891b2',
  [ELEMENT_TYPE.TANK]: '#059669',
  [ELEMENT_TYPE.VALVE]: '#d97706',
};

const NODE_RADIUS = {
  [ELEMENT_TYPE.JUNCTION]: 6,
  [ELEMENT_TYPE.RESERVOIR]: 9,
  [ELEMENT_TYPE.TANK]: 8,
  [ELEMENT_TYPE.VALVE]: 7,
};

const DIFF_ACCENT = {
  [DIFF_KIND.ADDED]: '#16a34a',
  [DIFF_KIND.MODIFIED]: '#d97706',
};

const SELECTED_COLOR = '#dc2626';

export const toLatLng = ([lng, lat]) => [lat, lng];
export const lineToLatLngs = (coordinates) => coordinates.map(toLatLng);
export const fromLatLng = (latlng) => [latlng.lng, latlng.lat];

export const nodeStyle = (element, { selected, diffKind } = {}) => {
  const baseColor = NODE_COLOR[element.type] ?? '#64748b';
  const accent = diffKind ? DIFF_ACCENT[diffKind] : null;
  const color = selected ? SELECTED_COLOR : (accent ?? baseColor);
  return {
    radius: (NODE_RADIUS[element.type] ?? 6) + (selected ? 2 : 0),
    pathOptions: {
      color,
      weight: selected ? 3 : accent ? 3 : 1.5,
      fillColor: baseColor,
      fillOpacity: 0.9,
      dashArray: diffKind === DIFF_KIND.ADDED ? '4 3' : undefined,
    },
  };
};

export const pipeStyle = (pipe, { selected, diffKind } = {}) => {
  const closed = pipe.status === PIPE_STATUS.CLOSED;
  const accent = diffKind ? DIFF_ACCENT[diffKind] : null;
  const color = selected ? SELECTED_COLOR : (accent ?? (closed ? '#dc2626' : '#475569'));
  return {
    color,
    weight: selected ? 6 : Math.max(2, Math.min(8, (pipe.diameter ?? 100) / 60)),
    opacity: closed ? 0.6 : 0.9,
    dashArray: closed ? '6 4' : diffKind === DIFF_KIND.ADDED ? '10 6' : undefined,
  };
};
