import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';

import {
  FileTemplateEngine,
  LogMailTransport,
  MailModule,
  SmtpTransport,
} from '@nestjs/mail';
import { join } from 'node:path';

import { AuthenticationModule } from '@nestjs/authentication';
import { AuthModule } from './auth/auth.module.js';
import { UsersModule } from './users/users.module.js';

import { PartyTablesController } from './party_tables/party_tables.controller';
import { PartyTablesService } from './party_tables/party_tables.service';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Player } from './entities/player.entity';
import { CardsModule } from './cards/cards.module';


@Module({
  imports: [
    CardsModule,

    ConfigModule.forRoot(),
    // module d'envoi de mail
    //MailModule.forRootAsync({
    //  useFactory: () => ({
    //    transport: process.env.SMTP_URL
    //      ? new SmtpTransport({ url: process.env.SMTP_URL })
    //      : new LogMailTransport(),
    //    // The emails' HTML: the templates in mail/templates, next to this file
    //    templates: new FileTemplateEngine({
    //      dir: join(__dirname, 'mail/templates'),
    //    }),
    //    from: 'Accounts <accounts@example.com>',
    //  }),
    //}),
    // module d'authentification
    AuthenticationModule.forRoot({
      session: {
        absoluteTtl: '14d', // signed out after 14 days, however active
        idleTtl: '3d', // or after 3 days without a request
      },
      accessToken: {
        // key: 'process.env.JWT_SECRET!',
        key: 'SsCm9fNt1p089oSz2u82vN3pTz75wqEwEz5z4s32zpA=',
        issuer: 'https://api.example.com',
        audience: 'mobile-app',
        ttl: '6h',
      },
      refreshToken: false,
      //emailVerification: { url: `${process.env.APP_URL}/verify-email` },
    }),
    UsersModule,
    AuthModule,
    //fin module d'authentification
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: 'db.sqlite',
      entities: [Player],
      synchronize: true,
      autoLoadEntities: true,
    }),
  ],
  controllers: [AppController, PartyTablesController],
  providers: [AppService, PartyTablesService,
    // {
    //   provide: APP_GUARD,
    //   useClass: AuthGuard,
    // },
  ],
})
export class AppModule {}
