import { ERROR_MESSAGES } from "./error.msg";

type User = {
  avatar: string;
  email: string;
  name: string;
};

//type userRole = 'admin' | 'user' | 'guest'
const checkEmail = (inputEmail: string): boolean => {
  if (typeof inputEmail !== "string") {
    return false;
  } else {
    return true;
  }
};

export function createUser(input: any): User {
  if (checkEmail(input.email)) {
    const createdUser = {
      avatar: input.avatar,
      email: input.email,
      name: input.name,
    };
    return createdUser;
  } else {
    throw Error(ERROR_MESSAGES.emailError);
  }
}
