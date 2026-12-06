import React from 'react';
import Link from 'next/link';
import { NavItem } from '../../../../config/header/nav-bar-config';
import styles from './dropdown-panel.module.css';
import { Undo2, ChevronRight } from 'lucide-react';
import { RenderColumn } from '../../../../hooks/header/use-dropdown-state-hook';
import Container from '@/components/Container';
import { useTranslations } from 'next-intl';

interface DropdownPanelProps {
  activePath: NavItem[];
  renderedColumns: RenderColumn[];
  columnOffset: number;
  canGoBack: boolean;
  isClosing: boolean;
  onBackLevel: () => void;
  onCloseMenu: () => void;
  onSelectItem: (item: NavItem, depth: number, e: React.MouseEvent) => void;
  isMobile: boolean,
}

function validateUrl(path: string): string {
  const segments = path.split("/").filter(Boolean);
  const repeated = segments.filter((seg, i) => segments.indexOf(seg) !== i);
  let new_segments = Array();
  let answer = "/";
  for (let i = 0; i < segments.length; i++) {
    if (!repeated.includes(segments[i])) {
      new_segments.push(segments[i])
    } else if (!new_segments.includes(segments[i])) {
      new_segments.push(segments[i])
    }
  }
  for (let i = 0; i < new_segments.length; i++) {
    answer += new_segments[i];
    if (i < new_segments.length - 1) {
      answer += "/";
    }
  }
  return answer ?? "";
}

export function DropdownPanel({
  activePath,
  renderedColumns,
  columnOffset,
  canGoBack,
  isClosing,
  onBackLevel,
  onCloseMenu,
  onSelectItem,
  isMobile,
}: DropdownPanelProps) {
  const t = useTranslations('NavBar');
  if (activePath.length === 0) return null;
  const title = (item: NavItem) => t(`${item.i18nKey}.title`);
  const description = (item: NavItem) =>
    t.has(`${item.i18nKey}.description`) ? t(`${item.i18nKey}.description`) : null;

  return (
    <div className={`${styles.dropdownPanel}
    ${isMobile ? styles.dropdownPanelMobile : ''}
    ${isClosing ? styles.dropdownPanelClosing : ''}
    `}>
      <div className={styles.panelToolbar}>
        {canGoBack && (
          <button type="button" className={styles.backBtn} onClick={onBackLevel}>
            <Undo2 width={50} />
          </button>
        )}
      </div>

      <div className={styles.columnsWrapper}>
        <div className={styles.columnsViewport}>
          <div
            className={styles.columnsTrack}
            style={{ '--column-offset': columnOffset } as React.CSSProperties}
          >
            {renderedColumns.map(({ parentNode, levelIndex, selectedId, isLeaving }) => {
              const nextLevelDepth = levelIndex + 1;
              const isLastActive = !isLeaving && levelIndex === activePath.length - 1;

              return (
                <div
                  key={`${parentNode.id}-${levelIndex}`}
                  className={[
                    styles.column,
                    isLastActive ? styles.columnLast : '',
                    isLeaving ? styles.columnLeaving : '',
                  ].join(' ')}
                >
                  <div className={styles.columnHeader}>
                    {validateUrl(parentNode.href ?? "") ? (
                      <Link
                        href={validateUrl(parentNode.href ?? "")}
                        className={styles.parentTitleLink}
                        onClick={onCloseMenu}
                      >
                        {title(parentNode)}
                        
                        <ChevronRight
                          size={26}
                          strokeWidth={3}
                          aria-hidden="true"
                          className={styles.arrow}
                        />
                      </Link>
                    ) : (
                      <span className={styles.parentTitle}>{title(parentNode)}</span>
                    )}

                    {description(parentNode) && (
                      <p className={styles.parentDescription}>{description(parentNode)}</p>
                    )}
                  </div>

                  <ul className={styles.columnList}>
                    {parentNode.children!.map((child, idx) => {
                      const hasSubChildren = Boolean(child.children?.length);
                      const isSelected = isLeaving
                        ? selectedId === child.id
                        : activePath[nextLevelDepth]?.id === child.id;

                      return (
                        <li key={`${child.id}-${idx}`} className={styles.columnItem}>
                          <Link
                            href={validateUrl(child.href ?? "") || '#'}
                            className={`${styles.columnLink} ${isSelected ? styles.columnLinkActive : ''
                              }`}
                            onClick={(e) => onSelectItem(child, nextLevelDepth, e)}
                          >
                            <span>{title(child)}</span>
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
      </div>
    </div>

  );
}