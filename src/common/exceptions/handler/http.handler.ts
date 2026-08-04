import { HttpException } from '@nestjs/common';

export class HttpExceptionHandler {
  static handle(exception: HttpException) {
    const statusCode = exception.getStatus();

    const response = exception.getResponse();

    if (typeof response === 'string') {
      return {
        statusCode,
        message: response,
        errors: [],
      };
    }

    const error = response as Record<string, any>;

    return {
      statusCode,

      message: error.message ?? 'Request Failed',

      errors: error.errors ?? [],
    };
  }
}