'use client';

import React, { useRef } from 'react';
import { navigationData } from '../../../config/nav-bar-config';
import { useDropdownState } from '../../../hooks/header/use-dropdown-state-hook';
import { useNavShift } from '../../../hooks/header/use-nav-shift-hook';
import { TopBar } from './topbar/TopBar';
import { DropdownPanel } from './dropdownpanel/DropdownPanel';
import styles from './Header-styles.module.css';
import { Container } from '../../Container';

const MAX_VISIBLE_COLUMNS = 3;

export default function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const topNavRef = useRef<HTMLElement>(null);

  const {
    activePath,
    columnOffset,
    isClosing,
    isOpen,
    canGoBack,
    visibleColumns,
    closeMenu,
    handleMouseEnter,
    handleMouseLeave,
    handleSelect,
    handleBackLevel,
  } = useDropdownState(MAX_VISIBLE_COLUMNS, headerRef);

  useNavShift(isOpen, navigationData.length, headerRef, topNavRef);

  return (
    <header
      className={styles.header}
      ref={headerRef}
      style={{ '--visible-columns': MAX_VISIBLE_COLUMNS } as React.CSSProperties}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Container>
        <TopBar
          topNavRef={topNavRef}
          items={navigationData}
          activeRootId={activePath[0]?.id}
          isOpen={isOpen}
          isClosing={isClosing}
          onCloseMenu={closeMenu}
          onSelectItem={handleSelect}
        />

        <DropdownPanel
          activePath={activePath}
          visibleColumns={visibleColumns}
          columnOffset={columnOffset}
          canGoBack={canGoBack}
          isClosing={isClosing}
          onBackLevel={handleBackLevel}
          onCloseMenu={closeMenu}
          onSelectItem={handleSelect}
        />
      </Container>
    </header>
  );
}