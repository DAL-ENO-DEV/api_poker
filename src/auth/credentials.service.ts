import { ConflictException, Injectable } from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';
import type { User } from '../users/user.js';
//import { UsersRepository } from '../users/users.repository.js';

import { Player } from '../entities/player.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm/repository/Repository.js';

import { ApiOperation, ApiResponse } from '@nestjs/swagger';

@Injectable()
export class CredentialsService {
  constructor(
    //private readonly usersRepository: UsersRepository,
    private readonly passwordHasher: PasswordHasher,
    @InjectRepository(Player) private repo: Repository<Player>,
  ) {}

  //ajout fonnction create appelé dans auth.controller.ts
  @ApiOperation({ summary: 'Create a new player' })
  @ApiResponse({
    status: 201,
    description: 'The record has been successfully created.',
  })
  @ApiResponse({ status: 403, description: 'Forbidden.' })
  async create(username: string, email: string, password: string, anniversaire: string): Promise<Player> {
    const player = this.repo.create({
      username: username,
      email: email,
      password: await this.passwordHasher.hash(password),
      anniversaire: anniversaire,
    });
    return this.repo.save(player);
  }

  async register(
    username: string,
    email: string,
    password: string,
  ): Promise<Player> {
    if (await this.repo.findOne({ where: { email } })) {
      throw new ConflictException('Email already registered');
    }
    const player = this.repo.create({
      username: username,
      email: email,
      password: await this.passwordHasher.hash(password),
    });

    return this.repo.save(player);
  }

  /** The user, or `null` when the email or the password is wrong. */
  async verify(email: string, password: string): Promise<Player | null> {
    const found = await this.repo.findOne({ where: { email } });
    // With no account (or no password), verify() checks a dummy hash, so the
    // response time does not reveal which emails are registered.
    const valid = await this.passwordHasher.verify(password, found?.password);
    if (!valid || !found?.password) {
      return null;
    }
    // The cost settings changed since this hash was stored: upgrade it now,
    // while we have the plaintext.
    // if (this.passwordHasher.needsRehash(found.password)) {
    //   await this.usersRepository.updatePasswordHash(
    //     found?.id,
    //     await this.passwordHasher.hash(password),
    //   );
    // }
    return found;
  }
}
