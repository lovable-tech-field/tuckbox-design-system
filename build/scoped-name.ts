// Stable, readable CSS Module class names: tb-<Component>-<class>-<hash>, e.g. tb-Button-primary-x1Yz.
import { basename } from "node:path";
import { createHash } from "node:crypto";

export function scopedName(name: string, filename: string): string {
  const file = basename(filename).replace(/\.module\.css(\?.*)?$/, "");
  const rel = filename.split("/src/").pop() ?? filename;
  const hash = createHash("md5").update(`${rel}:${name}`).digest("base64url").slice(0, 4);
  return `tb-${file}-${name}-${hash}`;
}
