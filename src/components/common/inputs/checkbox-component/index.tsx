import { InputTypes } from "../../../../constants/inputTypes";
import type { CheckboxComponentProps } from "../../../../types/input.types";
import { CheckboxStyles } from "./styles";

const CheckboxComponent = ({ itemObject }: CheckboxComponentProps) => {
  const inputId = itemObject.id || itemObject.name;

  if (itemObject.type === InputTypes.RADIO) {
    return (
      <CheckboxStyles>
        <div className="form-group">
          {itemObject.fieldLabel && (
            <label>
              {itemObject.fieldLabel}
              {itemObject.required && <span className="required-mark"> *</span>}
            </label>
          )}

          <div className="radio-options">
            {itemObject.options.map((option) => (
              <label className="radio-option" key={option.value}>
                <input
                  type="radio"
                  id={`${inputId}-${option.value}`}
                  name={itemObject.name}
                  value={option.value}
                  checked={itemObject.fieldValue === option.value}
                  onChange={() => itemObject.onChangeFunction?.(option.value)}
                  onBlur={itemObject.onBlurFunction}
                  disabled={itemObject.disabled}
                />

                <span>{option.label}</span>
              </label>
            ))}
          </div>

          <div
            className={`error-slot ${
              itemObject.errorMessage ? "has-error" : ""
            }`}
            role={itemObject.errorMessage ? "alert" : undefined}
          >
            {itemObject.errorMessage || "\u00A0"}
          </div>
        </div>
      </CheckboxStyles>
    );
  }

  return (
    <CheckboxStyles>
      <div className="form-group">
        <label className="checkbox-option" htmlFor={inputId}>
          <input
            type="checkbox"
            id={inputId}
            name={itemObject.name}
            checked={itemObject.fieldValue === true}
            onChange={(event) =>
              itemObject.onChangeFunction?.(event.target.checked)
            }
            onBlur={itemObject.onBlurFunction}
            disabled={itemObject.disabled}
            required={itemObject.required}
            aria-invalid={Boolean(itemObject.errorMessage)}
          />

          <span>{itemObject.fieldLabel}</span>
        </label>

        <div
          className={`error-slot ${itemObject.errorMessage ? "has-error" : ""}`}
          role={itemObject.errorMessage ? "alert" : undefined}
        >
          {itemObject.errorMessage || "\u00A0"}
        </div>
      </div>
    </CheckboxStyles>
  );
};

export default CheckboxComponent;
