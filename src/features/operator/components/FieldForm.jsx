import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { Panel } from '@/shared/components/Panel';
import { Button } from '@/shared/components/Button';
import { TextField, TextAreaField, SelectField } from '@/shared/components/fields';
import { ACTION } from '@/shared/constants/actions';
import { FIELD_CONDITION, FIELD_CONDITION_LABEL } from '@/shared/constants/fieldCondition';
import { fieldSubmissionSchema } from '@/domain/field-task/fieldTaskSchema';

import { usePermissions } from '@/shared/hooks/usePermissions';
import { useAction } from '@/shared/hooks/useAction';
import { useTask } from '@/shared/hooks/useTask';
import { fieldTaskService } from '@/services/fieldTask.service';

const CONDITION_OPTIONS = Object.values(FIELD_CONDITION).map((value) => ({
  value,
  label: FIELD_CONDITION_LABEL[value],
}));

export function FieldForm({ edit, onSubmitted }) {
  const { can } = usePermissions();
  const run = useAction();
  const task = useTask(edit.id);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(fieldSubmissionSchema),
    defaultValues: { observedValue: '', condition: '', notes: '', comment: '', photoName: null },
  });

  if (!can(ACTION.SUBMIT_FIELD_FORM, edit, task)) return null;

  const submit = handleSubmit((values) => {
    const result = run(() => fieldTaskService.submitFieldForm(edit.id, values), {
      success: 'Field form submitted.',
    });
    if (result !== undefined) onSubmitted?.();
  });

  return (
    <Panel title="Submit Field Form">
      <form className="flex flex-col gap-2" onSubmit={submit}>
        <div className="rounded-md bg-accent-soft px-3 py-2 text-xs text-accent-hover">
          {task?.instruction}
        </div>

        <TextField
          label="Observed / measured value"
          placeholder="e.g. 240 mm"
          error={errors.observedValue?.message}
          {...register('observedValue')}
        />
        <SelectField
          label="Condition"
          placeholder="Select condition"
          options={CONDITION_OPTIONS}
          error={errors.condition?.message}
          {...register('condition')}
        />
        <TextAreaField
          label="Notes"
          placeholder="Anything you observed on site…"
          error={errors.notes?.message}
          {...register('notes')}
        />
        <TextAreaField
          label="Comment (optional)"
          placeholder="A short comment for the thread"
          {...register('comment')}
        />
        <label className="flex flex-col gap-1">
          <span className="text-xs font-semibold text-slate-500">Photo attachment (mock)</span>
          <input
            type="file"
            className="w-full rounded-md border border-line-strong bg-white px-3 py-2 text-[13px] file:mr-2 file:rounded file:border-0 file:bg-surface-sunken file:px-2 file:py-1 file:text-xs"
            onChange={(e) => setValue('photoName', e.target.files?.[0]?.name ?? null)}
          />
        </label>

        <Button type="submit" variant="primary" block>
          Submit field form
        </Button>
      </form>
    </Panel>
  );
}
