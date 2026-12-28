import { cookies } from "next/headers";
import { SITE_UNLOCK_COOKIE } from "./site-unlock-constants";

/**
 * The same check the root layout makes. The layout hides a locked page, but a
 * server page's words would still travel in the page data, so pages ask too.
 */
export async function isUnlocked() {
  if (process.env.NODE_ENV === "development") return true;
  return (await cookies()).get(SITE_UNLOCK_COOKIE)?.value === "1";
}
