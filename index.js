const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  // Create a new user(single)
  //   const newUser = await prisma.user.create({
  //     data: {
  //       email: "fawjul@prisma.io",
  //       name: "Fawjul",
  //     },
  //   });
  // Create a new user(multiple)
  //   const newUsers = await prisma.user.createMany({
  //     data: [
  //       {
  //         email: "fawjul1@prisma.io",
  //         name: "Fawjul",
  //       },
  //       {
  //         email: "azim@prisma.io",
  //         name: "azim",
  //       },
  //     ],
  //   });
  //   console.log(newUsers);
  // Fetch all users
  //   const users = await prisma.user.findMany();
  //   console.log(users);
  // Fetch a single user
  //   const user = await prisma.user.findUnique({
  //     where: {
  //       email: "fawjul@prisma.io",
  //     },
  //   });
  //   console.log(user);
  //get user filter
  //   const user = await prisma.user.findMany({
  //     where: {
  //       name: "Fawjul",
  //     },
  //   });
  //   console.log(user);
  //update user
  //   const updatedUser = await prisma.user.update({
  //     where: {
  //       email: "fawjul@prisma.io",
  //     },
  //     data: {
  //       name: "Hassan",
  //     },
  //   });
  //   console.log(updatedUser);
  //update users
  //   const updatedUsers = await prisma.user.updateMany({
  //     where: {
  //       name: "Hassan",
  //     },
  //     data: {
  //       name: "Hassan2",
  //     },
  //   });
  //   console.log(updatedUsers);
  //delete user
  //   const deletedUser = await prisma.user.delete({
  //     where: {
  //       email: "fawjul@prisma.io",
  //     },
  //   });
  //   console.log(deletedUser);
  //DELETE multiple users
  //   const deletedUsers = await prisma.user.deleteMany({
  //     where: {
  //       id: { in: [4, 5] },
  //     },
  //   });
  //   console.log(deletedUsers);

  //   relation test
  //   const user = await prisma.user.create({
  //     data: {
  //       name: "Fawjul",
  //       email: "fawjul@prisma.io",
  //       profile: { create: { bio: "I love coding" } },
  //       posts: {
  //         create: [
  //           { title: "First post", content: "..." },
  //           { title: "Second post", content: "..." },
  //         ],
  //       },
  //     },
  //     include: { profile: true, posts: true },
  //   });

  //   const tag = await prisma.tag.create({
  //     data: {
  //       name: "tag1",
  //     },
  //   });

  //   console.log(tag);

  //   const post = await prisma.post.create({
  //     data: {
  //       userId: 1,
  //       title: "title1",
  //       content: "content1",
  //       tags: { connect: { id: tag.id } },
  //     },
  //   });

  //   console.log(post);
  const user = await prisma.post.update({
    where: { id: 1 },
    data: {
      tags: { connect: { id: 2 } }, // tag id=2 কে connect করলাম
    },
    include: {
      tags: true, // related tags data asbe
    },
  });

  console.log(user);
}

main()
  .catch((e) => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });
