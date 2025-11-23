import { HttpAdapterHost, NestFactory, Reflector, } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import helmet from 'helmet'
import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

import * as dotenv from 'dotenv'
dotenv.config()

async function bootstrap() {

  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.enableCors({
    origin: 'http://localhost:3001',
    credentials: true,
  })


  app.useBodyParser('json')
  app.use(helmet())
  app.setGlobalPrefix('api/v1')

  // const httpAdapterHost = app.get(HttpAdapterHost)

  // File uploads folder
  // app.useStaticAssets(join(__dirname, '..', 'uploads'), {
  //   prefix: '/uploads/',
  // });

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  )

  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));

  


  const PORT = process.env.PORT || 3000;
  const base_url = process.env.BASE_URL;

  const options = new DocumentBuilder()
    .setTitle('CRM LC')
    .setDescription('API docs for CRM LC')
    .setVersion('1.0.0')
    // .addServer('/', 'Production') // Always works in deployed environments
    .addServer(`http://localhost:${process.env.PORT}`, 'Local') // Optional: visible in Swagger locally
    .addTag('All-APIs')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'Authorization',
        in: 'header',
      },
      'access-token',
    )
    .build();

  const document = SwaggerModule.createDocument(app, options)
  SwaggerModule.setup('api-docs', app, document)


  await app.listen(PORT, () => {
    console.log(`🚀 App running on port ${base_url}`);
    console.log(`📚 Swagger docs at ${base_url}/api-docs`);
  });
}
bootstrap();



