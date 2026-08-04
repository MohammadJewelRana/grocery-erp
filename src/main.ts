import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module';
import { GlobalExceptionFilter } from './common/filters/global-exception.filter';
import { Reflector } from '@nestjs/core';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  /*
  |--------------------------------------------------------------------------
  | Global Prefix
  |--------------------------------------------------------------------------
  */

  app.setGlobalPrefix('api/v1');

  /*
  |--------------------------------------------------------------------------
  | CORS
  |--------------------------------------------------------------------------
  */

  app.enableCors({
    origin: true,
    credentials: true,
  });

  /*
  |--------------------------------------------------------------------------
  | Global Validation Pipe
  |--------------------------------------------------------------------------
  */

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,

      whitelist: true,

      forbidNonWhitelisted: true,

      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );





  const reflector = app.get(Reflector);

app.useGlobalInterceptors(
  new ResponseInterceptor(reflector),
);


  /*
  |--------------------------------------------------------------------------
  | Global Exception Filter //error handler
  |--------------------------------------------------------------------------
  */

  app.useGlobalFilters(new GlobalExceptionFilter());

  /*
  |--------------------------------------------------------------------------
  | Graceful Shutdown
  |--------------------------------------------------------------------------
  */

  app.enableShutdownHooks();

  /*
  |--------------------------------------------------------------------------
  | Server
  |--------------------------------------------------------------------------
  */

  const port = process.env.PORT ?? 5000;

  await app.listen(port);

  console.log(`
=========================================
🚀 Grocery ERP API Started Successfully
=========================================

Environment : ${process.env.NODE_ENV}

Port        : ${port}

URL         : http://localhost:${port}/api/v1

=========================================
`);
}

bootstrap();
