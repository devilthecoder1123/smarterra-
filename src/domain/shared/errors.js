export class DomainError extends Error {
  constructor(message) {
    super(message);
    this.name = 'DomainError';
  }
}

export class PermissionError extends DomainError {
  constructor(message = 'You do not have permission to perform this action.') {
    super(message);
    this.name = 'PermissionError';
  }
}

export class IllegalTransitionError extends DomainError {
  constructor(message) {
    super(message);
    this.name = 'IllegalTransitionError';
  }
}

export class InvariantError extends DomainError {
  constructor(message) {
    super(message);
    this.name = 'InvariantError';
  }
}
