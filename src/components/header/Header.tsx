'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { NavItem, navigationData } from '../../config/nav-bar-config';
import styles from './Header-styles.module.css';

const MAX_VISIBLE_COLUMNS = 3;
const LEAVE_DELAY_MS = 180;

export default function Header() {
  const [activePath, setActivePath] = useState<NavItem[]>([]);
  const [columnOffset, setColumnOffset] = useState<number>(0);

  const headerRef = useRef<HTMLElement>(null);
  const topNavRef = useRef<HTMLElement>(null);
  const leaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [isClosing, setIsClosing] = useState(false);
  const closeAnimTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const CLEAR_ANIM_MS = 200;

  const visibleColumns = activePath
    .map((parentNode, levelIndex) => ({ parentNode, levelIndex }))
    .filter(({ parentNode }) => Boolean(parentNode.children?.length))
    .slice(columnOffset, columnOffset + MAX_VISIBLE_COLUMNS);

  const canGoBack = activePath.length > 0 && columnOffset > 0;

  const isOpen = activePath.length > 0 && !isClosing;

  useEffect(() => {
    if (!isOpen) {
      headerRef.current?.style.setProperty('--nav-shift', '0px');
      return;
    }

    const updateShift = () => {
      const listEl = topNavRef.current?.querySelector('ul');
      const itemsCount = listEl?.children.length ?? navigationData.length;

      if (listEl && itemsCount > 0) {
        const shiftPercent = Math.max(15, 100 - (itemsCount - 1) * 4);
        headerRef.current?.style.setProperty('--shift-pct', `${shiftPercent}%`);
      }
    };

    updateShift();
    window.addEventListener('resize', updateShift);
    return () => window.removeEventListener('resize', updateShift);
  }, [isOpen, navigationData.length]);

  const startClosingMenu = () => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
    if (activePath.length === 0 || isClosing) return;

    setIsClosing(true);
    closeAnimTimerRef.current = setTimeout(() => {
      setActivePath([]);
      setColumnOffset(0);
      setIsClosing(false);
    }, CLEAR_ANIM_MS);
  };

  const clearLeaveTimer = () => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
  };

  const closeMenu = () => {
    clearLeaveTimer();
    setActivePath([]);
    setColumnOffset(0);
  };

  const handleMouseEnter = () => {
    clearLeaveTimer();
    if (isClosing) {
      setIsClosing(false);
    }
  };

  const handleMouseLeave = () => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
    }
    if (activePath.length === 0) return;

    leaveTimerRef.current = setTimeout(() => {
      startClosingMenu();
    }, LEAVE_DELAY_MS);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        closeMenu();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      clearLeaveTimer();
    };
  }, []);

  const handleSelect = (item: NavItem, depth: number, e: React.MouseEvent) => {
    if (!item.children || item.children.length === 0) {
      closeMenu();
      return;
    }

    e.preventDefault();

    setActivePath((prev) => {
      if (depth === 0 && prev[0]?.id === item.id) {
        setColumnOffset(0);
        return [];
      }

      const nextPath = prev.slice(0, depth);
      nextPath[depth] = item;

      const totalColumns = nextPath.length;
      const maxOffset = Math.max(0, totalColumns - MAX_VISIBLE_COLUMNS);
      setColumnOffset(maxOffset);

      return nextPath;
    });
  };

  const handleBackLevel = () => {
    setColumnOffset((prevOffset) => {
      if (prevOffset > 0) {
        return prevOffset - 1;
      }
      setActivePath([]);
      return 0;
    });
  };

  return (
    <header
      className={styles.header}
      ref={headerRef}
      style={{ '--visible-columns': MAX_VISIBLE_COLUMNS } as React.CSSProperties}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className={`${styles.topBar} ${isOpen ? styles.topBarOpen : ''} ${isClosing ? styles.topBarClosing : ''
          }`}
      >
        <Link href="/" className={styles.logo} onClick={closeMenu}>
          UNIVERSITY
        </Link>

        <nav ref={topNavRef} className={styles.topNav}>
          <ul className={styles.topList}>
            {navigationData.map((item) => {
              const isActive = activePath[0]?.id === item.id;
              const hasChildren = Boolean(item.children?.length);

              return (
                <li key={item.id} className={styles.topItem}>
                  <Link
                    href={item.href || '#'}
                    className={`${styles.topLink} ${isActive ? styles.topLinkActive : ''}`}
                    onClick={(e) => handleSelect(item, 0, e)}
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

      {activePath.length > 0 && activePath[0].children && (
        <div className={`${styles.dropdownPanel} ${isClosing ? styles.dropdownPanelClosing : ''}`}>
          <div className={styles.panelToolbar}>
            {canGoBack ? (
              <button
                type="button"
                className={styles.backBtn}
                onClick={handleBackLevel}
              >
                ← Назад к уровню {columnOffset + 1}
              </button>
            ) : (
              <span className={styles.levelHint}>
                Уровень {columnOffset + 2}
              </span>
            )}
          </div>

          <div className={styles.columnsWrapper}>
            {visibleColumns.map(({ parentNode, levelIndex }) => {
              const nextLevelDepth = levelIndex + 1;
              const selectedInThisColumn = activePath[nextLevelDepth];

              return (
                <div key={`${parentNode.id}-${levelIndex}`} className={styles.column}>
                  <div className={styles.columnHeader}>
                    {parentNode.href ? (
                      <Link
                        href={parentNode.href}
                        className={styles.parentTitleLink}
                        onClick={closeMenu}
                      >
                        {parentNode.label} <span className={styles.arrow}>→</span>
                      </Link>
                    ) : (
                      <span className={styles.parentTitle}>{parentNode.label}</span>
                    )}

                    {parentNode.description && (
                      <p className={styles.parentDescription}>{parentNode.description}</p>
                    )}
                  </div>

                  <ul className={styles.columnList}>
                    {parentNode.children!.map((child, idx) => {
                      const hasSubChildren = Boolean(child.children?.length);
                      const isSelected = selectedInThisColumn?.id === child.id;

                      return (
                        <li key={`${child.id}-${idx}`} className={styles.columnItem}>
                          <Link
                            href={child.href || '#'}
                            className={`${styles.columnLink} ${isSelected ? styles.columnLinkActive : ''
                              }`}
                            onClick={(e) => handleSelect(child, nextLevelDepth, e)}
                          >
                            <span>{child.label}</span>
                            {hasSubChildren && <span className={styles.chevronRight}>›</span>}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}