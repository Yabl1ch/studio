import { useCallback, type HTMLAttributes, type MouseEvent, type ReactNode } from 'react';

interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  interactive?: boolean;
  sweep?: boolean;
  cornerMarks?: boolean;
}

export function SpotlightCard({
  children,
  className = '',
  interactive = true,
  sweep = true,
  cornerMarks = false,
  onMouseMove,
  ...rest
}: SpotlightCardProps) {
  const handleMouseMove = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      const rect = event.currentTarget.getBoundingClientRect();
      event.currentTarget.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
      event.currentTarget.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
      onMouseMove?.(event);
    },
    [onMouseMove],
  );

  return (
    <div
      className={`ds-bento-card ${className}`}
      data-interactive={interactive ? 'true' : 'false'}
      data-spotlight={interactive ? 'true' : 'false'}
      onMouseMove={interactive ? handleMouseMove : onMouseMove}
      {...rest}
    >
      {sweep && <span className="ds-card-sweep-bar" aria-hidden="true" />}
      {cornerMarks && (
        <>
          <span className="ds-corner-mark top-3.5 left-3.5" aria-hidden="true" />
          <span className="ds-corner-mark top-3.5 right-3.5" aria-hidden="true" />
        </>
      )}
      <div className="relative z-[1] h-full">{children}</div>
    </div>
  );
}
