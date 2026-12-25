"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import Image from "next/image";
import dynamic from "next/dynamic";
import { Project } from "@/lib/projects/types";
import { parseProjectDate } from "@/lib/projects/date";

const PDFViewer = dynamic(() => import("@/components/PDFViewer"), {
    ssr: false,
    loading: () => (
        <div className="text-sm text-gray-500">Loading PDF viewer...</div>
    ),
});

interface ProjectContentProps {
    project: Project;
    /** Extra content shown after the write-up */
    children?: ReactNode;
}

export default function ProjectContent({
    project,
    children,
}: ProjectContentProps) {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };

        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    // Format date
    const formattedDate = parseProjectDate(project.date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });

    return (
        <main
            className="min-h-screen font-sans relative bg-[#f4f3ee] py-6 overflow-x-hidden md:bg-linear-to-br md:from-[#F7F5F0] md:to-[#e8e6e0] md:py-12 md:overflow-x-visible"
        >
            {/* Business card - bottom right of page */}
            <Link
                href="/"
                className="fixed bg-linear-to-br from-[#FAF6F0] to-[#F7F5F0] opacity-70 active:opacity-100 transition-opacity duration-300 z-50 shadow-md flex items-center justify-center font-serif text-black bottom-4 right-4 md:bottom-8 md:right-8 text-base md:text-xl w-20 h-[46px] md:w-[120px] md:h-[68px]"
                aria-label="Back to home"
            >
                TC
            </Link>

            <article
                className="mx-auto w-full px-6 md:w-[50vw] md:min-w-[600px] md:max-w-[800px] md:px-0"
            >
                {/* Breadcrumb */}
                <nav className="mb-2">
                    <Link
                        href="/projects"
                        className={`text-black link-animated text-sm md:text-[1vw]`}
                    >
                        ← Back to Projects
                    </Link>
                </nav>

                {/* Title */}
                <header className="mb-4">
                    <h1
                        className={`text-black mb-2 leading-tight text-3xl md:text-[3.5vw]`}
                    >
                        {project.title}
                    </h1>

                    {/* Subject line: the same text that scrolls in the projects list */}
                    <p className="mb-3 leading-snug text-black/70 text-lg md:text-[1.3vw]">
                        {project.description}
                    </p>

                    {/* Metadata */}
                    <div
                        className={`flex flex-wrap items-center gap-3 text-black text-xs md:text-[0.9vw]`}
                    >
                        <time
                            dateTime={project.date}
                            className="tracking-wide font-mono opacity-60"
                        >
                            {formattedDate}
                        </time>
                        <span className="opacity-40">·</span>
                        <div className="tracking-wider uppercase italic opacity-60">
                            {project.tags.join(" · ")}
                        </div>
                    </div>
                </header>

                {/* Content */}
                <div className="prose prose-lg max-w-none">
                    <ReactMarkdown
                        rehypePlugins={[rehypeRaw]}
                        components={{
                            h1: ({ children }) => (
                                <h1
                                    className={`text-black mt-6 mb-6 leading-tight text-2xl md:text-[2.5vw]`}
                                >
                                    {children}
                                </h1>
                            ),
                            h2: ({ children }) => (
                                <h2
                                    className={`text-black mt-10 mb-4 leading-tight text-xl md:text-[2vw]`}
                                >
                                    {children}
                                </h2>
                            ),
                            h3: ({ children }) => (
                                <h3
                                    className={`text-black mt-8 mb-3 leading-tight text-lg md:text-[1.5vw]`}
                                >
                                    {children}
                                </h3>
                            ),
                            p: ({ children, node }) => {
                                // Check if this paragraph contains only an image that's a PDF
                                const hasOnlyPdfImage =
                                    node?.children?.length === 1 &&
                                    node.children[0].type === "element" &&
                                    node.children[0].tagName === "img" &&
                                    typeof node.children[0].properties?.src ===
                                        "string" &&
                                    node.children[0].properties.src
                                        .toLowerCase()
                                        .endsWith(".pdf");

                                if (hasOnlyPdfImage) {
                                    // Return a div instead of p for PDF embeds
                                    return (
                                        <div className="my-8">{children}</div>
                                    );
                                }

                                return (
                                    <p
                                        className={`mb-6 text-base text-black leading-relaxed md:text-body`}
                                    >
                                        {children}
                                    </p>
                                );
                            },
                            ul: ({ children }) => (
                                <ul
                                    className={`mb-6 ml-6 list-disc space-y-2 text-base text-black leading-relaxed md:text-body`}
                                >
                                    {children}
                                </ul>
                            ),
                            ol: ({ children }) => (
                                <ol
                                    className={`mb-6 ml-6 list-decimal space-y-2 text-base text-black leading-relaxed md:text-body`}
                                >
                                    {children}
                                </ol>
                            ),
                            li: ({ children }) => (
                                <li className="text-black leading-relaxed">
                                    {children}
                                </li>
                            ),
                            strong: ({ children }) => (
                                <strong className="font-semibold text-black">
                                    {children}
                                </strong>
                            ),
                            em: ({ children }) => (
                                <em className="italic text-black">
                                    {children}
                                </em>
                            ),
                            a: ({ href, children }) => (
                                <a
                                    href={href}
                                    className="text-black link-animated"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {children}
                                </a>
                            ),
                            code: ({ children }) => (
                                <code
                                    className={`bg-black/10 px-2 py-1 rounded font-mono text-black text-sm md:text-[0.95vw]`}
                                >
                                    {children}
                                </code>
                            ),
                            pre: ({ children }) => (
                                <pre
                                    className={`bg-black/10 p-4 rounded overflow-x-auto mb-6 font-mono text-sm md:text-[0.9vw]`}
                                >
                                    {children}
                                </pre>
                            ),
                            blockquote: ({ children }) => (
                                <blockquote
                                    className={`border-l-2 border-black/30 pl-6 my-8 italic text-base text-black md:text-body`}
                                >
                                    {children}
                                </blockquote>
                            ),
                            hr: () => (
                                <hr className="border-0 border-t border-black/20 my-12" />
                            ),
                            img: ({ src, alt }) => {
                                const imageSrc =
                                    typeof src === "string" ? src : "";

                                // Check if it's a PDF
                                if (imageSrc.toLowerCase().endsWith(".pdf")) {
                                    return (
                                        <div className="w-full">
                                            <PDFViewer
                                                file={imageSrc}
                                                width={isMobile ? 350 : 700}
                                                showControls={true}
                                            />
                                        </div>
                                    );
                                }

                                return (
                                    <span className="block my-6">
                                        <Image
                                            src={imageSrc}
                                            alt={alt || ""}
                                            width={800}
                                            height={600}
                                            className="w-full rounded"
                                            style={{ height: "auto" }}
                                        />
                                    </span>
                                );
                            },
                        }}
                    >
                        {project.content}
                    </ReactMarkdown>
                </div>
                {children}
            </article>
        </main>
    );
}
