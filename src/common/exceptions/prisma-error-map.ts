export const prismaErrorMap: Record<
  string,
  {
    statusCode: number;

    message: string;
  }
> = {
  P2002: {
    statusCode: 409,
    message: 'Resource already exists',
  },

  P2025: {
    statusCode: 404,
    message: 'Resource not found',
  },

  P2003: {
    statusCode: 400,
    message: 'Invalid relation',
  },

  P2014: {
    statusCode: 400,
    message: 'Invalid reference',
  },
};