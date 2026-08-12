// Button.jsx
import React from 'react';

export const Button = ({
  children,
  onClick,
  href,
  download,
  target,
  rel,
  variant = 'primary', // 'primary' | 'secondary' | 'disabled'
  type = 'button',
  className = '',
  disabled = false,
  ...props
}) => {
  const baseClassName = `btn btn-${disabled ? 'disabled' : variant} ${className}`.trim();

  if (href) {
    if (disabled) {
      return (
        <span className={baseClassName} {...props}>
          {children}
        </span>
      );
    }
    return (
      <a
        href={href}
        className={baseClassName}
        download={download}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : rel}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={baseClassName}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};
