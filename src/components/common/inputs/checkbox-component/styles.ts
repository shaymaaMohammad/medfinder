import styled from "styled-components";

export const CheckboxStyles = styled.div`
  width: 100%;

  .form-group {
    display: flex;
    flex-direction: column;
    width: 100%;
    text-align: start;
  }

  .field-label {
    margin-bottom: var(--gutter-md);
    color: var(--on-surface);
    font-size: 0.9rem;
    font-weight: 600;
  }

  .required-mark {
    color: #dc2626;
  }

  .radio-options {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--gutter-md);
  }

  .radio-option {
    display: flex;
    align-items: center;
    gap: var(--gutter-sm);
    min-height: 52px;
    padding: var(--gutter-md);
    border: 1px solid var(--outline);
    border-radius: var(--radius-default);
    background: var(--surface);
    color: var(--on-surface);
    font-size: 0.9rem;
    cursor: pointer;
    transition: var(--transition-normal);

    &:has(input:checked) {
      border-color: var(--primary);
      background: var(--primary-container);
    }

    input {
      width: 17px;
      height: 17px;
      margin: 0;
      accent-color: var(--primary);
      cursor: pointer;
    }
  }

  .checkbox-option {
    display: flex;
    align-items: flex-start;
    gap: var(--gutter-sm);
    color: var(--on-surface-variant);
    font-size: 0.875rem;
    line-height: 1.6;
    cursor: pointer;

    input {
      width: 17px;
      height: 17px;
      flex-shrink: 0;
      margin-top: 3px;
      accent-color: var(--primary);
      cursor: pointer;
    }
  }

  input:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }

  .error-slot {
    min-height: 21px;
    margin-top: 5px;
    color: #dc2626;
    font-size: 0.8rem;
    line-height: 1.4;
    visibility: hidden;

    &.has-error {
      visibility: visible;
    }
  }

  [dir="rtl"] & {
    .form-group {
      text-align: right;
    }
  }

  @media (max-width: 480px) {
    .radio-options {
      grid-template-columns: 1fr;
    }
  }
`;
