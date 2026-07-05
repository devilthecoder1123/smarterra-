import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { Button } from '@/shared/components/Button';
import { TextField, SelectField } from '@/shared/components/fields';
import { useAction } from '@/shared/hooks/useAction';
import { getFieldMeta, getPropertySchema } from '@/domain/network/elementSchema';
import { editorService } from '@/services/editor.service';

export function PropertyForm({ element, editId }) {
  const run = useAction();
  const fields = useMemo(() => getFieldMeta(element.type), [element.type]);

  const defaultValues = useMemo(
    () => Object.fromEntries(fields.map((f) => [f.name, element[f.name]])),
    [fields, element],
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm({ resolver: zodResolver(getPropertySchema(element.type)), defaultValues });

  useEffect(() => reset(defaultValues), [reset, defaultValues]);

  const submit = handleSubmit((values) => {
    run(() => editorService.updateElementProperties(editId, element.id, values), {
      success: 'Properties updated.',
    });
  });

  return (
    <form className="flex flex-col gap-2" onSubmit={submit}>
      {fields.map((field) =>
        field.kind === 'select' ? (
          <SelectField
            key={field.name}
            label={field.label}
            options={field.options}
            error={errors[field.name]?.message}
            {...register(field.name)}
          />
        ) : (
          <TextField
            key={field.name}
            type="number"
            step={field.step}
            label={field.label}
            suffix={field.unit}
            error={errors[field.name]?.message}
            {...register(field.name)}
          />
        ),
      )}
      <Button type="submit" variant="primary" size="sm" disabled={!isDirty}>
        Save changes
      </Button>
    </form>
  );
}
