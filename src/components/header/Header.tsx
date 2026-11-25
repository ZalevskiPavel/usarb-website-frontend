'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { NavItem, navigationData } from '../../config/nav-bar-config';
import styles from './Header-styles.module.css';

export default function Header() {
  const [activePath, setActivePath] = useState<NavItem[]>([]);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setActivePath([]);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (item: NavItem, depth: number, e: React.MouseEvent) => {
    if (!item.children || item.children.length === 0) {
      setActivePath([]);
      return;
    }

    e.preventDefault();

    setActivePath((prev) => {
      if (depth === 0 && prev[0]?.id === item.id) {
        return [];
      }
      const nextPath = prev.slice(0, depth);
      nextPath[depth] = item;
      return nextPath;
    });
  };

  return (
    <header className={styles.header} ref={headerRef}>
      <div className={styles.topBar}>
        <Link href="/" className={styles.logo} onClick={() => setActivePath([])}>
          UNIVERSITY
        </Link>

        <nav className={styles.topNav}>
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

        {activePath.length > 0 && (
          <button
            type="button"
            className={styles.closeBtn}
            onClick={() => setActivePath([])}
          >
            Close ✕
          </button>
        )}
      </div>

      {activePath.length > 0 && activePath[0].children && (
        <div className={styles.dropdownPanel}>
          <div className={styles.columnsWrapper}>
            {activePath.map((parentNode, levelIndex) => {
              if (!parentNode.children || parentNode.children.length === 0) return null;

              const nextLevelDepth = levelIndex + 1;
              const selectedInThisColumn = activePath[nextLevelDepth];

              return (
                <div key={parentNode.id} className={styles.column}>
                  <div className={styles.columnHeader}>
                    {parentNode.href ? (
                      <Link
                        href={parentNode.href}
                        className={styles.parentTitleLink}
                        onClick={() => setActivePath([])}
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
                    {parentNode.children.map((child) => {
                      const hasSubChildren = Boolean(child.children?.length);
                      const isSelected = selectedInThisColumn?.id === child.id;

                      return (
                        <li key={child.id} className={styles.columnItem}>
                          <Link
                            href={child.href || '#'}
                            className={`${styles.columnLink} ${
                              isSelected ? styles.columnLinkActive : ''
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