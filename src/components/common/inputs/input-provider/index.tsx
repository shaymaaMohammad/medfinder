import { InputTypes } from "../../../../constants/inputTypes";
import type { InputProviderProps } from "../../../../types/input.types";

import InputComponent from "../input-component";
import CheckboxComponent from "../checkbox-component";
import SelectComponent from "../select-component";

const InputProvider = ({ itemObject }: InputProviderProps) => {
  switch (itemObject.type) {
    case InputTypes.TEXT:
    case InputTypes.EMAIL:
    case InputTypes.PASSWORD:
    case InputTypes.TEL:
      return <InputComponent itemObject={itemObject} />;

    case InputTypes.RADIO:
    case InputTypes.CHECKBOX:
      return <CheckboxComponent itemObject={itemObject} />;

    case InputTypes.SELECT:
      return <SelectComponent itemObject={itemObject} />;

    default:
      return null;
  }
};

export default InputProvider;
