import { useState, useRef, useEffect, useCallback } from 'react';
import { NavItem } from '../../config/nav-bar-config'

const LEAVE_DELAY_MS = 180;
const CLEAR_ANIM_MS = 200;

export function useDropdownState(
  maxVisibleColumns: number,
  headerRef: React.RefObject<HTMLElement | null>
) {
  const [activePath, setActivePath] = useState<NavItem[]>([]);
  const [columnOffset, setColumnOffset] = useState<number>(0);
  const [isClosing, setIsClosing] = useState<boolean>(false);

  const leaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeAnimTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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

  const closeMenu = useCallback(() => {
    clearLeaveTimer();
    clearCloseTimer();
    setIsClosing(false);
    setActivePath([]);
    setColumnOffset(0);
  }, [clearLeaveTimer, clearCloseTimer]);

  const startClosingMenu = useCallback(() => {
    clearLeaveTimer();
    if (activePath.length === 0 || isClosing) return;

    setIsClosing(true);
    closeAnimTimerRef.current = setTimeout(() => {
      setActivePath([]);
      setColumnOffset(0);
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
    };
  }, [headerRef, closeMenu, clearLeaveTimer, clearCloseTimer]);

  const handleSelect = useCallback(
    (item: NavItem, depth: number, e: React.MouseEvent) => {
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

        const maxOffset = Math.max(0, nextPath.length - maxVisibleColumns);
        setColumnOffset(maxOffset);

        return nextPath;
      });
    },
    [closeMenu, maxVisibleColumns]
  );

  const handleBackLevel = useCallback(() => {
    setColumnOffset((prevOffset) => {
      if (prevOffset > 0) {
        return prevOffset - 1;
      }
      setActivePath([]);
      return 0;
    });
  }, []);

  const visibleColumns = activePath
    .map((parentNode, levelIndex) => ({ parentNode, levelIndex }))
    .filter(({ parentNode }) => Boolean(parentNode.children?.length))
    .slice(columnOffset, columnOffset + maxVisibleColumns);

  const canGoBack = activePath.length > 0 && columnOffset > 0;
  const isOpen = activePath.length > 0 && !isClosing;

  return {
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
  };
}