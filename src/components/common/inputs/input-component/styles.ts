import styled from "styled-components";

export const InputStyles = styled.div`
  width: 100%;

  .form-group {
    display: flex;
    flex-direction: column;
    width: 100%;
    text-align: start;

    label {
      margin-bottom: var(--gutter-sm);
      color: var(--on-surface);
      font-size: 0.9rem;
      font-weight: 600;

      .required-mark {
        color: #dc2626;
      }
    }

    .input-box {
      position: relative;
      display: flex;
      align-items: center;
      width: 100%;
      min-height: 48px;
      border: 1px solid var(--outline);
      border-radius: var(--radius-default);
      background-color: var(--surface);
      transition:
        border-color var(--transition-normal),
        box-shadow var(--transition-normal);

      &:focus-within {
        border-color: var(--outline-focus);
        box-shadow: 0 0 0 3px
          color-mix(in srgb, var(--outline-focus) 15%, transparent);
      }

      &.has-error {
        border-color: #dc2626;
      }

      input {
        width: 100%;
        min-width: 0;
        min-height: 46px;
        padding: 0.75rem 1rem;
        border: none;
        outline: none;
        border-radius: inherit;
        background: transparent;
        color: var(--on-surface);
        font-family: inherit;
        font-size: 0.9rem;

        &::placeholder {
          color: var(--on-surface-variant);
          opacity: 0.75;
        }

        &:disabled {
          cursor: not-allowed;
          opacity: 0.6;
        }
      }

      &:has(.bi-main-icon) input {
        padding-left: 2.85rem;
      }

      .bi-main-icon {
        position: absolute;
        left: 1rem;
        color: var(--on-surface-variant);
        font-size: 1.1rem;
        pointer-events: none;
      }

      .password-toggle {
        position: absolute;
        right: 0.9rem;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0.4rem;
        border: none;
        background: transparent;
        color: var(--on-surface-variant);
        cursor: pointer;
        font-size: 1.05rem;

        &:hover {
          color: var(--primary);
        }
      }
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
  }

  [dir="rtl"] & {
    .form-group {
      text-align: right;

      .input-box {
        &:has(.bi-main-icon) input {
          padding-right: 2.85rem;
          padding-left: 1rem;
        }

        .bi-main-icon {
          right: 1rem;
          left: auto;
        }

        .password-toggle {
          right: auto;
          left: 0.9rem;
        }
      }
    }
  }
`;
