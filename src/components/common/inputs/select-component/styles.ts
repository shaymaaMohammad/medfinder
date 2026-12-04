import styled from "styled-components";

export const SelectStyles = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;

  > label {
    margin-bottom: var(--gutter-sm);
    color: var(--on-surface);
    font-size: 0.9rem;
    font-weight: 600;
  }

  .react-select__control {
    min-height: 48px;
    border: 1px solid var(--outline);
    border-radius: var(--radius-default);
    background: var(--surface);
    box-shadow: none;
    transition: var(--transition-normal);

    &:hover {
      border-color: var(--outline-focus);
    }

    &.react-select__control--is-focused {
      border-color: var(--outline-focus);
      box-shadow: 0 0 0 3px
        color-mix(in srgb, var(--outline-focus) 15%, transparent);
    }
  }

  .react-select__single-value,
  .react-select__input-container {
    color: var(--on-surface);
  }

  .react-select__placeholder {
    color: var(--on-surface-variant);
    opacity: 0.75;
  }

  .react-select__menu {
    z-index: 10;
    border: 1px solid var(--outline);
    border-radius: var(--radius-default);
    background: var(--surface);
  }

  .react-select__option {
    color: var(--on-surface);
    cursor: pointer;

    &.react-select__option--is-focused {
      background: var(--surface-variant);
    }

    &.react-select__option--is-selected {
      background: var(--primary);
      color: var(--on-primary);
    }
  }

  .error-slot {
    min-height: 21px;
    margin-top: 5px;
    color: #dc2626;
    font-size: 0.8rem;
    visibility: hidden;

    &.has-error {
      visibility: visible;
    }
  }
`;
