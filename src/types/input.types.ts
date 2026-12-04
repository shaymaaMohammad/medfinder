import type { ChangeEvent, FocusEvent, ReactNode } from "react";

import { InputTypes } from "../constants/inputTypes";

export interface BaseInputField {
  id?: string;
  name: string;
  fieldLabel?: string;
  errorMessage?: string;
  required?: boolean;
  disabled?: boolean;
  onBlurFunction?: (event: FocusEvent<HTMLInputElement>) => void;
}

export interface InputOption {
  label: string;
  value: string;
}

export interface TextInputField extends BaseInputField {
  type:
    | typeof InputTypes.TEXT
    | typeof InputTypes.EMAIL
    | typeof InputTypes.PASSWORD
    | typeof InputTypes.TEL;
  fieldValue?: string;
  placeholder?: string;
  icon?: string;
  className?: string;
  autoComplete?: string;
  onChangeFunction?: (value: string) => void;
}

export interface CheckboxInputField extends BaseInputField {
  type: typeof InputTypes.CHECKBOX;
  fieldValue?: boolean;
  onChangeFunction?: (value: boolean) => void;
}

export interface RadioInputField extends BaseInputField {
  type: typeof InputTypes.RADIO;
  fieldValue?: string;
  options: InputOption[];
  onChangeFunction?: (value: string) => void;
}

export interface SelectInputField extends BaseInputField {
  type: typeof InputTypes.SELECT;
  fieldValue?: string;
  options: InputOption[];
  placeholder?: string;
  onChangeFunction?: (value: string) => void;
}

export type ChoiceInputField = CheckboxInputField | RadioInputField;

export type InputField = TextInputField | ChoiceInputField | SelectInputField;

export interface InputComponentProps {
  itemObject: TextInputField;
  children?: ReactNode;
}

export interface CheckboxComponentProps {
  itemObject: ChoiceInputField;
}

export interface SelectComponentProps {
  itemObject: SelectInputField;
}

export interface InputProviderProps {
  itemObject: InputField;
}

export type InputChangeEvent = ChangeEvent<HTMLInputElement>;
