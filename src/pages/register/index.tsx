import { useFormik } from "formik";
import { Link } from "react-router-dom";

import { InputTypes } from "../../constants/inputTypes";

import type { InputField } from "../../types/input.types";
import type { RegisterFormValues } from "../../types/register.types";

import InputProvider from "../../components/common/inputs/input-provider";
import CustomButton from "../../components/common/custom-button";

import { RegisterStyles } from "./styles";
import registerSchema from "./validation";

import PathConstants from "../../routes/pathConstants";

const initialValues: RegisterFormValues = {
  role: "patient",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
  terms: false,
};

const formFields = [
  {
    name: "role",
    type: InputTypes.RADIO,
    fieldLabel: "Choose your account type",
    options: [
      { label: "Patient", value: "patient" },
      { label: "Pharmacist", value: "pharmacist" },
    ],
    required: true,
  },
  {
    name: "firstName",
    type: InputTypes.TEXT,
    fieldLabel: "First name",
    placeholder: "Enter your first name",
    required: true,
    autoComplete: "given-name",
  },
  {
    name: "lastName",
    type: InputTypes.TEXT,
    fieldLabel: "Last name",
    placeholder: "Enter your last name",
    required: true,
    autoComplete: "family-name",
  },
  {
    name: "email",
    type: InputTypes.EMAIL,
    fieldLabel: "Email address",
    placeholder: "Enter your email",
    required: true,
    autoComplete: "email",
  },
  {
    name: "phone",
    type: InputTypes.TEL,
    fieldLabel: "Phone number",
    placeholder: "Enter your phone number",
    required: true,
    autoComplete: "tel",
  },
  {
    name: "password",
    type: InputTypes.PASSWORD,
    fieldLabel: "Password",
    placeholder: "Create a password",
    required: true,
    autoComplete: "new-password",
  },
  {
    name: "confirmPassword",
    type: InputTypes.PASSWORD,
    fieldLabel: "Confirm password",
    placeholder: "Confirm your password",
    required: true,
    autoComplete: "new-password",
  },
  {
    name: "terms",
    type: InputTypes.CHECKBOX,
    fieldLabel: "I agree to the Terms of Service and Privacy Policy.",
    required: true,
  },
] as const satisfies readonly InputField[];

const Register = () => {
  const formik = useFormik<RegisterFormValues>({
    initialValues,
    validationSchema: registerSchema,

    onSubmit: async (values) => {
      console.log(values);
    },
  });

  const connectField = (field: (typeof formFields)[number]): InputField => {
    const errorMessage = formik.touched[field.name]
      ? formik.errors[field.name]
      : undefined;

    const onBlurFunction = () => {
      formik.setFieldTouched(field.name, true);
    };

    switch (field.type) {
      case InputTypes.RADIO:
        return {
          ...field,
          fieldValue: formik.values.role,
          errorMessage,
          onBlurFunction,
          onChangeFunction: (value: string) => {
            formik.setFieldValue("role", value);
          },
        };

      case InputTypes.CHECKBOX:
        return {
          ...field,
          fieldValue: formik.values.terms,
          errorMessage,
          onBlurFunction,
          onChangeFunction: (value: boolean) => {
            formik.setFieldValue("terms", value);
          },
        };

      default:
        return {
          ...field,
          fieldValue: formik.values[field.name],
          errorMessage,
          onBlurFunction,
          onChangeFunction: (value: string) => {
            formik.setFieldValue(field.name, value);
          },
        };
    }
  };

  return (
    <RegisterStyles>
      <div className="register-wrapper">
        <aside className="register-sidebar">
          <div className="sidebar-content">
            <Link to={PathConstants.HOME} className="brand">
              <span className="brand-icon">M</span>
              <span>MedFinder</span>
            </Link>

            <div className="sidebar-message">
              <span>YOUR HEALTH, CONNECTED</span>

              <h1>Better access. Better care.</h1>

              <p>
                Find the medicines you need and connect with trusted pharmacies
                around you.
              </p>
            </div>
          </div>
        </aside>

        <main className="register-main">
          <div className="container mx-auto register-content">
            <div className="form-heading">
              <span>Create your account</span>
              <h2>Join MedFinder</h2>
              <p>Enter your details to get started.</p>
            </div>

            <form onSubmit={formik.handleSubmit}>
              <div className="form-grid">
                {formFields.map((field) => (
                  <div
                    key={field.name}
                    className={`form-field ${
                      field.type === InputTypes.RADIO ||
                      field.type === InputTypes.CHECKBOX
                        ? "full-width"
                        : ""
                    }`}
                  >
                    <InputProvider itemObject={connectField(field)} />
                  </div>
                ))}
              </div>

              <CustomButton
                text="Create Account"
                type="submit"
                className="register-submit"
                loading={formik.isSubmitting}
              />

              <p className="login-prompt">
                Already have an account?{" "}
                <Link to={PathConstants.LOGIN}>Sign in</Link>
              </p>
            </form>

            <Link to={PathConstants.HOME} className="back-home">
              Back to home
            </Link>
          </div>
        </main>
      </div>
    </RegisterStyles>
  );
};

export default Register;
