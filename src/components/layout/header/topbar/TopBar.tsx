import React from 'react';
import Link from 'next/link';
import Image from "next/image";
import { NavItem } from '../../../../config/nav-bar-config';
import styles from './top-bar.module.css';
import { VideoText } from "@/components/ui/video-text"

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
      className={`${styles.topBar} ${isOpen ? styles.topBarOpen : ''}`}
    >
      <Link href="/" className={styles.logo} onClick={onCloseMenu}>
        <Image
          src={'https://placehold.co/125x70.png'}
          alt="asdas"
          width={125}
          height={70}
        />
        <div className={styles.logoText}>
          <VideoText src="https://usarb.md/wp-content/uploads/2025/09/1%20(1).mp4">USARB</VideoText>
        </div>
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