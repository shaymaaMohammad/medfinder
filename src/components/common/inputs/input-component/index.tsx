import { useState } from "react";

import { InputTypes } from "../../../../constants/inputTypes";
import type {
  InputComponentProps,
  InputChangeEvent,
} from "../../../../types/input.types";

import { InputStyles } from "./styles";

const InputComponent = ({ itemObject, children }: InputComponentProps) => {
  const [showPassword, setShowPassword] = useState(false);

  const {
    id,
    name,
    fieldLabel,
    fieldValue,
    placeholder,
    type,
    icon,
    className,
    errorMessage,
    required = false,
    disabled = false,
    autoComplete,
    onChangeFunction,
    onBlurFunction,
  } = itemObject;

  const inputType =
    type === InputTypes.PASSWORD && showPassword ? InputTypes.TEXT : type;

  const handleChange = (event: InputChangeEvent) => {
    onChangeFunction?.(event.target.value);
  };

  const inputId = id || name;
  const errorId = `${inputId}-error`;

  return (
    <InputStyles>
      <div className="form-group">
        {fieldLabel && (
          <label htmlFor={inputId}>
            {fieldLabel}
            {required && <span className="required-mark"> *</span>}
          </label>
        )}

        <div className={`input-box ${errorMessage ? "has-error" : ""}`}>
          {icon && (
            <i className={`bi bi-${icon} bi-main-icon`} aria-hidden="true" />
          )}

          <input
            id={inputId}
            name={name}
            type={inputType}
            value={fieldValue ?? ""}
            placeholder={placeholder}
            onChange={handleChange}
            onBlur={onBlurFunction}
            className={className}
            required={required}
            disabled={disabled}
            autoComplete={autoComplete}
            aria-invalid={Boolean(errorMessage)}
            aria-describedby={errorMessage ? errorId : undefined}
          />

          {type === InputTypes.PASSWORD && (
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword((previous) => !previous)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              <i
                className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}
                aria-hidden="true"
              />
            </button>
          )}

          {children}
        </div>

        <div
          id={errorId}
          className={`error-slot ${errorMessage ? "has-error" : ""}`}
          role={errorMessage ? "alert" : undefined}
        >
          {errorMessage || "\u00A0"}
        </div>
      </div>
    </InputStyles>
  );
};

export default InputComponent;
