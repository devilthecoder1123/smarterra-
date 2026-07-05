import { useState } from 'react';

import { Modal } from '@/shared/components/Modal';
import { Button } from '@/shared/components/Button';
import { TextAreaField } from '@/shared/components/fields';
import { useAction } from '@/shared/hooks/useAction';
import { approvalService } from '@/services/approval.service';

export function RejectModal({ edit, open, onClose }) {
  const [reason, setReason] = useState('');
  const run = useAction();

  const submit = () => {
    const result = run(() => approvalService.reject(edit.id, reason), {
      success: 'Edit rejected and returned to the editor.',
    });
    if (result !== undefined) {
      setReason('');
      onClose();
    }
  };

  return (
    <Modal
      open={open}
      title="Reject Edit"
      onClose={onClose}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="danger" onClick={submit} disabled={!reason.trim()}>
            Reject
          </Button>
        </>
      }
    >
      <TextAreaField
        label="Reason for rejection"
        placeholder="Explain what needs to change. This is recorded and shown to the editor."
        value={reason}
        onChange={(e) => setReason(e.target.value)}
      />
    </Modal>
  );
}
