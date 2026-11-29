import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { NavItem } from '../../config/header/nav-bar-config';

const LEAVE_DELAY_MS = 180;
const CLEAR_ANIM_MS = 200;
const COLUMN_LEAVE_MS = 220;

export interface RenderColumn {
  parentNode: NavItem;
  levelIndex: number;
  selectedId?: NavItem['id'];
  isLeaving: boolean;
}

type LeavingColumn = Omit<RenderColumn, 'isLeaving'>;

export function useDropdownState(
  maxVisibleColumns: number,
  headerRef: React.RefObject<HTMLElement | null>,
  isMobile: boolean,
  mobileRoot: NavItem
) {
  const [activePath, setActivePath] = useState<NavItem[]>([]);
  const columnOffset = Math.max(0, activePath.length - maxVisibleColumns);
  const [isClosing, setIsClosing] = useState<boolean>(false);
  const [leavingColumns, setLeavingColumns] = useState<LeavingColumn[]>([]);

  const leaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeAnimTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const leavingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [prevIsMobile, setPrevIsMobile] = useState(isMobile);
  if (prevIsMobile !== isMobile) {
    setPrevIsMobile(isMobile);
    setActivePath([]);
    setLeavingColumns([]);
    setIsClosing(false);
  }

  const clearLeaveTimer = useCallback(() => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
  }, []);

  const clearCloseTimer = useCallback(() => {
    if (closeAnimTimerRef.current) {
      clearTimeout(closeAnimTimerRef.current);
      closeAnimTimerRef.current = null;
    }
  }, []);

  const clearLeavingTimer = useCallback(() => {
    if (leavingTimerRef.current) {
      clearTimeout(leavingTimerRef.current);
      leavingTimerRef.current = null;
    }
  }, []);

  const closeMenu = useCallback(() => {
    clearLeaveTimer();
    clearCloseTimer();
    clearLeavingTimer();
    setIsClosing(false);
    setActivePath([]);

    setLeavingColumns([]);
  }, [clearLeaveTimer, clearCloseTimer, clearLeavingTimer]);

  const startClosingMenu = useCallback(() => {
    clearLeaveTimer();
    if (activePath.length === 0 || isClosing) return;

    setIsClosing(true);
    closeAnimTimerRef.current = setTimeout(() => {
      setActivePath([]);

      setLeavingColumns([]);
      setIsClosing(false);
    }, CLEAR_ANIM_MS);
  }, [activePath.length, isClosing, clearLeaveTimer]);

  const handleMouseEnter = useCallback(() => {
    clearLeaveTimer();
    if (isClosing) {
      clearCloseTimer();
      setIsClosing(false);
    }
  }, [isClosing, clearLeaveTimer, clearCloseTimer]);

  const handleMouseLeave = useCallback(() => {
    clearLeaveTimer();
    if (activePath.length === 0) return;

    leaveTimerRef.current = setTimeout(() => {
      startClosingMenu();
    }, LEAVE_DELAY_MS);
  }, [activePath.length, startClosingMenu, clearLeaveTimer]);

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
      clearCloseTimer();
      clearLeavingTimer();
    };
  }, [headerRef, closeMenu, clearLeaveTimer, clearCloseTimer, clearLeavingTimer]);

  const commitPath = useCallback(
    (nextPath: NavItem[]) => {
      const removed: LeavingColumn[] = activePath
        .slice(nextPath.length)
        .map((parentNode, i) => {
          const levelIndex = nextPath.length + i;
          return { parentNode, levelIndex, selectedId: activePath[levelIndex + 1]?.id };
        });

      clearLeavingTimer();

      if (removed.length > 0) {
        setLeavingColumns((prev) => [
          ...prev.filter(
            (c) =>
              c.levelIndex >= nextPath.length &&
              !removed.some((r) => r.levelIndex === c.levelIndex)
          ),
          ...removed,
        ]);
        leavingTimerRef.current = setTimeout(() => setLeavingColumns([]), COLUMN_LEAVE_MS);
      } else {
        setLeavingColumns((prev) => prev.filter((c) => c.levelIndex >= nextPath.length));
      }

      setActivePath(nextPath);

    },
    [activePath, maxVisibleColumns, clearLeavingTimer]
  );

  const handleSelect = useCallback(
    (item: NavItem, depth: number, e: React.MouseEvent) => {
      if (!item.children || item.children.length === 0) {
        closeMenu();
        return;
      }

      e.preventDefault();

      const isSameItem = activePath[depth]?.id === item.id;

      if (isSameItem) {
        if (depth === 0) {
          startClosingMenu();
        } else {
          commitPath(activePath.slice(0, depth));
        }
        return;
      }

      commitPath([...activePath.slice(0, depth), item]);
    },
    [activePath, closeMenu, startClosingMenu, commitPath]
  );

  const handleBackLevel = useCallback(() => {
    if (columnOffset > 0) {
      commitPath(activePath.slice(0, -1));
    } else {
      startClosingMenu();
    }
  }, [columnOffset, activePath, commitPath, startClosingMenu]);

  const toggleMobileMenu = useCallback(() => {
    if (activePath.length > 0 && !isClosing) {
      startClosingMenu();
      return;
    }
    clearCloseTimer();
    clearLeavingTimer();
    setIsClosing(false);
    setLeavingColumns([]);
    setActivePath([mobileRoot]);
  }, [activePath.length, isClosing, startClosingMenu, clearCloseTimer, clearLeavingTimer, mobileRoot]);

  const renderedColumns: RenderColumn[] = useMemo(() => {
    const active: RenderColumn[] = activePath.map((parentNode, levelIndex) => ({
      parentNode,
      levelIndex,
      selectedId: activePath[levelIndex + 1]?.id,
      isLeaving: false,
    }));

    const leaving: RenderColumn[] = leavingColumns
      .filter((c) => c.levelIndex >= activePath.length)
      .map((c) => ({ ...c, isLeaving: true }));

    return [...active, ...leaving];
  }, [activePath, leavingColumns]);

  const canGoBack = activePath.length > 0 && columnOffset > 0;
  const isOpen = activePath.length > 0 && !isClosing;

  return {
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
  };
}