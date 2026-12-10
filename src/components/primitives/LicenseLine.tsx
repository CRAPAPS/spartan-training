import { MonoLabel } from './MonoLabel';

/** Spartan's Georgia licence numbers. Must appear on every public-facing page. */
export function LicenseLine({ style }: { style?: React.CSSProperties }) {
  return (
    <MonoLabel size="xs" style={{ lineHeight: 1.6, ...style }}>
      Georgia PDSC001719 · CFTR001295
    </MonoLabel>
  );
}
