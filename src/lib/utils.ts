export function cn(...classes: Array<string | false | null | undefined>) { return classes.filter(Boolean).join(" "); }
export function timeAgo(date: string | Date) {
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  const units: Array<[Intl.RelativeTimeFormatUnit, number]> = [["year",31536000],["month",2592000],["week",604800],["day",86400],["hour",3600],["minute",60]];
  for (const [unit, divisor] of units) if (seconds >= divisor) return new Intl.RelativeTimeFormat("en", { numeric: "auto" }).format(-Math.floor(seconds / divisor), unit);
  return "just now";
}
export function initials(name: string) { return name.split(" ").map(p => p[0]).join("").slice(0,2).toUpperCase(); }
export function usernameFrom(value: string) { return value.toLowerCase().replace(/[^a-z0-9_]/g, "_").replace(/_+/g,"_").replace(/^_|_$/g,"").slice(0,24) || "member"; }
