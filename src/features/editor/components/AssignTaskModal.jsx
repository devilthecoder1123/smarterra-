import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { Modal } from '@/shared/components/Modal';
import { Button } from '@/shared/components/Button';
import { SelectField, TextAreaField } from '@/shared/components/fields';
import { getUsersByRole } from '@/shared/data/users';
import { ROLE } from '@/shared/constants/roles';
import { assignTaskSchema } from '@/domain/field-task/fieldTaskSchema';
import { useAction } from '@/shared/hooks/useAction';
import { fieldTaskService } from '@/services/fieldTask.service';

export function AssignTaskModal({ edit, open, onClose }) {
  const run = useAction();
  const operators = getUsersByRole(ROLE.OPERATOR).map((u) => ({ value: u.id, label: u.name }));

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(assignTaskSchema),
    defaultValues: { assignedOperatorId: '', instruction: '' },
  });

  const submit = handleSubmit((values) => {
    const result = run(() => fieldTaskService.assignTask(edit.id, values), {
      success: 'Field task assigned.',
    });
    if (result !== undefined) {
      reset();
      onClose();
    }
  });

  return (
    <Modal
      open={open}
      title="Assign Field Task"
      onClose={onClose}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={submit}>
            Assign
          </Button>
        </>
      }
    >
      <form className="flex flex-col gap-3" onSubmit={submit}>
        <SelectField
          label="Operator"
          placeholder="Select an operator"
          options={operators}
          error={errors.assignedOperatorId?.message}
          {...register('assignedOperatorId')}
        />
        <TextAreaField
          label="Instruction"
          placeholder="e.g. Verify the actual diameter of pipe P2 at the junction."
          error={errors.instruction?.message}
          {...register('instruction')}
        />
      </form>
    </Modal>
  );
}
