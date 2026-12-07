/** Join class names, skipping falsy values. Tuckbox has no Tailwind, so there is nothing to merge. */
export function cx(...parts: Array<string | false | null | undefined | 0>): string {
  return parts.filter(Boolean).join(" ");
}
