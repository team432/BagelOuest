import './Button.css';

/**
 * Large, accessible button component
 * Designed for easy touch interaction by elderly users
 *
 * Props:
 * - children: Button text/content
 * - onClick: Click handler
 * - variant: 'primary' | 'secondary' | 'outline' (default: primary)
 * - size: 'normal' | 'large' (default: normal)
 * - fullWidth: boolean (default: true)
 * - disabled: boolean
 * - type: 'button' | 'submit' (default: button)
 * - ariaLabel: Accessibility label
 */
function Button({
  children,
  onClick,
  variant = 'primary',
  size = 'normal',
  fullWidth = true,
  disabled = false,
  type = 'button',
  ariaLabel
}) {
  const classNames = [
    'button',
    `button--${variant}`,
    `button--${size}`,
    fullWidth ? 'button--full-width' : ''
  ].filter(Boolean).join(' ');

  return (
    <button
      type={type}
      className={classNames}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}

export default Button;
