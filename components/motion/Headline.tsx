import type { ElementType } from "react";

/**
 * A display headline whose real, measured lines rise through masks.
 * Accepts the site's own copy strings, which may hold <br/> and <em>.
 */
export default function Headline({
  html,
  as: Tag = "h2",
  className = "",
}: {
  html: string;
  as?: ElementType;
  className?: string;
}) {
  return <Tag className={`display ${className}`} data-headline="" dangerouslySetInnerHTML={{ __html: html }} />;
}
