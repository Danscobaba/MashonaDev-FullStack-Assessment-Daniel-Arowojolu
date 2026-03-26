import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { StatusCodes } from 'http-status-codes';

import { env } from '../../config/env';
import { db } from '../../db/knex';
import { bootstrapDashboardForUser } from '../dashboard/dashboard.service';
import type { LoginInput, RegisterInput } from './auth.schema';
import { AppError } from '../../utils/app-error';

type UserRecord = {
  email: string;
  first_name: string;
  id: string;
  last_name: string;
  password_hash: string;
  phone_number: string;
  wallet_balance: number | string;
};

export type SafeUser = {
  email: string;
  firstName: string;
  id: string;
  lastName: string;
  phoneNumber: string;
  walletBalance: number;
};

const signAccessToken = (user: UserRecord) => {
  return jwt.sign(
    {
      email: user.email,
    },
    env.JWT_SECRET,
    {
      expiresIn: env.JWT_EXPIRES_IN,
      subject: user.id,
    } as jwt.SignOptions,
  );
};

export const toSafeUser = (user: UserRecord): SafeUser => {
  return {
    email: user.email,
    firstName: user.first_name,
    id: user.id,
    lastName: user.last_name,
    phoneNumber: user.phone_number,
    walletBalance: Number(user.wallet_balance),
  };
};

const findUserByEmail = async (email: string) => {
  return db<UserRecord>('users')
    .select(
      'id',
      'first_name',
      'last_name',
      'email',
      'phone_number',
      'password_hash',
      'wallet_balance',
    )
    .whereRaw('LOWER(email) = LOWER(?)', [email])
    .first();
};

export const registerUser = async (payload: RegisterInput) => {
  const existingUser = await findUserByEmail(payload.email);

  if (existingUser) {
    throw new AppError('An account with this email already exists', StatusCodes.CONFLICT);
  }

  const passwordHash = await bcrypt.hash(payload.password, 12);

  const createdUser = await db.transaction(async (trx) => {
    const insertedUsers = await trx<UserRecord>('users')
      .insert({
        email: payload.email,
        first_name: payload.firstName,
        last_name: payload.lastName,
        password_hash: passwordHash,
        phone_number: payload.phoneNumber,
        wallet_balance: 3000000.28,
      })
      .returning([
        'id',
        'first_name',
        'last_name',
        'email',
        'phone_number',
        'password_hash',
        'wallet_balance',
      ]);

    const user = insertedUsers[0];

    if (!user) {
      throw new AppError('Failed to create user account', StatusCodes.INTERNAL_SERVER_ERROR);
    }

    await bootstrapDashboardForUser(trx, user.id);

    return user;
  });

  return {
    token: signAccessToken(createdUser),
    user: toSafeUser(createdUser),
  };
};

export const loginUser = async (payload: LoginInput) => {
  const user = await findUserByEmail(payload.email);

  if (!user) {
    throw new AppError('Invalid email or password', StatusCodes.UNAUTHORIZED);
  }

  const passwordMatches = await bcrypt.compare(payload.password, user.password_hash);

  if (!passwordMatches) {
    throw new AppError('Invalid email or password', StatusCodes.UNAUTHORIZED);
  }

  return {
    token: signAccessToken(user),
    user: toSafeUser(user),
  };
};

export const getUserById = async (userId: string) => {
  const user = await db<UserRecord>('users')
    .select(
      'id',
      'first_name',
      'last_name',
      'email',
      'phone_number',
      'password_hash',
      'wallet_balance',
    )
    .where({ id: userId })
    .first();

  if (!user) {
    throw new AppError('User not found', StatusCodes.NOT_FOUND);
  }

  return user;
};
