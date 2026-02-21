import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { createSuperAdmin } from './seeds/super-admin.seed';
import { seedPaymentMethods } from './seeds/payment-methods.seed';
import { DataSource } from 'typeorm';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import morgan from 'morgan';
import * as express from 'express';
import { seedSpecialties } from './seeds/specialties.seed';
import { seedCountries } from './seeds/countries.seed';
import * as bodyParser from 'body-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bodyParser: false });
  app.use(express.json({ verify: (req: express.Request & { rawBody?: Buffer }, _res, buf) => { req.rawBody = buf; } }));
  app.use(express.urlencoded({ extended: true }));

  app.setGlobalPrefix('api');

  const clientUrl = process.env.CLIENT_URL || 'http://localhost:3001';

  app.enableCors({
    origin: clientUrl,
    credentials: true,
  });

  
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true
      }
    })
  );
  
  

  const config = new DocumentBuilder()
    .setTitle('Redimed360 API')
    .setDescription(
      'API REST para la plataforma Redimed360 - Gestión de médicos, pacientes, citas y suscripciones. ' +
      'Cada endpoint documenta las respuestas (estructura JSON) para referencia del frontend.'
    )
    .setVersion('1.0')
    .addBearerAuth()
    .addTag('App', 'Endpoints generales')
    .addTag('Auth', 'Registro, login, verificación de email y recuperación de contraseña')
    .addTag('Admin', 'Gestión administrativa (Super Admin)')
    .addTag('Doctors', 'Perfil, ubicaciones y documentos del médico')
    .addTag('Users', 'Gestión de usuarios')
    .addTag('Reviews', 'Reseñas de pacientes a médicos')
    .addTag('Search', 'Búsqueda de médicos')
    .addTag('Schedules', 'Horarios de atención')
    .addTag('Subscriptions Admin', 'Planes de suscripción (Super Admin)')
    .addTag('Subscriptions Doctor', 'Suscripciones para médicos')
    .addTag('Ads Admin', 'Planes de publicidad (Super Admin)')
    .addTag('Ads Doctor', 'Publicidades contratadas por el médico')
    .addTag('Countries', 'Países (listado y activos)')
    .addTag('Especialidades Médicas', 'Especialidades médicas')
    .addTag('Payments Admin - Métodos de pago', 'Configuración de métodos (MANUAL_PROOF, STRIPE)')
    .addTag('Payments Admin - Pagos', 'Listar, aprobar y rechazar pagos con comprobante')
    .addTag('Payments Admin - Reportes', 'Métricas y reportes de pagos por membresías')
    .addTag('Payments Doctor', 'Iniciar pago (comprobante o Stripe), mis pagos')
    .addTag('Payments Webhook', 'Webhook Stripe (público)')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const dataSource = app.get(DataSource);
  await createSuperAdmin(dataSource);
  await seedPaymentMethods(dataSource);
  await seedSpecialties (dataSource);
  await seedCountries(dataSource);

  app.use(
    bodyParser.json({
      limit: '2mb',
      strict: true,
      type: 'application/json',
    }),
  );

  app.use(
    bodyParser.urlencoded({
      limit: '2mb',
      extended: true,
    }),
  );

  app.use(morgan('dev'))

  await app.listen(process.env.PORT ?? 3000);
  console.log(`Server is running on ${process.env.PORT || 3000}`);
  console.log(`🌐 URL: ${await app.getUrl()}`);
  console.log(`📚 Swagger: ${await app.getUrl()}/api/docs`);

}
bootstrap();
