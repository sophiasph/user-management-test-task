export interface User {
  id: number;
  name: string;
  email: string;
}

export type UserFormValues = Omit<User, 'id'>;
