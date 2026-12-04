import styled from "styled-components";

export const RegisterStyles = styled.div`
  min-height: 100vh;
  background: var(--background);
  color: var(--on-background);
  font-family: var(--font-body);

  .register-wrapper {
    display: grid;
    grid-template-columns: minmax(360px, 42%) minmax(0, 1fr);
    min-height: 100vh;
  }

  /* Sidebar */

  .register-sidebar {
    position: relative;
    display: flex;
    overflow: hidden;
    background: var(--primary);
    color: var(--on-primary);
    isolation: isolate;

    &::before {
      position: absolute;
      z-index: -1;
      top: -160px;
      right: -140px;
      width: 420px;
      height: 420px;
      border: 1px solid color-mix(in srgb, var(--on-primary) 12%, transparent);
      border-radius: 50%;
      content: "";
    }

    &::after {
      position: absolute;
      z-index: -1;
      right: -100px;
      bottom: -240px;
      width: 500px;
      height: 500px;
      border: 1px solid color-mix(in srgb, var(--on-primary) 10%, transparent);
      border-radius: 50%;
      content: "";
    }
  }

  .sidebar-content {
    position: relative;
    width: 100%;
    min-height: 100vh;
  }

  .brand {
    position: absolute;
    top: var(--gutter-xl);
    left: clamp(32px, 5vw, 72px);
    z-index: 2;

    display: inline-flex;
    align-items: center;
    gap: var(--gutter-sm);

    width: fit-content;
    color: inherit;
    font-family: var(--font-display);
    font-size: 23px;
    font-weight: 800;
    text-decoration: none;
  }

  .brand-icon {
    display: grid;
    place-items: center;
    width: 42px;
    height: 42px;
    border-radius: var(--radius-default);
    background: var(--primary-container);
    color: var(--on-primary-container);
    font-size: 25px;
    font-weight: 900;
  }

  .sidebar-message {
    position: absolute;
    top: 50%;
    left: clamp(32px, 5vw, 72px);
    right: clamp(32px, 5vw, 72px);

    max-width: 460px;
    transform: translateY(-50%);
  }

  .sidebar-message > span {
    display: block;
    margin-bottom: var(--gutter-md);
    color: var(--primary-container);
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 1.5px;
  }

  .sidebar-message h1 {
    margin: 0;
    font-family: var(--font-display);
    font-size: clamp(38px, 4vw, 58px);
    font-weight: 800;
    letter-spacing: -1.5px;
    line-height: 1.12;
  }

  .sidebar-message p {
    max-width: 390px;
    margin: var(--gutter-lg) 0 0;
    color: var(--on-primary);
    font-size: 15px;
    font-weight: 500;
    line-height: 1.8;
    opacity: 0.85;
  }

  /* Main */

  .register-main {
    display: flex;
    justify-content: center;
    align-items: center;
    min-width: 0;
    padding: var(--gutter-xl) clamp(24px, 4vw, 64px);
  }

  .register-content {
    min-width: 0;
  }

  .form-heading {
    margin-bottom: var(--gutter-xl);
  }

  .form-heading > span {
    display: block;
    margin-bottom: var(--gutter-sm);
    color: var(--primary);
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 0.5px;
  }

  .form-heading h2 {
    margin: 0;
    color: var(--on-background);
    font-family: var(--font-display);
    font-size: clamp(30px, 3vw, 38px);
    font-weight: 800;
    letter-spacing: -1px;
    line-height: 1.2;
  }

  .form-heading p {
    margin: var(--gutter-sm) 0 0;
    color: var(--on-surface-variant);
    font-size: 14px;
    font-weight: 500;
    line-height: 1.7;
  }

  /* Form */

  .form-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--gutter-md);
  }

  .form-field {
    min-width: 0;
  }

  .full-width {
    grid-column: 1 / -1;
  }

  /* Actions */

  .register-submit {
    width: 100%;
    margin-top: var(--gutter-lg);
  }

  .login-prompt {
    margin: var(--gutter-lg) 0 0;
    color: var(--on-surface-variant);
    font-size: 13px;
    font-weight: 500;
    text-align: center;

    a {
      color: var(--primary);
      font-weight: 800;
      text-decoration: none;
      transition: color var(--transition-fast);

      &:hover {
        text-decoration: underline;
      }
    }
  }

  .back-home {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--gutter-sm);

    margin-top: var(--gutter-md);
    color: var(--on-surface-variant);
    font-size: 13px;
    font-weight: 600;
    text-decoration: none;
    transition: color var(--transition-normal);

    &:hover {
      color: var(--primary);
    }
  }

  /* Responsive */

  @media (max-width: 1000px) {
    .register-wrapper {
      grid-template-columns: minmax(300px, 40%) minmax(0, 1fr);
    }

    .brand {
      left: var(--gutter-xl);
    }

    .sidebar-message {
      left: var(--gutter-xl);
      right: var(--gutter-xl);
    }

    .register-main {
      padding-inline: var(--gutter-lg);
    }
  }

  @media (max-width: 760px) {
    .register-wrapper {
      display: flex;
      flex-direction: column;
    }

    .register-sidebar {
      display: block;
      flex: 0 0 300px;
      min-height: 300px;
    }

    .sidebar-content {
      min-height: 300px;
    }

    .brand {
      top: var(--gutter-lg);
      left: var(--page-gutter);
    }

    .sidebar-message {
      top: 55%;
      left: var(--page-gutter);
      right: var(--page-gutter);
      max-width: 520px;
      margin-inline: auto;
      text-align: center;
    }

    .sidebar-message > span {
      margin-bottom: var(--gutter-sm);
    }

    .sidebar-message h1 {
      font-size: clamp(30px, 7vw, 42px);
    }

    .sidebar-message p {
      max-width: 440px;
      margin: var(--gutter-sm) auto 0;
      font-size: 13px;
    }

    .register-main {
      position: relative;
      z-index: 2;
      display: flex;
      flex: 1;
      align-items: flex-start;

      margin-top: -24px;
      padding: var(--gutter-xl) var(--page-gutter);

      border-radius: var(--radius-xl) var(--radius-xl) 0 0;
      background: var(--surface);
      box-shadow: 0 -8px 30px
        color-mix(in srgb, var(--on-background) 8%, transparent);
    }

    .form-heading {
      margin-bottom: var(--gutter-lg);
    }
  }

  @media (max-width: 480px) {
    .register-sidebar {
      flex-basis: 270px;
      min-height: 270px;
    }

    .sidebar-content {
      min-height: 270px;
    }

    .sidebar-message {
      top: 57%;
    }

    .sidebar-message h1 {
      font-size: 30px;
    }

    .form-grid {
      grid-template-columns: 1fr;
    }

    .full-width {
      grid-column: auto;
    }
  }
`;
