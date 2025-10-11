import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { ApproverService } from './approver/approver.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS - Internal service communication + external frontend access
  app.enableCors({
    origin: [
      'http://localhost:3000', 
      'http://frontend:80',
      'http://apposs-frontend:80',
      'http://apposs-frontend.nm-oss-prod.svc.cluster.local:80',
      'https://apposs-frontend-route-nm-oss-prod.apps.ocpprd.claro.co'
    ],
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });

  // Enable global validation
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }));

  // Set global prefix
  app.setGlobalPrefix('api');

  // Initialize data
  const approverService = app.get(ApproverService);
  await approverService.initializeData();

  const port = process.env.PORT || 3000;
  await app.listen(port);
  
  console.log(`🚀 Backend running on port ${port}`);
  console.log(`📊 API available at http://localhost:${port}/api`);
}

bootstrap();