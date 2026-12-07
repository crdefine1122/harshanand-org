import { NextResponse } from "next/server";

const X_SCREEN_NAME = "harshaguttedar7";

export interface XTimelineTweet {
  id: string;
  text: string;
  createdAt: string;
  url: string;
  likes?: number;
  retweets?: number;
}

export interface XProfilePayload {
  profile: {
    name: string;
    screenName: string;
    description: string;
    location: string;
    avatarUrl: string;
    bannerUrl: string;
    followers: number;
    following: number;
    tweets: number;
    verified: boolean;
    url: string;
  } | null;
  tweets: XTimelineTweet[];
  rateLimited: boolean;
}

async function fetchLiveProfile(): Promise<XProfilePayload["profile"]> {
  try {
    const res = await fetch(`https://api.fxtwitter.com/${X_SCREEN_NAME}`, {
      next: { revalidate: 1800 },
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return null;
    const data = await res.json();
    const u = data?.user;
    if (!u?.screen_name) return null;

    const rawAvatar = typeof u.avatar_url === "string" ? u.avatar_url : "";
    const avatarUrl = rawAvatar.replace("_normal.", "_400x400.");

    return {
      name: String(u.name ?? "Harshanand Guttedar"),
      screenName: String(u.screen_name),
      description: String(u.description ?? ""),
      location: String(u.location ?? ""),
      avatarUrl,
      bannerUrl: typeof u.banner_url === "string" ? u.banner_url : "",
      followers: Number(u.followers ?? 0),
      following: Number(u.following ?? 0),
      tweets: Number(u.tweets ?? 0),
      verified: Boolean(u.verification?.verified),
      url: String(u.url ?? `https://x.com/${X_SCREEN_NAME}`),
    };
  } catch {
    return null;
  }
}

async function fetchSyndicationTweets(): Promise<{
  tweets: XTimelineTweet[];
  rateLimited: boolean;
}> {
  try {
    const res = await fetch(
      `https://syndication.twitter.com/srv/timeline-profile/screen-name/${X_SCREEN_NAME}?showReplies=false`,
      {
        next: { revalidate: 900 },
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
          Referer: "https://platform.twitter.com/",
        },
      }
    );

    if (res.status === 429 || !res.ok) {
      return { tweets: [], rateLimited: res.status === 429 };
    }

    const html = await res.text();
    const match = html.match(
      /<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/
    );
    if (!match?.[1]) {
      return { tweets: [], rateLimited: false };
    }

    const parsed = JSON.parse(match[1]);
    const entries: unknown[] =
      parsed?.props?.pageProps?.timeline?.entries ?? [];

    const tweets: XTimelineTweet[] = [];
    for (const entry of entries) {
      const tweet = (entry as { content?: { tweet?: Record<string, unknown> } })
        ?.content?.tweet;
      if (!tweet?.id_str || !tweet?.full_text) continue;
      tweets.push({
        id: String(tweet.id_str),
        text: String(tweet.full_text),
        createdAt: String(tweet.created_at ?? ""),
        url: `https://x.com/${X_SCREEN_NAME}/status/${tweet.id_str}`,
        likes: Number(tweet.favorite_count ?? 0),
        retweets: Number(tweet.retweet_count ?? 0),
      });
      if (tweets.length >= 8) break;
    }

    return { tweets, rateLimited: false };
  } catch {
    return { tweets: [], rateLimited: false };
  }
}

export async function GET() {
  const [profile, timeline] = await Promise.all([
    fetchLiveProfile(),
    fetchSyndicationTweets(),
  ]);

  const payload: XProfilePayload = {
    profile,
    tweets: timeline.tweets,
    rateLimited: timeline.rateLimited,
  };

  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": "public, s-maxage=900, stale-while-revalidate=1800",
    },
  });
}
