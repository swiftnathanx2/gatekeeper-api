export class AppError extends Error {
  constructor(status, code, message, issues) {
    super(message);

    this.name = this.constructor.name;
    this.status = status;
    this.message = message;
    this.issues = issues;
  }
}

export class BadRequest extends AppError {
  constructor(message = 'Bad requests', issues) {
    super(message, 400, issues);
  }
}

export class NotFound extends AppError {
  constructor(message = 'Not Found') {
    super(message, 404);
  }
}

export class ConflictError extends AppError {
  constructor(message = 'Conflict') {
    super(message, 409);
  }
}
