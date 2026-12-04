export type UserRole = "pharmacist" | "patient";

export interface RegisterFormValues {
  role: UserRole;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
}
