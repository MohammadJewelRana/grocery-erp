import { ValidationErrorItem } from './validation-error.interface';

export interface ApiErrorResponse {
  success: false;

  statusCode: number;

  code?: string;

  message: string;

  path: string;

  timestamp: string;

  errors?: ValidationErrorItem[];
}