export const InputTypes = {
  TEXT: "text",
  EMAIL: "email",
  PASSWORD: "password",
  TEL: "tel",
  CHECKBOX: "checkbox",
  RADIO: "radio",
  SELECT: "select",
  TEXTAREA: "textarea",
} as const;

export type InputType = (typeof InputTypes)[keyof typeof InputTypes];
