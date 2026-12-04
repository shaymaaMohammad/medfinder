import styled from "styled-components";

interface ButtonContainerProps {
  $variant: "solid" | "outline" | "text";
  $borderColor: "primary" | "white";
  $size: "sm" | "md";
}

export const ButtonContainer = styled.div<ButtonContainerProps>`
  width: ${({ $size }) => ($size === "sm" ? "auto" : "100%")};

  display: ${({ $size }) => ($size === "sm" ? "inline-flex" : "flex")};

  .custom-btn {
    width: ${({ $size }) => ($size === "sm" ? "auto" : "100%")};

    min-height: ${({ $size }) => ($size === "sm" ? "36px" : "46px")};

    padding-inline: ${({ $size }) => ($size === "sm" ? "16px" : "20px")};

    border-radius: var(--radius-default);

    font-family: inherit;
    font-size: ${({ $size }) => ($size === "sm" ? "0.8125rem" : "0.9375rem")};
    font-weight: 600;

    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;

    box-sizing: border-box;
    white-space: nowrap;

    cursor: pointer;
    text-decoration: none;

    transition: all var(--transition-normal);

    background-color: ${({ $variant }) =>
      $variant === "solid" ? "var(--primary)" : "transparent"};

    color: ${({ $variant, $borderColor }) => {
      if ($variant === "solid") return "var(--on-primary)";

      if ($borderColor === "white") return "#ffffff";

      return "var(--primary)";
    }};

    border: ${({ $variant, $borderColor }) => {
      if ($variant === "text") return "none";

      if ($variant === "outline") {
        return $borderColor === "white"
          ? "1px solid rgba(255,255,255,0.4)"
          : "1px solid var(--primary)";
      }

      return "1px solid transparent";
    }};

    &:hover:not(:disabled):not([aria-disabled="true"]) {
      background-color: ${({ $variant, $borderColor }) => {
        if ($variant === "solid") return "var(--primary)";

        if ($borderColor === "white") {
          return "rgba(255,255,255,0.1)";
        }

        return "var(--primary-container)";
      }};

      border-color: ${({ $variant }) =>
        $variant === "outline" ? "var(--primary)" : "transparent"};

      filter: ${({ $variant }) =>
        $variant === "solid" ? "brightness(0.92)" : "none"};
    }

    &:focus-visible {
      outline: 2px solid var(--outline-focus);
      outline-offset: 3px;
    }

    &:disabled,
    &[aria-disabled="true"] {
      opacity: 0.55;
      cursor: not-allowed;
      pointer-events: none;
    }

    .button-spinner {
      width: 16px;
      height: 16px;

      border: 2px solid currentColor;
      border-right-color: transparent;

      border-radius: 50%;

      animation: button-spin 0.65s linear infinite;
    }

    .button-icon {
      width: 19px;
      height: 19px;
      object-fit: contain;
    }

    i {
      font-size: 1.1rem;
    }

    @keyframes button-spin {
      to {
        transform: rotate(360deg);
      }
    }
  }

  .custom-btn.social-btn {
    width: 100%;
    min-height: 46px;

    background-color: var(--surface);
    color: var(--on-surface);

    border: 1px solid var(--outline);

    &:hover {
      background-color: var(--surface-variant);
      filter: none;
    }
  }
`;
