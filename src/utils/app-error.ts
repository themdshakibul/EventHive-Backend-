import type { TFieldError } from "./http-response.js";

export class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public errors?: TFieldError[],
  ) {
    super(message);
    this.name = "AppError";
  }
}
