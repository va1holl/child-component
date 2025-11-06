import type { ReactNode, ComponentType } from "react";

type Props = { title: string; RightAddon?: ComponentType; children: ReactNode };

export default function Section({ title, RightAddon, children }: Props) {
  return (
    <section className="section">
      <div className="section-head">
        <h2 className="section-title">{title}</h2>
        {RightAddon ? <RightAddon /> : null}
      </div>
      {children}
    </section>
  );
}
