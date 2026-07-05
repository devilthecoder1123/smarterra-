export const createFieldTask = ({ instruction, assignedOperatorId, assignedBy, timestamp }) => ({
  instruction: instruction.trim(),
  assignedOperatorId,
  assignedBy,
  assignedAt: timestamp,
  submission: null,
});

export const createFieldSubmission = ({
  observedValue,
  condition,
  notes = '',
  comment = '',
  photoName = null,
  submittedBy,
  timestamp,
}) => ({
  observedValue,
  condition,
  notes: notes.trim(),
  comment: comment.trim(),
  photoName,
  submittedBy,
  submittedAt: timestamp,
});
