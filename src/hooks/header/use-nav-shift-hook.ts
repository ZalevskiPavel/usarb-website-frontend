import { useEffect } from 'react';

export function useNavShift(
  isOpen: boolean,
  itemsLength: number,
  headerRef: React.RefObject<HTMLElement | null>,
  topNavRef: React.RefObject<HTMLElement | null>
) {
  useEffect(() => {
    if (!isOpen) {
      headerRef.current?.style.setProperty('--shift-pct', '0%');
      return;
    }

    const updateShift = () => {
      const listEl = topNavRef.current?.querySelector('ul');
      const itemsCount = listEl?.children.length ?? itemsLength;

      if (listEl && itemsCount > 0) {
        const shiftPercent = Math.max(15, 100 - (itemsCount - 1) * 4);
        headerRef.current?.style.setProperty('--shift-pct', `${shiftPercent}%`);
      }
    };

    updateShift();
    window.addEventListener('resize', updateShift);
    return () => window.removeEventListener('resize', updateShift);
  }, [isOpen, itemsLength, headerRef, topNavRef]);
}