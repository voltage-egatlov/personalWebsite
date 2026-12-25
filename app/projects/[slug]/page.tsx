import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlug, getProjectSlugs } from "@/lib/projects/loader";
import InventoryStats from "@/components/projects/InventoryStats";
import ProjectContent from "@/components/projects/ProjectContent";

interface ProjectPageProps {
    params: Promise<{ slug: string }>;
}

// Pre-render every project at build time; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
    return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
    params,
}: ProjectPageProps): Promise<Metadata> {
    const { slug } = await params;
    const project = getProjectBySlug(slug);
    if (!project) return {};
    return {
        title: `${project.title} · tej chhabra`,
        description: project.description,
    };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
    const { slug } = await params;
    const project = getProjectBySlug(slug);

    if (!project) {
        notFound();
    }

    return (
        <ProjectContent project={project}>
            {slug === "7ejs-inventory" && <InventoryStats />}
        </ProjectContent>
    );
}
