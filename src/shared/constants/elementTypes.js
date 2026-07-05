export const ELEMENT_TYPE = Object.freeze({
  JUNCTION: 'junction',
  RESERVOIR: 'reservoir',
  TANK: 'tank',
  VALVE: 'valve',
  PIPE: 'pipe',
});

export const ELEMENT_LABEL = Object.freeze({
  [ELEMENT_TYPE.JUNCTION]: 'Junction',
  [ELEMENT_TYPE.RESERVOIR]: 'Reservoir',
  [ELEMENT_TYPE.TANK]: 'Tank',
  [ELEMENT_TYPE.VALVE]: 'Valve',
  [ELEMENT_TYPE.PIPE]: 'Pipe',
});

export const NODE_TYPES = Object.freeze([
  ELEMENT_TYPE.JUNCTION,
  ELEMENT_TYPE.RESERVOIR,
  ELEMENT_TYPE.TANK,
  ELEMENT_TYPE.VALVE,
]);

export const LINK_TYPES = Object.freeze([ELEMENT_TYPE.PIPE]);

export const isNodeType = (type) => NODE_TYPES.includes(type);
export const isLinkType = (type) => LINK_TYPES.includes(type);

export const PIPE_STATUS = Object.freeze({ OPEN: 'open', CLOSED: 'closed' });
export const VALVE_STATUS = Object.freeze({ ACTIVE: 'active', INACTIVE: 'inactive' });
export const VALVE_TYPE = Object.freeze({
  PRV: 'PRV',
  PSV: 'PSV',
  PBV: 'PBV',
  FCV: 'FCV',
  TCV: 'TCV',
  GPV: 'GPV',
});
