import React from 'react';
import { Monitor, Smartphone } from 'lucide-react';
import { useAppState } from '../../hooks/useAppState';
import { useDragToScroll } from '../../hooks/useDragToScroll';
import { useViewportFrame } from '../../hooks/useViewportFrame';
import { config } from '../../config';

interface AppShellProps {
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  const { appShellRef } = useAppState();
  const { isDesktopFinePointer, desktopWidescreen, toggleDesktopWidescreen } =
    useViewportFrame();
  useDragToScroll(appShellRef);

  if (isDesktopFinePointer) {
    return (
      <div id="desktop-stage" className={desktopWidescreen ? 'is-widescreen' : ''}>
        {/* Subtle ambient desktop label & viewport preview switch */}
        <div className="fixed top-4 left-5 right-5 flex items-center justify-between text-heroText/80 text-xs pointer-events-none z-10">
          <div className="flex items-center gap-2 pointer-events-auto">
            <span className="font-serif font-bold text-sm text-heroText">{config.appName}</span>
            <span className="px-2 py-0.5 rounded-full bg-heroText/10 text-[11px] font-medium">
              NMLS #{config.nmlsCompany}
            </span>
          </div>
          <button
            type="button"
            onClick={toggleDesktopWidescreen}
            className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-heroText/10 hover:bg-heroText/20 px-3 py-1.5 text-[11px] font-semibold text-heroText transition-colors border border-heroText/15"
            aria-label={
              desktopWidescreen ? 'Switch to Redmi 12 5G frame' : 'Switch to expanded desktop view'
            }
          >
            {desktopWidescreen ? (
              <>
                <Smartphone className="w-3.5 h-3.5" />
                <span>Redmi 12 5G Frame</span>
              </>
            ) : (
              <>
                <Monitor className="w-3.5 h-3.5" />
                <span>Expand Desktop View</span>
              </>
            )}
          </button>
        </div>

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
