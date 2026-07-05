import { createElementId } from '@/domain/shared/id';
import {
  ELEMENT_TYPE,
  isNodeType,
  isLinkType,
  PIPE_STATUS,
  VALVE_STATUS,
  VALVE_TYPE,
} from '@/shared/constants/elementTypes';

export const isNode = (element) => Boolean(element) && isNodeType(element.type);
export const isLink = (element) => Boolean(element) && isLinkType(element.type);
export const isPipe = (element) => element?.type === ELEMENT_TYPE.PIPE;

export const createJunction = ({ id, coordinates, elevation = 0, demand = 0 }) => ({
  id: id ?? createElementId(ELEMENT_TYPE.JUNCTION),
  type: ELEMENT_TYPE.JUNCTION,
  coordinates,
  elevation,
  demand,
});

export const createReservoir = ({ id, coordinates, head = 0 }) => ({
  id: id ?? createElementId(ELEMENT_TYPE.RESERVOIR),
  type: ELEMENT_TYPE.RESERVOIR,
  coordinates,
  head,
});

export const createTank = ({
  id,
  coordinates,
  elevation = 0,
  initLevel = 0,
  minLevel = 0,
  maxLevel = 0,
  diameter = 0,
}) => ({
  id: id ?? createElementId(ELEMENT_TYPE.TANK),
  type: ELEMENT_TYPE.TANK,
  coordinates,
  elevation,
  initLevel,
  minLevel,
  maxLevel,
  diameter,
});

export const createValve = ({
  id,
  coordinates,
  valveType = VALVE_TYPE.PRV,
  diameter = 100,
  setting = 0,
  status = VALVE_STATUS.ACTIVE,
}) => ({
  id: id ?? createElementId(ELEMENT_TYPE.VALVE),
  type: ELEMENT_TYPE.VALVE,
  coordinates,
  valveType,
  diameter,
  setting,
  status,
});

export const createPipe = ({
  id,
  start,
  end,
  coordinates,
  length = 0,
  diameter = 100,
  roughness = 130,
  status = PIPE_STATUS.OPEN,
}) => ({
  id: id ?? createElementId(ELEMENT_TYPE.PIPE),
  type: ELEMENT_TYPE.PIPE,
  start,
  end,
  coordinates,
  length,
  diameter,
  roughness,
  status,
});

export const createNode = (type, args) => {
  switch (type) {
    case ELEMENT_TYPE.JUNCTION:
      return createJunction(args);
    case ELEMENT_TYPE.RESERVOIR:
      return createReservoir(args);
    case ELEMENT_TYPE.TANK:
      return createTank(args);
    case ELEMENT_TYPE.VALVE:
      return createValve(args);
    default:
      throw new Error(`Unknown node type: ${type}`);
  }
};
