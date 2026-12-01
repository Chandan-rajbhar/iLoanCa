import React from 'react';
import { useAppState } from '../../hooks/useAppState';
import { useDragToScroll } from '../../hooks/useDragToScroll';
import { useViewportFrame } from '../../hooks/useViewportFrame';

interface AppShellProps {
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  const { appShellRef } = useAppState();
  const { isDesktopFinePointer, desktopWidescreen } = useViewportFrame();
  useDragToScroll(appShellRef);

  if (isDesktopFinePointer) {
    return (
      <div id="desktop-stage" className={desktopWidescreen ? 'is-widescreen' : ''}>
        <div id="phone-bezel">
          {/* Redmi 12 5G centered punch-hole front camera */}
          {!desktopWidescreen && (
            <div
              className="pointer-events-none absolute top-[13px] left-1/2 -translate-x-1/2 z-[95] w-3 h-3 rounded-full bg-[#090c14] ring-1 ring-white/15 shadow-inner flex items-center justify-center"
              aria-hidden="true"
            >
              <span className="w-1 h-1 rounded-full bg-[#243252]" />
            </div>
          )}
          <div id="app-shell" ref={appShellRef}>
            {children}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div id="app-shell" ref={appShellRef}>
      {children}
    </div>
  );
};
