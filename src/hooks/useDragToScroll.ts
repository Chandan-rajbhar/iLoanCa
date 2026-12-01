import { useEffect } from 'react';

function findScrollableAncestor(
  startEl: HTMLElement | null,
  boundaryEl: HTMLElement,
  axis: 'y' | 'x'
): HTMLElement | null {
  let curr: HTMLElement | null = startEl;
  while (curr && curr !== boundaryEl.parentElement) {
    const style = window.getComputedStyle(curr);
    if (axis === 'y') {
      const overflowY = style.overflowY;
      if (
        (overflowY === 'auto' || overflowY === 'scroll') &&
        curr.scrollHeight > curr.clientHeight + 1
      ) {
        return curr;
      }
    } else {
      const overflowX = style.overflowX;
      if (
        (overflowX === 'auto' || overflowX === 'scroll') &&
        curr.scrollWidth > curr.clientWidth + 1
      ) {
        return curr;
      }
    }
    if (curr === boundaryEl) break;
    curr = curr.parentElement;
  }
  return null;
}

export function useDragToScroll(containerRef: React.RefObject<HTMLElement>): void {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    let active = false;
    let didDrag = false;
    let startX = 0;
    let startY = 0;
    let startScrollTop = 0;
    let startScrollLeft = 0;
    let vTarget: HTMLElement | null = null;
    let hTarget: HTMLElement | null = null;
    let axisLock: 'x' | 'y' | null = null;
    let suppressNextClick = false;

    const onPointerDown = (e: PointerEvent) => {
      // Only handle left mouse button; let touch/finger scroll natively
      if (e.pointerType !== 'mouse' || e.button !== 0) return;

      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Never intercept native form controls, sliders, or signature canvas
      if (target.closest('input, textarea, select, option, canvas, [data-no-drag-scroll]')) {
        return;
      }

      vTarget = findScrollableAncestor(target, root, 'y');
      hTarget = findScrollableAncestor(target, root, 'x');
      if (!vTarget && !hTarget) return;

      active = true;
      didDrag = false;
      axisLock = null;
      startX = e.clientX;
      startY = e.clientY;
      startScrollTop = vTarget?.scrollTop ?? 0;
      startScrollLeft = hTarget?.scrollLeft ?? 0;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!active || e.pointerType !== 'mouse') return;

      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      if (!didDrag) {
        if (Math.hypot(dx, dy) < 5) return;
        didDrag = true;
        root.classList.add('is-drag-scrolling');
        if (hTarget && Math.abs(dx) > Math.abs(dy)) {
          axisLock = 'x';
        } else if (vTarget) {
          axisLock = 'y';
        } else if (hTarget) {
          axisLock = 'x';
        }
      }

      if (axisLock === 'x' && hTarget) {
        hTarget.scrollLeft = startScrollLeft - dx;
      } else if (axisLock === 'y' && vTarget) {
        vTarget.scrollTop = startScrollTop - dy;
      }
    };

    const stopDragging = () => {
      if (!active) return;
      if (didDrag) {
        suppressNextClick = true;
        setTimeout(() => {
          suppressNextClick = false;
        }, 60);
      }
      active = false;
      didDrag = false;
      axisLock = null;
      vTarget = null;
      hTarget = null;
      root.classList.remove('is-drag-scrolling');
    };

    const onClickCapture = (e: MouseEvent) => {
      if (!suppressNextClick) return;
      e.preventDefault();
      e.stopPropagation();
      suppressNextClick = false;
    };

    root.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', stopDragging);
    window.addEventListener('pointercancel', stopDragging);
    root.addEventListener('click', onClickCapture, true);

    return () => {
      root.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', stopDragging);
      window.removeEventListener('pointercancel', stopDragging);
      root.removeEventListener('click', onClickCapture, true);
      root.classList.remove('is-drag-scrolling');
    };
  }, [containerRef]);
}
