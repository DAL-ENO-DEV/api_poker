import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module.js';
import { SessionAuth } from './session-auth.provider.js';

import { AuthController } from './auth.controller.js';
import { CredentialsService } from './credentials.service.js';
import { JwtAuth } from './jwt-auth.provider.js';
import { TokensController } from './tokens.controller.js';
//import { EmailVerificationMailer } from './email-verification.mailer.js';
//import { EmailVerificationController } from './email-verification.controller.js';

import { Player } from '../entities/player.entity.js';
import { TypeOrmModule } from '@nestjs/typeorm';
@Module({
  imports: [UsersModule, TypeOrmModule.forFeature([Player])],
  providers: [
    SessionAuth,
    JwtAuth,
    CredentialsService,
    //EmailVerificationMailer
  ],
  controllers: [
    AuthController,
    //EmailVerificationController
    TokensController,
  ],
})
export class AuthModule {}
