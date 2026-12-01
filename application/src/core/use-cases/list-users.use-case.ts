import type { User } from "../domain/user";

export interface UserRepository {
  list(): Promise<User[]>;
}

export function listAllUsers(repository: UserRepository): Promise<User[]> {
  return repository.list();
}
