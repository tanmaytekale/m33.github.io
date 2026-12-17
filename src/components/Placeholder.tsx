import type { ReactNode } from "react";

const isPlaceholder = (href: string): boolean => href.startsWith("[add");

interface Props {
  readonly href: string;
  readonly children: ReactNode;
  readonly className?: string;
}

/** a link that renders as visible `[add link]` text until a real url is supplied. */
export function SafeLink({ href, children, className }: Props) {
  if (isPlaceholder(href)) {
    return (
      <span className={className} title="link not supplied yet">
        {children} <span className="todo">{href}</span>
      </span>
    );
  }
  return (
    <a className={className} href={href} rel="noreferrer noopener" target="_blank">
      {children}
    </a>
  );
}
