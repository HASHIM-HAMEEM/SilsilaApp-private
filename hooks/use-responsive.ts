import { useWindowDimensions } from 'react-native';

/**
 * Breakpoints (width-based):
 *   xs  < 360   — very small phones (320px)
 *   sm  < 430   — standard phones (375–414px)
 *   md  < 768   — large phones / phablets
 *   lg  >= 768  — tablets and web
 */
export type Breakpoint = 'xs' | 'sm' | 'md' | 'lg';

export interface ResponsiveValues {
  width: number;
  height: number;
  bp: Breakpoint;
  isXs: boolean;
  isSm: boolean;
  isMd: boolean;
  isLg: boolean;
  /** True on tablet / web (width >= 768) */
  isTablet: boolean;
  /** Content max-width for tablet/web centering */
  contentWidth: number;
  /** Horizontal padding that scales with screen size */
  hPad: number;
  /** Font scale factor relative to 375px baseline */
  fontScale: number;
  /** Scale a font size relative to 375px baseline */
  fs: (size: number) => number;
  /** Scale a spacing value relative to 375px baseline */
  sp: (size: number) => number;
}

const MAX_CONTENT_WIDTH = 600;

export function useResponsive(): ResponsiveValues {
  const { width, height } = useWindowDimensions();

  const bp: Breakpoint =
    width < 360 ? 'xs' :
    width < 430 ? 'sm' :
    width < 768 ? 'md' : 'lg';

  const isXs = bp === 'xs';
  const isSm = bp === 'sm';
  const isMd = bp === 'md';
  const isLg = bp === 'lg';
  const isTablet = isLg;

  const contentWidth = isTablet
    ? Math.min(width * 0.85, MAX_CONTENT_WIDTH)
    : width;

  const hPad = isXs ? 14 : isSm ? 18 : isMd ? 20 : 24;

  // Scale factor: 1.0 at 375px, slightly smaller on xs, slightly larger on lg
  const fontScale = Math.min(Math.max(width / 375, 0.88), 1.15);

  const fs = (size: number) => Math.round(size * fontScale);
  const sp = (size: number) => Math.round(size * fontScale);

  return {
    width,
    height,
    bp,
    isXs,
    isSm,
    isMd,
    isLg,
    isTablet,
    contentWidth,
    hPad,
    fontScale,
    fs,
    sp,
  };
}
