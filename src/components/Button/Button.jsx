import { forwardRef, useImperativeHandle, useRef } from 'react';
import Icon from '../Icon';
import { useMagnetic } from '../../hooks/useMagnetic';
import styles from './Button.module.css';

/**
 * Pill button / link with a rolling-label hover and a magnetic pull.
 * Renders an <a> when given href, otherwise a <button>.
 */
const Button = forwardRef(function Button(
  { href, variant = 'primary', icon, iconPosition = 'end', magnetic = true, className = '', children, ...rest },
  forwardedRef,
) {
  const ref = useRef(null);
  useImperativeHandle(forwardedRef, () => ref.current);
  useMagnetic(ref, { strength: 0.25, enabled: magnetic });

  const Tag = href ? 'a' : 'button';
  const label = typeof children === 'string' ? children : null;

  return (
    <Tag
      ref={ref}
      href={href}
      type={href ? undefined : rest.type || 'button'}
      className={`${styles.btn} ${styles[variant]} ${icon && iconPosition === 'start' ? styles.iconStart : ''} ${className}`}
      {...rest}
    >
      <span className={styles.label}>
        <span className={styles.labelInner} data-text={label}>
          {children}
        </span>
      </span>
      {icon && (
        <span className={styles.icon} data-icon={icon}>
          <Icon name={icon} />
        </span>
      )}
    </Tag>
  );
});

export default Button;
