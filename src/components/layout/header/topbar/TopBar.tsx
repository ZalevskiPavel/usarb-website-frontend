import React from 'react';
import Link from 'next/link';
import Image from "next/image";
import { NavItem } from '../../../../config/header/nav-bar-config';
import styles from './top-bar.module.css';
import { VideoText } from "@/components/ui/video-text"
import { ChevronDown } from 'lucide-react';
import { BurgerButton } from '../headerburgerbutton/BurgerButton';

interface TopBarProps {
  topNavRef: React.RefObject<HTMLElement | null>;
  items: NavItem[];
  activeRootId?: string;
  isOpen: boolean;
  isClosing: boolean;
  onCloseMenu: () => void;
  onSelectItem: (item: NavItem, depth: number, e: React.MouseEvent) => void;
  isMobile: boolean;
  onToggleMobile: () => void;
}

export function TopBar({
  topNavRef,
  items,
  activeRootId,
  isOpen,
  isClosing,
  onCloseMenu,
  onSelectItem,
  isMobile,
  onToggleMobile,
}: TopBarProps) {
  return (
    <div
      className={`${styles.topBar} ${isOpen ? styles.topBarOpen : ''} ${isMobile ? styles.topBarMobile : ''
        }`}
    >
      <Link href="/" className={styles.logo} onClick={onCloseMenu}>
        {!isMobile && <Image
          src={'/images/logo_usarb.png'}
          alt="asdas"
          width={160}
          height={48}
          style={{ width: "auto", height: "48px" }}
          loading='eager'
        />}
        {(isMobile || !isOpen) && <div className={styles.logoText}>
          {<VideoText src="https://usarb.md/wp-content/uploads/2025/09/1%20(1).mp4">USARB</VideoText>}
        </div>}
      </Link>

      {isMobile ? (
        <BurgerButton isOpen={isOpen} onClick={onToggleMobile} />
      ) : (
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
                    {hasChildren && <span className={styles.chevronDown}>
                      <ChevronDown size={18} strokeWidth={2} aria-hidden="true" />
                    </span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>)}
    </div>
  );
}
