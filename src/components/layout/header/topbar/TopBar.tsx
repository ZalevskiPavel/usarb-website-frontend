import React from 'react';
import Link from 'next/link';
import { NavItem } from '../../../../config/nav-bar-config';
import styles from './top-bar.module.css';

interface TopBarProps {
  topNavRef: React.RefObject<HTMLElement | null>;
  items: NavItem[];
  activeRootId?: string;
  isOpen: boolean;
  isClosing: boolean;
  onCloseMenu: () => void;
  onSelectItem: (item: NavItem, depth: number, e: React.MouseEvent) => void;
}

export function TopBar({
  topNavRef,
  items,
  activeRootId,
  isOpen,
  isClosing,
  onCloseMenu,
  onSelectItem,
}: TopBarProps) {
  return (
    <div
      className={`${styles.topBar} ${isOpen ? styles.topBarOpen : ''} ${
        isClosing ? styles.topBarClosing : ''
      }`}
    >
      <Link href="/" className={styles.logo} onClick={onCloseMenu}>
        UNIVERSITY
      </Link>

      <nav ref={topNavRef} className={styles.topNav}>
        <ul className={styles.topList}>
          {items.map((item) => {
            const isActive = activeRootId === item.id;
            const hasChildren = Boolean(item.children?.length);

            return (
              <li key={item.id} className={styles.topItem}>
                <Link
                  href={item.href || '#'}
                  className={`${styles.topLink} ${isActive ? styles.topLinkActive : ''}`}
                  onClick={(e) => onSelectItem(item, 0, e)}
                >
                  {item.label}
                  {hasChildren && <span className={styles.chevronDown}>▾</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}