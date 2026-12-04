import * as Yup from "yup";

const registerSchema = Yup.object({
  role: Yup.mixed<"pharmacist" | "patient">()
    .oneOf(["pharmacist", "patient"])
    .required("Please select your account type"),

  firstName: Yup.string().trim().required("First name is required"),

  lastName: Yup.string().trim().required("Last name is required"),

  email: Yup.string()
    .trim()
    .email("Please enter a valid email address")
    .required("Email address is required"),

  phone: Yup.string().trim().required("Phone number is required"),

  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),

  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords do not match")
    .required("Please confirm your password"),

  terms: Yup.boolean()
    .oneOf([true], "You must accept the terms and conditions")
    .required(),
});

export default registerSchema;
