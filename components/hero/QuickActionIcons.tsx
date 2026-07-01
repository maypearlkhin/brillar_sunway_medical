import SvgIcon, { type SvgIconProps } from "@mui/material/SvgIcon";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/** Doctor with stethoscope. Uses currentColor — teal default, white on hover. */
export function DoctorIcon(props: SvgIconProps) {
  return (
    <SvgIcon {...props} viewBox="0 0 56 56">
      <path d="M22 14.5c1.5-1 3.5-1.5 6-1.5s4.5.5 6 1.5" {...stroke} />
      <circle cx="28" cy="18" r="7" {...stroke} />
      <path d="M16 46c0-6.6 5.4-12 12-12s12 5.4 12 12" {...stroke} />
      <path d="M19 27c-2 0-3.5 1.5-3.5 3.5v4" {...stroke} />
      <circle cx="15.5" cy="36.5" r="2.5" {...stroke} />
      <path d="M37 27c2 0 3.5 1.5 3.5 3.5v4" {...stroke} />
      <circle cx="40.5" cy="36.5" r="2.5" {...stroke} />
      <path d="M19 27h18" {...stroke} />
      <path d="M28 24v-3" {...stroke} />
    </SvgIcon>
  );
}

/** Calendar with clock badge. Uses currentColor — teal default, white on hover. */
export function AppointmentIcon(props: SvgIconProps) {
  return (
    <SvgIcon {...props} viewBox="0 0 56 56">
      <rect x="11" y="15" width="26" height="24" rx="2" {...stroke} />
      <path d="M11 22h26" {...stroke} />
      <path d="M19 11v6M33 11v6" {...stroke} />
      <path d="M17 27h7M17 32h11" {...stroke} />
      <circle cx="39" cy="37" r="9" {...stroke} />
      <path d="M39 33v5l3.5 2" {...stroke} />
    </SvgIcon>
  );
}

/** Medical clipboard with cross. Uses currentColor — teal default, white on hover. */
export function HealthPackagesIcon(props: SvgIconProps) {
  return (
    <SvgIcon {...props} viewBox="0 0 56 56">
      <path
        d="M17 13h22a2 2 0 0 1 2 2v31a2 2 0 0 1-2 2H17a2 2 0 0 1-2-2V15a2 2 0 0 1 2-2z"
        {...stroke}
      />
      <path d="M15 23h26" {...stroke} />
      <path d="M21 11h14a2 2 0 0 1 2 2v2H19v-2a2 2 0 0 1 2-2z" {...stroke} />
      <path d="M28 27v8M24 31h8" {...stroke} />
      <path d="M20 37h16M20 41h12" {...stroke} />
    </SvgIcon>
  );
}

export const quickActionIconMap = {
  doctor: DoctorIcon,
  appointment: AppointmentIcon,
  packages: HealthPackagesIcon,
} as const;
