import { z } from 'zod';
import {
  ELEMENT_TYPE,
  PIPE_STATUS,
  VALVE_STATUS,
  VALVE_TYPE,
} from '@/shared/constants/elementTypes';

const numberField = (name, label, { min = 0, step = 1, unit } = {}) => ({
  name,
  label,
  kind: 'number',
  min,
  step,
  unit,
});

const selectField = (name, label, options) => ({ name, label, kind: 'select', options });

const optionsFrom = (record) => Object.values(record).map((value) => ({ value, label: value }));

export const ELEMENT_FIELD_META = Object.freeze({
  [ELEMENT_TYPE.JUNCTION]: [
    numberField('elevation', 'Elevation', { min: -1000, step: 1, unit: 'm' }),
    numberField('demand', 'Demand', { min: 0, step: 0.1, unit: 'L/s' }),
  ],
  [ELEMENT_TYPE.RESERVOIR]: [numberField('head', 'Total Head', { min: 0, step: 1, unit: 'm' })],
  [ELEMENT_TYPE.TANK]: [
    numberField('elevation', 'Elevation', { min: -1000, step: 1, unit: 'm' }),
    numberField('initLevel', 'Initial Level', { min: 0, step: 0.1, unit: 'm' }),
    numberField('minLevel', 'Min Level', { min: 0, step: 0.1, unit: 'm' }),
    numberField('maxLevel', 'Max Level', { min: 0, step: 0.1, unit: 'm' }),
    numberField('diameter', 'Diameter', { min: 0, step: 1, unit: 'mm' }),
  ],
  [ELEMENT_TYPE.VALVE]: [
    selectField('valveType', 'Valve Type', optionsFrom(VALVE_TYPE)),
    numberField('diameter', 'Diameter', { min: 0, step: 1, unit: 'mm' }),
    numberField('setting', 'Setting', { min: 0, step: 1 }),
    selectField('status', 'Status', optionsFrom(VALVE_STATUS)),
  ],
  [ELEMENT_TYPE.PIPE]: [
    numberField('length', 'Length', { min: 0, step: 1, unit: 'm' }),
    numberField('diameter', 'Diameter', { min: 0, step: 1, unit: 'mm' }),
    numberField('roughness', 'Roughness', { min: 0, step: 1 }),
    selectField('status', 'Status', optionsFrom(PIPE_STATUS)),
  ],
});

const num = z.coerce.number().finite();

export const ELEMENT_PROPERTY_SCHEMA = Object.freeze({
  [ELEMENT_TYPE.JUNCTION]: z.object({
    elevation: num,
    demand: num.min(0, 'Demand cannot be negative.'),
  }),
  [ELEMENT_TYPE.RESERVOIR]: z.object({
    head: num.min(0, 'Head cannot be negative.'),
  }),
  [ELEMENT_TYPE.TANK]: z.object({
    elevation: num,
    initLevel: num.min(0),
    minLevel: num.min(0),
    maxLevel: num.min(0),
    diameter: num.min(0),
  }),
  [ELEMENT_TYPE.VALVE]: z.object({
    valveType: z.nativeEnum(VALVE_TYPE),
    diameter: num.min(0, 'Diameter cannot be negative.'),
    setting: num,
    status: z.nativeEnum(VALVE_STATUS),
  }),
  [ELEMENT_TYPE.PIPE]: z.object({
    length: num.min(0, 'Length cannot be negative.'),
    diameter: num.min(0, 'Diameter cannot be negative.'),
    roughness: num.min(0, 'Roughness cannot be negative.'),
    status: z.nativeEnum(PIPE_STATUS),
  }),
});

export const getFieldMeta = (type) => ELEMENT_FIELD_META[type] ?? [];
export const getPropertySchema = (type) => ELEMENT_PROPERTY_SCHEMA[type] ?? z.object({});
