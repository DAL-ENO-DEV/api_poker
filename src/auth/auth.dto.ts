import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class SignUpDto {
  @ApiProperty({
    description: "le nom de l'user",
    minLength: 3,
    maxLength: 32,
    example: 'Username-exemple',
  })
  @IsString()
  @MinLength(3)
  @MaxLength(32)
  @ApiProperty()
  username: string;

  @ApiProperty({
    description: "l'email de l'user",
    type: 'string',
    format: 'email',
  })
  @IsEmail()
  @ApiProperty()
  email: string;

  @ApiProperty({
    description: "le mot de passe de l'user",
    minLength: 12,
    maxLength: 128,
    example: 'MDP12Charact',
    format: 'password',
  })
  @IsString()
  @MinLength(12)
  @MaxLength(128)
  @ApiProperty()
  password: string;

  @IsString()
  @MinLength(10)
  @MaxLength(10)
  @ApiProperty()
  anniversaire: string;
}

export class SignInDto {
  @ApiProperty({
    description: "l'email de l'user",
    type: 'string',
    format: 'email',
  })
  @IsEmail()
  @ApiProperty()
  email: string;

  @ApiProperty({
    description: "le mot de passe de l'user",
    example: 'MDP12Charact',
    format: 'password',
  })
  @IsString()
  @ApiProperty()
  password: string;

}


