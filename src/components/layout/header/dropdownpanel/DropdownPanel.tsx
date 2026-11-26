import React from 'react';
import Link from 'next/link';
import { NavItem } from '../../../../config/nav-bar-config';
import styles from './dropdown-panel.module.css';

interface VisibleColumn {
  parentNode: NavItem;
  levelIndex: number;
}

interface DropdownPanelProps {
  activePath: NavItem[];
  visibleColumns: VisibleColumn[];
  columnOffset: number;
  canGoBack: boolean;
  isClosing: boolean;
  onBackLevel: () => void;
  onCloseMenu: () => void;
  onSelectItem: (item: NavItem, depth: number, e: React.MouseEvent) => void;
}

export function DropdownPanel({
  activePath,
  visibleColumns,
  columnOffset,
  canGoBack,
  isClosing,
  onBackLevel,
  onCloseMenu,
  onSelectItem,
}: DropdownPanelProps) {
  if (activePath.length === 0) return null;

  return (
    <div className={`${styles.dropdownPanel} ${isClosing ? styles.dropdownPanelClosing : ''}`}>
      <div className={styles.panelToolbar}>
        {canGoBack ? (
          <button type="button" className={styles.backBtn} onClick={onBackLevel}>
            ← Назад к уровню {columnOffset + 1}
          </button>
        ) : (
          <span className={styles.levelHint}>Уровень {columnOffset + 2}</span>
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
                    onClick={onCloseMenu}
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
                        className={`${styles.columnLink} ${
                          isSelected ? styles.columnLinkActive : ''
                        }`}
                        onClick={(e) => onSelectItem(child, nextLevelDepth, e)}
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
  );
}