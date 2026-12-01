type IconProps = {
  className?: string;
  strokeWidth?: number;
};

const base = (className?: string) => className ?? "h-5 w-5";

export function IconBranch({ className, strokeWidth = 1.2 }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={base(className)}
      aria-hidden="true"
    >
      <path d="M5 27c6.5-2.5 12-8.5 16-17" />
      <path d="M10.5 20c-3.7.4-5.9-1.3-6.9-4.6 3.6-1 6.3.2 7.6 3.2" />
      <path d="M15.5 13.4c-1-3.7.1-6.2 3-8 1.9 3.2 1.3 6-1.3 8" />
      <path d="M18.4 15.6c2.7-2.5 5.4-2.9 8.4-1-1.4 3.4-4 4.5-7.2 3.1" />
      <circle cx="9.6" cy="22.2" r="1.5" />
      <circle cx="18.9" cy="9.7" r="1.5" />
    </svg>
  );
}

export function IconFlask({ className, strokeWidth = 1.2 }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={base(className)}
      aria-hidden="true"
    >
      <path d="M12 4h8" />
      <path d="M13.5 4v8L7.6 23.2A3 3 0 0 0 10.3 27h11.4a3 3 0 0 0 2.7-3.8L18.5 12V4" />
      <path d="M10.2 20h11.6" />
      <circle cx="14.5" cy="23.4" r="0.9" />
      <circle cx="18.3" cy="22" r="0.6" />
    </svg>
  );
}

export function IconSun({ className, strokeWidth = 1.2 }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={base(className)}
      aria-hidden="true"
    >
      <circle cx="16" cy="16" r="5.4" />
      <path d="M16 3v3.4M16 25.6V29M3 16h3.4M25.6 16H29M6.8 6.8l2.4 2.4M22.8 22.8l2.4 2.4M25.2 6.8l-2.4 2.4M9.2 22.8l-2.4 2.4" />
    </svg>
  );
}

export function IconBag({ className, strokeWidth = 1.3 }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={base(className)}
      aria-hidden="true"
    >
      <path d="M5.5 8h13l1 12.5h-15L5.5 8Z" />
      <path d="M9 8V6.6a3 3 0 0 1 6 0V8" />
    </svg>
  );
}

export function IconMenu({ className, strokeWidth = 1.3 }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      className={base(className)}
      aria-hidden="true"
    >
      <path d="M3 7.5h18M3 16.5h18" />
    </svg>
  );
}

export function IconClose({ className, strokeWidth = 1.3 }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      className={base(className)}
      aria-hidden="true"
    >
      <path d="M5 5l14 14M19 5 5 19" />
    </svg>
  );
}

export function IconArrow({ className, strokeWidth = 1.3 }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={base(className)}
      aria-hidden="true"
    >
      <path d="M4 12h15" />
      <path d="M13.5 6.5 19 12l-5.5 5.5" />
    </svg>
  );
}

export function IconArrowDown({ className, strokeWidth = 1.2 }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={base(className)}
      aria-hidden="true"
    >
      <path d="M12 4v15" />
      <path d="M6.5 13.5 12 19l5.5-5.5" />
    </svg>
  );
}

export function IconChevron({ className, strokeWidth = 1.3 }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={base(className)}
      aria-hidden="true"
    >
      <path d="m6 9.5 6 6 6-6" />
    </svg>
  );
}

export function IconPlus({ className, strokeWidth = 1.3 }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      className={base(className)}
      aria-hidden="true"
    >
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function IconMinus({ className, strokeWidth = 1.3 }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      className={base(className)}
      aria-hidden="true"
    >
      <path d="M5 12h14" />
    </svg>
  );
}

export function IconCheck({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={base(className)}
      aria-hidden="true"
    >
      <path d="m4.5 12.5 5 5 10-11" />
    </svg>
  );
}

export function IconLeaf({ className, strokeWidth = 1.2 }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={base(className)}
      aria-hidden="true"
    >
      <path d="M20 4C10 3 4 8 4 15c0 3 2 5 5 5 7 0 11-6 11-16Z" />
      <path d="M9 19c1-6 5-9 9-11" />
    </svg>
  );
}
