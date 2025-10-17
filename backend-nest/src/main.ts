import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { config } from './config';
import * as express from 'express';
import  cors from 'cors';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(express.json());
  app.use(cors({ origin: true, credentials: true }));
  await app.listen(config.port);
  // eslint-disable-next-line no-console
  console.log(`🚀 SePay demo backend running on http://localhost:${config.port}`);
  console.log(`   Webhook URL: ${config.publicBaseUrl}/webhooks/sepay`);
}
bootstrap();
