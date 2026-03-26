export class AppError extends Error {
  details?: unknown;
  statusCode: number;

  constructor(message: string, statusCode: number, details?: unknown) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.details = details;
  }
}
