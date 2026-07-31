import { BadRequestException } from '@nestjs/common';

export class ValidationExceptionHandler {
  static handle(exception: BadRequestException) {
    const response = exception.getResponse() as any;

    const errors =
      Array.isArray(response.message)
        ? response.message.map((message: string) => ({
            field: '',
            message,
          }))
        : [];

    return {
      statusCode: 400,

      message: 'Validation Failed',

      errors,
    };
  }
}