import { Badge } from '@/shared/components/Badge';
import { EDIT_STATUS_LABEL, EDIT_STATUS_INTENT } from '@/shared/constants/editStatus';

export function EditStatusBadge({ status }) {
  return <Badge intent={EDIT_STATUS_INTENT[status]}>{EDIT_STATUS_LABEL[status]}</Badge>;
}
