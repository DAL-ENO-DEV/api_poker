import {
  Body,
  Controller,
  HttpCode,
  Post,
  UnauthorizedException,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import {
  Public,
  SignInService,
  //EmailVerificationService,
} from '@nestjs/authentication';
import { SignInDto, SignUpDto } from './auth.dto.js';
import { CredentialsService } from './credentials.service.js';
//import { UserService } from '../users/user.servise.js';

@Public()
@Controller('auth')
export class AuthController {
  constructor(
    private readonly credentialsService: CredentialsService,
    private readonly signInService: SignInService,
    //private readonly userService: UserService,

    //private readonly emailVerificationService: EmailVerificationService,
  ) {}

  @Post('sign-up')
  @Public()
  @UsePipes(new ValidationPipe({ whitelist: true }))
  async signUp(@Body() body: SignUpDto) {
    const user = await this.credentialsService.register(
      body.username,
      body.email,
      body.password,
      //body.anniversaire,
    );
    await this.signInService.signIn(String(user.id), { method: 'password' });
    //await this.emailVerificationService.send(user);

    //await this.userService.create(body.email, body.password);
    await this.credentialsService.create(
      body.username,
      body.email,
      body.password,
      body.anniversaire,
    );
    return user;
  }

  @Post('sign-in')
  @HttpCode(200)
  @UsePipes(new ValidationPipe({ whitelist: true }))
  @Public()
  async signIn(@Body() body: SignInDto) {
    const user = await this.credentialsService.verify(
      body.email,
      body.password,
    );
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }
    const { session } = await this.signInService.signIn(String(user.id), {
      method: 'password',
    });
    return { mfaRequired: session.mfa === 'pending' };
  }
}
