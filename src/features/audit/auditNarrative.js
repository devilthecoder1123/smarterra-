import { AUDIT_TYPE } from '@/shared/constants/auditTypes';
import { FIELD_CONDITION_LABEL } from '@/shared/constants/fieldCondition';
import { getUserById } from '@/shared/data/users';
import { humanizeFieldName } from '@/shared/utils/format';

export const describeAuditDetail = (event) => {
  const p = event.payload ?? {};
  switch (event.type) {
    case AUDIT_TYPE.ELEMENT_ADDED:
      return `${p.elementType} ${p.elementId}`;
    case AUDIT_TYPE.ELEMENT_REMOVED:
      return p.cascadedIds?.length
        ? `${p.elementType} ${p.elementId} (+${p.cascadedIds.length} attached pipe${p.cascadedIds.length > 1 ? 's' : ''})`
        : `${p.elementType} ${p.elementId}`;
    case AUDIT_TYPE.ELEMENT_UPDATED:
      return (p.changes ?? [])
        .map((c) => `${humanizeFieldName(c.field)} ${c.from} → ${c.to}`)
        .join(', ');
    case AUDIT_TYPE.PIPE_SPLIT:
      return `${p.originalPipeId} → ${p.newPipeIds?.join(' + ')} at ${p.junctionId}`;
    case AUDIT_TYPE.TASK_ASSIGNED: {
      const operator = getUserById(p.assignedOperatorId);
      return operator ? `to ${operator.name}: “${p.instruction}”` : p.instruction;
    }
    case AUDIT_TYPE.FIELD_SUBMITTED:
      return `${p.observedValue} · ${FIELD_CONDITION_LABEL[p.condition] ?? p.condition}`;
    case AUDIT_TYPE.REJECTED:
      return p.reason ? `“${p.reason}”` : '';
    case AUDIT_TYPE.PUBLISHED:
      return p.networkVersion ? `network v${p.networkVersion}` : '';
    default:
      return '';
  }
};

export const auditActorName = (event) => getUserById(event.actorId)?.name ?? 'Unknown';
