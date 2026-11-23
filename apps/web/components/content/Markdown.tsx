import ReactMarkdown from "react-markdown";

const DROP_CAP =
  "[&>p:first-of-type]:first-letter:float-left " +
  "[&>p:first-of-type]:first-letter:text-[76px] " +
  "[&>p:first-of-type]:first-letter:pr-4 " +
  "[&>p:first-of-type]:first-letter:text-primary " +
  "[&>p:first-of-type]:first-letter:leading-[0.8] " +
  "[&>p:first-of-type]:first-letter:mt-1 " +
  "[&>p:first-of-type]:first-letter:font-editorial";

/**
 * Minimal markdown renderer for editorial article bodies. `dropCap` applies
 * the 76px floated first letter to the first paragraph (article intro).
 */
export function Markdown({
  children,
  dropCap = false,
  className = "",
}: {
  children: string;
  dropCap?: boolean;
  className?: string;
}) {
  return (
    <div className={`${dropCap ? DROP_CAP : ""} ${className}`.trim()}>
      <ReactMarkdown>{children}</ReactMarkdown>
    </div>
  );
}
