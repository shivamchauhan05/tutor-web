"use client";

export default function NavigationDisclosure({ children, className, name = "" }) {
  return (
    <details
      className={className}
      name={name || undefined}
      onClick={(event) => {
        if (event.target.closest("a")) event.currentTarget.open = false;
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          event.currentTarget.open = false;
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.stopPropagation();
          event.currentTarget.open = false;
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}
    >
      {children}
    </details>
  );
}
