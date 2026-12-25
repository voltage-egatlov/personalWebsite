import objects from "@/data/inventory/objects.json";
import snapshot from "@/data/inventory/snapshot.json";

/** How often the page asks Buffer for new numbers. Buffer itself updates daily. */
const REFRESH_SECONDS = 6 * 60 * 60;

export type Service = "instagram" | "tiktok";

interface Metrics {
    views: number;
    reactions: number;
    comments: number;
    /** Minutes */
    totalTimeWatched: number;
    /** Seconds */
    averageTimeWatched: number;
}

interface Post {
    service: string;
    text: string;
    sentAt: string;
    link: string | null;
    updatedAt: string | null;
    metrics: Metrics;
}

/** One object from the room, with its post on each platform. */
export interface InventoryObject {
    /** Day it was posted, New York time (YYYY-MM-DD) */
    date: string;
    name: string;
    image?: string;
    posts: Partial<Record<Service, Post>>;
}

export interface InventoryStats {
    /** Newest first */
    objects: InventoryObject[];
    totals: { objects: number; views: number; likes: number; minutesWatched: number };
    updatedAt: string | null;
}

const SENT_POSTS = `query SentPosts($org: OrganizationId!, $after: String) {
  posts(first: 50, after: $after, input: { organizationId: $org, filter: { status: [sent] } }) {
    pageInfo { endCursor hasNextPage }
    edges { node { text sentAt channelService externalLink metricsUpdatedAt metrics { type value } } }
  }
}`;

interface PostsPage {
    posts: {
        pageInfo: { endCursor: string | null; hasNextPage: boolean };
        edges:
            | {
                  node: {
                      text: string;
                      sentAt: string | null;
                      channelService: string;
                      externalLink: string | null;
                      metricsUpdatedAt: string | null;
                      metrics: { type: string; value: number }[] | null;
                  };
              }[]
            | null;
    };
}

async function buffer<T>(key: string, query: string, variables = {}): Promise<T> {
    const res = await fetch("https://api.buffer.com", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${key}`,
        },
        body: JSON.stringify({ query, variables }),
        next: { revalidate: REFRESH_SECONDS },
        signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Buffer answered ${res.status}`);
    const { data, errors } = await res.json();
    if (errors?.length || !data) {
        throw new Error(`Buffer: ${errors?.[0]?.message ?? "empty answer"}`);
    }
    return data;
}

async function fetchPosts(key: string): Promise<Post[]> {
    const { account } = await buffer<{
        account: { organizations: { id: string }[] };
    }>(key, "query { account { organizations { id } } }");

    const posts: Post[] = [];
    for (const { id: org } of account.organizations) {
        let after: string | null = null;
        do {
            const page: PostsPage = await buffer<PostsPage>(key, SENT_POSTS, {
                org,
                after,
            });
            for (const { node } of page.posts.edges ?? []) {
                if (!node.sentAt) continue;
                const value = (type: string) =>
                    node.metrics?.find((m) => m.type === type)?.value ?? 0;
                posts.push({
                    service: node.channelService,
                    text: node.text,
                    sentAt: node.sentAt,
                    link: node.externalLink?.split("?")[0] ?? null,
                    updatedAt: node.metricsUpdatedAt,
                    metrics: {
                        views: value("views"),
                        reactions: value("reactions"),
                        comments: value("comments"),
                        totalTimeWatched: value("totalTimeWatched"),
                        averageTimeWatched: value("averageTimeWatched"),
                    },
                });
            }
            after = page.posts.pageInfo.hasNextPage
                ? page.posts.pageInfo.endCursor
                : null;
        } while (after);
    }
    if (posts.length === 0) throw new Error("Buffer returned no sent posts");
    return posts;
}

const newYorkDay = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
});

/** An object goes out on both platforms the same day, so the day ties its posts together. */
function summarize(posts: Post[]): InventoryStats {
    const known: Record<string, { name: string; image?: string }> = objects;
    const byDay = new Map<string, InventoryObject>();
    const totals = { objects: 0, views: 0, likes: 0, minutesWatched: 0 };
    let updatedAt: string | null = null;

    for (const post of posts) {
        if (post.service !== "instagram" && post.service !== "tiktok") continue;
        const date = newYorkDay.format(new Date(post.sentAt));
        const object = byDay.get(date) ?? {
            date,
            // Not named in objects.json yet: use the caption without its hashtags.
            name: known[date]?.name ?? post.text.split("#")[0].trim(),
            image: known[date]?.image,
            posts: {},
        };
        object.posts[post.service] = post;
        byDay.set(date, object);

        totals.views += post.metrics.views;
        totals.likes += post.metrics.reactions;
        totals.minutesWatched += post.metrics.totalTimeWatched;
        if (post.updatedAt && (!updatedAt || post.updatedAt > updatedAt)) {
            updatedAt = post.updatedAt;
        }
    }
    totals.objects = byDay.size;

    return {
        objects: [...byDay.values()].sort((a, b) => b.date.localeCompare(a.date)),
        totals,
        updatedAt,
    };
}

/**
 * Live numbers when BUFFER_API_KEY is set, otherwise the saved snapshot.
 * If a refresh fails on the live site this throws, and Next.js keeps serving
 * the last good page. A build must not fail over it, so it uses the snapshot.
 */
export async function getInventoryStats(): Promise<InventoryStats> {
    const key = process.env.BUFFER_API_KEY;
    if (!key) return summarize(snapshot);
    try {
        return summarize(await fetchPosts(key));
    } catch (error) {
        console.error("Inventory stats:", error);
        const refreshing =
            process.env.NODE_ENV === "production" &&
            process.env.NEXT_PHASE !== "phase-production-build";
        if (refreshing) throw error;
        return summarize(snapshot);
    }
}
