export class UnknownExceptionHandler {
  static handle() {
    return {
      statusCode: 500,

      message: 'Internal Server Error',

      errors: [],
    };
  }
}