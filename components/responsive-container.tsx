import { View, type ViewProps } from 'react-native';
import { useResponsive } from '@/hooks/use-responsive';
import { cn } from '@/lib/utils';

interface ResponsiveContainerProps extends ViewProps {
  className?: string;
  /** If true, uses contentWidth (tablet centering). Default: true */
  centered?: boolean;
}

/**
 * Centers content on tablet/web with a max-width, full-width on phones.
 * Wrap the inner content of screens with this (not the whole ScreenContainer).
 */
export function ResponsiveContainer({
  children,
  className,
  centered = true,
  style,
  ...props
}: ResponsiveContainerProps) {
  const { isTablet, contentWidth, width } = useResponsive();

  return (
    <View
      className={cn('flex-1', className)}
      style={[
        centered && isTablet
          ? { width: contentWidth, alignSelf: 'center' }
          : { width: '100%' },
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
}
