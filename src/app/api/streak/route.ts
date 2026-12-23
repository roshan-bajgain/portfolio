import { socials } from "@/data/site";
import { countStreak, parseCalendar } from "@/lib/streak";

export const dynamic = "force-dynamic";

const github = socials.find((social) => social.id === "github")!;

/** Reads the streak from GitHub. Browsers can't do this themselves, because GitHub blocks requests from other sites. */
export async function GET() {
  try {
    const response = await fetch(`https://github.com/users/${github.handle}/contributions`, {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`GitHub answered ${response.status}`);

    const days = parseCalendar(await response.text());
    if (days.length < 7) throw new Error("GitHub's calendar was empty or has changed its format");

    // The host keeps the answer for an hour, so GitHub is not asked on every visit.
    return Response.json(countStreak(days), {
      headers: { "Cache-Control": "public, max-age=300, s-maxage=3600" },
    });
  } catch (error) {
    console.error("Could not read the GitHub streak:", error);
    return Response.json({ error: "Streak unavailable" }, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
}
