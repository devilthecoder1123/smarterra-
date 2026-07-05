import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { Modal } from '@/shared/components/Modal';
import { Button } from '@/shared/components/Button';
import { TextField, TextAreaField } from '@/shared/components/fields';
import { useAction } from '@/shared/hooks/useAction';
import { editorService } from '@/services/editor.service';

const schema = z.object({
  title: z.string().trim().min(3, 'Give the edit a short title (min 3 chars).').max(80),
  description: z.string().trim().max(300).optional().default(''),
});

export function NewEditModal({ open, onClose, onCreated }) {
  const run = useAction();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema), defaultValues: { title: '', description: '' } });

  const submit = handleSubmit((values) => {
    const id = run(() => editorService.createDraftEdit(values), { success: 'Draft edit created.' });
    if (id) {
      onCreated?.(id);
      reset();
      onClose();
    }
  });

  return (
    <Modal
      open={open}
      title="New Edit"
      onClose={onClose}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={submit}>
            Create Edit
          </Button>
        </>
      }
    >
      <form className="flex flex-col gap-3" onSubmit={submit}>
        <TextField
          label="Title"
          placeholder="e.g. Correct P2 diameter"
          error={errors.title?.message}
          {...register('title')}
        />
        <TextAreaField
          label="Description (optional)"
          placeholder="What is this change about?"
          error={errors.description?.message}
          {...register('description')}
        />
      </form>
    </Modal>
  );
}
