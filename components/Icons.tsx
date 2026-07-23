import type { Service } from "@/lib/site";

type IconProps = { className?: string };

const base = "h-6 w-6";

function Wrap({
  className,
  children,
}: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className ?? base}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function AdministrationIcon(p: IconProps) {
  return (
    <Wrap {...p}>
      <path d="M4 20V6a2 2 0 0 1 2-2h9l5 5v11" />
      <path d="M14 4v5h5" />
      <path d="M8 13h8M8 17h5" />
    </Wrap>
  );
}

export function RecordkeepingIcon(p: IconProps) {
  return (
    <Wrap {...p}>
      <ellipse cx="12" cy="6" rx="7" ry="3" />
      <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
      <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
    </Wrap>
  );
}

export function DesignIcon(p: IconProps) {
  return (
    <Wrap {...p}>
      <path d="M4 20h16" />
      <path d="M6 20V10l6-5 6 5v10" />
      <path d="M10 20v-5h4v5" />
    </Wrap>
  );
}

export function ComplianceIcon(p: IconProps) {
  return (
    <Wrap {...p}>
      <path d="M12 3l7 3v5c0 4.4-3 7.7-7 9-4-1.3-7-4.6-7-9V6l7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </Wrap>
  );
}

export function PayrollIcon(p: IconProps) {
  return (
    <Wrap {...p}>
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M6 9v.01M18 15v.01" />
    </Wrap>
  );
}

export function FiduciaryIcon(p: IconProps) {
  return (
    <Wrap {...p}>
      <path d="M12 3v4" />
      <path d="M5 7h14" />
      <path d="M7 7l-3 6a3 3 0 0 0 6 0L7 7Z" />
      <path d="M17 7l-3 6a3 3 0 0 0 6 0l-3-6Z" />
      <path d="M9 21h6M12 7v14" />
    </Wrap>
  );
}

const map: Record<Service["icon"], (p: IconProps) => React.JSX.Element> = {
  administration: AdministrationIcon,
  recordkeeping: RecordkeepingIcon,
  design: DesignIcon,
  compliance: ComplianceIcon,
  payroll: PayrollIcon,
  fiduciary: FiduciaryIcon,
};

export function ServiceIcon({
  name,
  className,
}: {
  name: Service["icon"];
  className?: string;
}) {
  const Cmp = map[name];
  return <Cmp className={className} />;
}

export function ArrowRight({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function CheckIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m5 13 4 4L19 7" />
    </svg>
  );
}
