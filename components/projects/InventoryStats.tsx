import Image from "next/image";
import {
    getInventoryStats,
    type InventoryObject,
    type Service,
} from "@/lib/inventory/stats";

const PLATFORMS: { id: Service; name: string; color: string }[] = [
    { id: "instagram", name: "Instagram", color: "#b0482a" },
    { id: "tiktok", name: "TikTok", color: "#1f6fa8" },
];

/** The charts show the latest objects; the table below them has every one. */
const CHART_LIMIT = 8;

const count = (n: number) => Math.round(n).toLocaleString("en-US");
const seconds = (n: number) => `${n.toFixed(1)}s`;

function day(iso: string, timeZone: string, year?: "numeric") {
    return new Date(iso).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year,
        timeZone,
    });
}

const HEADING = "text-black leading-tight text-xl md:text-[2vw]";
const SMALL = "text-xs md:text-[0.9vw] text-black/70";

function BarChart({
    title,
    note,
    objects,
    value,
    format,
}: {
    title: string;
    note: string;
    objects: InventoryObject[];
    value: (object: InventoryObject, service: Service) => number | undefined;
    format: (n: number) => string;
}) {
    const max = Math.max(
        1,
        ...objects.flatMap((o) => PLATFORMS.map((p) => value(o, p.id) ?? 0)),
    );

    return (
        <figure className="mt-10">
            <figcaption className="mb-4">
                <h3 className="text-black leading-tight text-lg md:text-[1.5vw]">
                    {title}
                </h3>
                <p className={`${SMALL} mt-1`}>{note}</p>
                <div className={`${SMALL} mt-2 flex gap-4`}>
                    {PLATFORMS.map((p) => (
                        <span key={p.id} className="flex items-center gap-1.5">
                            <span
                                aria-hidden
                                className="w-2.5 h-2.5 rounded-xs"
                                style={{ background: p.color }}
                            />
                            {p.name}
                        </span>
                    ))}
                </div>
            </figcaption>
            <div className="space-y-3">
                {objects.map((object) => (
                    <div
                        key={object.date}
                        className="grid grid-cols-[6.5rem_1fr] md:grid-cols-[11rem_1fr] gap-3 items-center"
                    >
                        <div className="text-sm md:text-meta text-black leading-tight line-clamp-2">
                            {object.name}
                        </div>
                        <div className="border-l border-black/25 space-y-0.5">
                            {PLATFORMS.map((p) => {
                                const n = value(object, p.id);
                                if (n === undefined) return null;
                                return (
                                    <div
                                        key={p.id}
                                        title={`${object.name}, ${p.name}: ${format(n)}`}
                                        className="group/bar flex items-center gap-2 pr-14"
                                    >
                                        <span
                                            aria-hidden
                                            className="h-4 shrink-0 rounded-r transition-opacity group-hover/bar:opacity-75"
                                            style={{
                                                width: `${(n / max) * 100}%`,
                                                background: p.color,
                                            }}
                                        />
                                        <span className="sr-only">{p.name}</span>
                                        <span className="-mr-14 text-xs font-mono text-black/70">
                                            {format(n)}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </figure>
    );
}

export default async function InventoryStats() {
    const { objects, totals, updatedAt } = await getInventoryStats();
    const charted = objects.slice(0, CHART_LIMIT);
    const pictured = objects.filter((o) => o.image).slice(0, CHART_LIMIT);

    const tiles = [
        { label: "Objects posted", value: count(totals.objects) },
        { label: "Views", value: count(totals.views) },
        { label: "Likes", value: count(totals.likes) },
        {
            label: "Hours watched",
            value: (totals.minutesWatched / 60).toFixed(1),
        },
    ];

    return (
        <section aria-label="7ejsinventory in numbers" className="pb-20">
            <ul className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
                {pictured.map((object) => {
                    const link =
                        object.posts.instagram?.link ?? object.posts.tiktok?.link;
                    const card = (
                        <>
                            <Image
                                src={object.image!}
                                alt=""
                                width={720}
                                height={900}
                                sizes="(min-width: 768px) 200px, 45vw"
                                className="w-full aspect-4/5 object-cover rounded"
                            />
                            <span className="block mt-1.5 text-sm md:text-meta text-black leading-tight">
                                {object.name}
                            </span>
                        </>
                    );
                    return (
                        <li key={object.date}>
                            {link ? (
                                <a
                                    href={link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block transition-opacity hover:opacity-80"
                                >
                                    {card}
                                </a>
                            ) : (
                                card
                            )}
                        </li>
                    );
                })}
            </ul>

            <h2 className={HEADING}>The numbers so far</h2>
            {updatedAt && (
                <p className={`${SMALL} mt-1`}>
                    From Buffer, as of{" "}
                    {day(updatedAt, "America/New_York", "numeric")}
                </p>
            )}

            <dl className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-x-3 gap-y-4 border-y border-black/20 py-4">
                {tiles.map((tile) => (
                    <div key={tile.label} className="flex flex-col-reverse">
                        <dt className={SMALL}>{tile.label}</dt>
                        <dd className="text-2xl md:text-[2vw] leading-tight font-medium text-black">
                            {tile.value}
                        </dd>
                    </div>
                ))}
            </dl>

            <BarChart
                title="Views per object"
                note="The same video, posted to both on the same day"
                objects={charted}
                value={(o, s) => o.posts[s]?.metrics.views}
                format={count}
            />
            <BarChart
                title="Average time watched"
                note="Average seconds per view before scrolling on"
                objects={charted}
                value={(o, s) => o.posts[s]?.metrics.averageTimeWatched}
                format={seconds}
            />

            <details className="mt-10">
                <summary className="cursor-pointer text-sm md:text-meta text-black">
                    Every post as a table
                </summary>
                <div className="overflow-x-auto mt-3">
                    <table className="w-full text-xs text-black tabular-nums">
                        <thead>
                            <tr className="border-b border-black/20 text-left text-black/70">
                                {["Object", "Posted", "Platform"].map((h) => (
                                    <th key={h} className="py-1.5 pr-3 font-normal">
                                        {h}
                                    </th>
                                ))}
                                {["Views", "Likes", "Comments", "Avg. watched"].map(
                                    (h) => (
                                        <th
                                            key={h}
                                            className="py-1.5 pl-3 font-normal text-right"
                                        >
                                            {h}
                                        </th>
                                    ),
                                )}
                            </tr>
                        </thead>
                        <tbody>
                            {objects.flatMap((object) =>
                                PLATFORMS.map((p) => {
                                    const post = object.posts[p.id];
                                    if (!post) return null;
                                    return (
                                        <tr
                                            key={object.date + p.id}
                                            className="border-b border-black/10"
                                        >
                                            <td className="py-1.5 pr-3">
                                                {object.name}
                                            </td>
                                            <td className="py-1.5 pr-3 whitespace-nowrap">
                                                {day(object.date, "UTC")}
                                            </td>
                                            <td className="py-1.5 pr-3">
                                                {post.link ? (
                                                    <a
                                                        href={post.link}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="link-animated"
                                                    >
                                                        {p.name}
                                                    </a>
                                                ) : (
                                                    p.name
                                                )}
                                            </td>
                                            {[
                                                count(post.metrics.views),
                                                count(post.metrics.reactions),
                                                count(post.metrics.comments),
                                                seconds(post.metrics.averageTimeWatched),
                                            ].map((cell, i) => (
                                                <td
                                                    key={i}
                                                    className="py-1.5 pl-3 text-right"
                                                >
                                                    {cell}
                                                </td>
                                            ))}
                                        </tr>
                                    );
                                }),
                            )}
                        </tbody>
                    </table>
                </div>
            </details>
        </section>
    );
}
