import { Prisma } from '@prisma/client';

import { prismaErrorMap } from '../prisma-error-map';

export class PrismaExceptionHandler {
  static handle(
    exception: Prisma.PrismaClientKnownRequestError,
  ) {
    const mapped =
      prismaErrorMap[exception.code];

    if (!mapped) {
      return {
        statusCode: 500,

        message: 'Database Error',

        errors: [],
      };
    }

    return {
      statusCode: mapped.statusCode,

      message: mapped.message,

      errors: [],
    };
  }
}