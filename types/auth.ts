export type AuthCredentials = {
  username: string;
  password: string;
};

export type AuthState = {
  isAuthenticated: boolean;
  username: string | null;
};

export type AuthContextValue = {
  authState: AuthState;
  signIn: (credentials: AuthCredentials) => Promise<boolean>;
  signOut: () => void;
  authErrorMessage: string;
  clearAuthError: () => void;
};
