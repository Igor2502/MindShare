import { create } from "zustand"
import { persist } from "zustand/middleware"

import { apolloClient } from "@/lib/apollo"
import { REGISTER } from "@/lib/graphql/mutations/Register";
import { RegisterInput, User } from "@/types"

type RegisterMutationData = {
  register: {
    token: string;
    refreshToken: string;
    user: User;
  }
}

interface AuthState {
  user?: User | null;
  token?: string | null;
  isAuthenticated: boolean;
  signup: (data: RegisterInput) => Promise<boolean>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      signup: async (registerData: RegisterInput) => {
        try {
          const { data } = await apolloClient.mutate<RegisterMutationData>({
            mutation: REGISTER,
            variables: {
              data: {
                name: registerData.name,
                email: registerData.email,
                password: registerData.password
              }
            }
          })
          if (data?.register) {
            const { user, token } = data.register;
            set({
              user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                createdAt: user.createdAt,
                updatedAt: user.updatedAt
              },
              token,
              isAuthenticated: true
            });
            return true;
          }
          return false;
        } catch (error) {
          console.log(`erro ao fazer cadastro`);
          throw error;
        }
      }
    }),
    { name: "auth-storage" }
  )
)