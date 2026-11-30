'use client';

import React, { useEffect, useRef } from 'react';
import { navigationData } from '../../../config/header/nav-bar-config';
import { HEADER_CONFIG, MOBILE_ROOT, resolveColumns } from '../../../config/header/header-config';
import { useDropdownState } from '../../../hooks/header/use-dropdown-state-hook';
import { useElementWidth } from '../../../hooks/header/use-element-width-hook';
import { useNavShift } from '../../../hooks/header/use-nav-shift-hook';
import { TopBar } from './topbar/TopBar';
import { DropdownPanel } from './dropdownpanel/DropdownPanel';
import styles from './Header-styles.module.css';
import Container from '../../Container';

export default function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const topNavRef = useRef<HTMLElement>(null);

  const width = useElementWidth(headerRef);
  const isMobile = width !== null && width < HEADER_CONFIG.mobileBreakpoint;
  const isMiniMobile = width !== null && width < HEADER_CONFIG.miniMobileBreakpoint;
  const maxVisibleColumns = resolveColumns(width);

  const {
    activePath,
    columnOffset,
    isClosing,
    isOpen,
    canGoBack,
    renderedColumns,
    closeMenu,
    handleMouseEnter,
    handleMouseLeave,
    handleSelect,
    handleBackLevel,
    toggleMobileMenu,
  } = useDropdownState(maxVisibleColumns, headerRef, isMobile, MOBILE_ROOT);

  useNavShift(isOpen && !isMobile, navigationData.length, headerRef, topNavRef);

  useEffect(() => {
    if (!isMobile || !isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isMobile, isOpen]);

  return (
    <header
      className={styles.header}
      ref={headerRef}
      data-mobile={isMobile || undefined}
      style={{ '--visible-columns': maxVisibleColumns } as React.CSSProperties}
      onMouseEnter={isMobile ? undefined : handleMouseEnter}
      onMouseLeave={isMobile ? undefined : handleMouseLeave}
    >
      <Container>
        <TopBar
          topNavRef={topNavRef}
          items={navigationData}
          activeRootId={activePath[0]?.id}
          isOpen={isOpen}
          isClosing={isClosing}
          isMobile={isMobile}
          isMiniMobile={isMiniMobile}
          onToggleMobile={toggleMobileMenu}
          onCloseMenu={closeMenu}
          onSelectItem={handleSelect}
        />

        <DropdownPanel
          activePath={activePath}
          renderedColumns={renderedColumns}
          columnOffset={columnOffset}
          canGoBack={canGoBack}
          isClosing={isClosing}
          isMobile={isMobile}
          onBackLevel={handleBackLevel}
          onCloseMenu={closeMenu}
          onSelectItem={handleSelect}
        />
      </Container>
    </header>
  );
}