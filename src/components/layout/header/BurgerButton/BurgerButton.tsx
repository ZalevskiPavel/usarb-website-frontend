import React from 'react';
import styles from './burger-button.module.css';

interface BurgerButtonProps {
  isOpen: boolean;
  onClick: () => void;
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}

export function BurgerButton({ isOpen, onClick, label = 'Meniu', className = '', style }: BurgerButtonProps) {
  return (
    <button
      type="button"
      className={`${styles.burger} ${isOpen ? styles.burgerOpen : ''} ${className}`}
      style={style}
      onClick={onClick}
      aria-expanded={isOpen}
      aria-label={label}
    >
      <span className={styles.line} />
      <span className={styles.line} />
      <span className={styles.line} />
    </button>
  );
}