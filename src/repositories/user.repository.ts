import { prisma } from "../configs/db.config.js";
import { CreateUserDto } from "../dtos/user.dto.js";

export async function findAll(email?: string) {
  console.log("EMAIL FROM QUERY:", email);

  if (email) {
    const users = await prisma.user.findMany({
      where: {
        email: email,
      },
    });

    return users;
  }

  const users = await prisma.user.findMany();

  return users;
}

export async function findById(id: number) {
    const user = await prisma.user.findUnique({
        where: {
            id
        }
    });

    return user;
}

export async function create(data: CreateUserDto) {
    const user = await prisma.user.create({
        data
    });

    return user;
}