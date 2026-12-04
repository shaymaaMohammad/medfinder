import Select from "react-select";

import type { SelectComponentProps } from "../../../../types/input.types";

import { SelectStyles } from "./styles";

const SelectComponent = ({ itemObject }: SelectComponentProps) => {
  const {
    id,
    name,
    fieldLabel,
    fieldValue,
    options,
    placeholder,
    disabled,
    errorMessage,
    onChangeFunction,
  } = itemObject;

  const currentOption =
    options.find((option) => option.value === fieldValue) ?? null;

  return (
    <SelectStyles>
      {fieldLabel && <label htmlFor={id || name}>{fieldLabel}</label>}

      <Select
        inputId={id || name}
        name={name}
        classNamePrefix="react-select"
        options={options}
        value={currentOption}
        placeholder={placeholder || "Choose..."}
        isDisabled={disabled}
        onChange={(selectedOption) =>
          onChangeFunction?.(selectedOption?.value ?? "")
        }
        aria-invalid={Boolean(errorMessage)}
      />

      <div
        className={`error-slot ${errorMessage ? "has-error" : ""}`}
        role={errorMessage ? "alert" : undefined}
      >
        {errorMessage || "\u00A0"}
      </div>
    </SelectStyles>
  );
};

export default SelectComponent;
