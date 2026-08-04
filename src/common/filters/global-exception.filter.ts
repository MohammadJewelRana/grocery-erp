import {
  ArgumentsHost,
  BadRequestException,
  Catch,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { Request, Response } from 'express';
import { PrismaExceptionHandler } from '../exceptions/handler/prisma.handler';
import { ValidationExceptionHandler } from '../exceptions/handler/validation.handler.ts';
import { HttpExceptionHandler } from '../exceptions/handler/http.handler';
import { UnknownExceptionHandler } from '../exceptions/handler/unknown.handler';
import { ERROR_CODES } from '../constants/error-codes';

 

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();

    const request = ctx.getRequest<Request>();
    const response = ctx.getResponse<Response>();

    let result;

    // Prisma Error
    if (
      exception instanceof Prisma.PrismaClientKnownRequestError
    ) {
      result = PrismaExceptionHandler.handle(exception);
    }

    // Validation Error
    else if (exception instanceof BadRequestException) {
      result = ValidationExceptionHandler.handle(exception);
    }

    // HTTP Error
    else if (exception instanceof HttpException) {
      result = HttpExceptionHandler.handle(exception);
    }

    // Unknown Error
    else {
      result = UnknownExceptionHandler.handle();
    }

    response.status(result.statusCode).json({
      success: false,

      statusCode: result.statusCode,

      code: result.code ?? ERROR_CODES.UNKNOWN,

      message: result.message,

      timestamp: new Date().toISOString(),

      path: request.originalUrl,

      errors: result.errors,
    });
  }
}