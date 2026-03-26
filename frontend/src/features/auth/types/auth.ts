export type AuthUser = {
  email: string;
  firstName: string;
  id: string;
  lastName: string;
  phoneNumber: string;
  walletBalance: number;
};

export type AuthSession = {
  token: string;
  user: AuthUser;
};

export type LoginInput = {
  email: string;
  password: string;
};

export type RegisterInput = {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
  phoneNumber: string;
};
