import { prisma } from '../utils/prisma.js';
import { Prisma, Role, UserStatus } from '@prisma/client';
import { CreateUserInput, UpdateUserInput } from '../schema/user.schema.js';
import { hashPassword } from '../utils/password.utils.js';

export async function createUser(input: CreateUserInput['body']) {

  const {password, passwordConfirmation, role, status, ...userData} = input
  const passwordHash = await hashPassword(password)

  return prisma.user.create({
    data: {
      ...userData,
      role: role as Role,
      status: status as UserStatus | undefined,
      passwordHash
    }
  });
}

export async function getUsers(where?: Prisma.UserWhereInput) {
  return prisma.user.findMany({
    where: {
      ...where,
      status: where?.status ?? UserStatus.ACTIVE,
    },
  });
}

export async function getUserById(where: Prisma.UserWhereUniqueInput) {
  return prisma.user.findUnique({
    where,
  });
}

export async function updateUser(
  where: Prisma.UserWhereUniqueInput,
  data: UpdateUserInput['body']
) {
  return prisma.user.update({
    where,
    data: data as Prisma.UserUpdateInput,
  });
}

export async function deleteUser(where: Prisma.UserWhereUniqueInput) {
  return prisma.user.update({
    where,
    data: {
      status: UserStatus.ARCHIVED,
    },
  });
}