const getAllUsers = async ({ body, params }) => {
  console.log(body.file);
  console.log(body?.files);
  const users = [
    { id: 1, name: "John Doe" },
    { id: 2, name: "Jane Smith" },
  ];

  return { users, body: body ?? {}, params };
};

const createUser = async ({ body }) => {
  console.log(body);
  return { message: "User created", body };
};

export const UsersController = { getAllUsers, createUser };
