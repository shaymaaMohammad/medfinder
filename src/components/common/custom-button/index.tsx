import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from "react";

import { Link } from "react-router-dom";
import { ButtonContainer } from "./styles";

type ButtonVariant = "solid" | "outline" | "text";
type ButtonSize = "sm" | "md";
type BorderColor = "primary" | "white";

interface CustomButtonProps {
  text?: string;
  children?: ReactNode;

  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  className?: string;

  onClick?: () => void;

  icon?: string;
  imgSrc?: string;

  variant?: ButtonVariant;
  borderColor?: BorderColor;

  size?: ButtonSize;
  to?: string;

  disabled?: boolean;
  loading?: boolean;
  loadingText?: string;
}

function CustomButton({
  text,
  children,
  type = "button",
  className = "",
  onClick,
  icon,
  imgSrc,
  variant = "solid",
  borderColor = "primary",
  size = "md",
  to,
  disabled = false,
  loading = false,
  loadingText,
}: CustomButtonProps) {
  const isDisabled = disabled || loading;

  const renderButtonContent = () => {
    if (loading) {
      return (
        <>
          <span className="button-spinner" aria-hidden="true" />
          <span>{loadingText || text || "Loading..."}</span>
        </>
      );
    }

    if (children) return children;

    return (
      <>
        {imgSrc && <img className="button-icon" src={imgSrc} alt="" />}

        {icon && <i className={`bi bi-${icon}`} aria-hidden="true" />}

        {text && <span>{text}</span>}
      </>
    );
  };

  return (
    <ButtonContainer $variant={variant} $borderColor={borderColor} $size={size}>
      {to ? (
        <Link
          to={to}
          className={`custom-btn ${className}`}
          onClick={(event: MouseEvent<HTMLAnchorElement>) => {
            if (isDisabled) {
              event.preventDefault();
              return;
            }

            onClick?.();
          }}
          aria-disabled={isDisabled}
          tabIndex={isDisabled ? -1 : 0}
        >
          {renderButtonContent()}
        </Link>
      ) : (
        <button
          type={type}
          className={`custom-btn ${className}`}
          onClick={onClick}
          disabled={isDisabled}
        >
          {renderButtonContent()}
        </button>
      )}
    </ButtonContainer>
  );
}

export default CustomButton;
