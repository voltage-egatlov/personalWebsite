import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { Project, ProjectListItem } from "./types";
import { parseProjectDate } from "./date";

const PROJECTS_DIR = path.join(process.cwd(), "data/projects");

/**
 * Get all project slugs from the projects directory
 */
export function getProjectSlugs(): string[] {
    if (!fs.existsSync(PROJECTS_DIR)) {
        return [];
    }

    const files = fs.readdirSync(PROJECTS_DIR);
    return files
        .filter((file) => file.endsWith(".md"))
        .map((file) => file.replace(/\.md$/, ""));
}

/**
 * Get all projects with metadata for the list view
 */
export function getAllProjects(): ProjectListItem[] {
    const slugs = getProjectSlugs();
    const projects = slugs
        .map((slug) => {
            const fullPath = path.join(PROJECTS_DIR, `${slug}.md`);
            const fileContents = fs.readFileSync(fullPath, "utf8");
            const { data } = matter(fileContents);

            // Use the filename as the slug: that's what getProjectBySlug
            // looks up, so a mismatched frontmatter slug can't produce a
            // link that 404s.
            return {
                title: data.title,
                slug,
                date: data.date,
                tags: data.tags || [],
                description: data.description,
            } as ProjectListItem;
        })
        .sort(
            (a, b) =>
                parseProjectDate(b.date).getTime() -
                parseProjectDate(a.date).getTime(),
        );

    return projects;
}

/**
 * Get a single project by slug with full content
 */
export function getProjectBySlug(slug: string): Project | null {
    // Only accept slugs that match a real file, so a crafted URL like
    // /projects/..%2F..%2Fsomething can't read outside data/projects.
    if (!getProjectSlugs().includes(slug)) {
        return null;
    }

    try {
        const fullPath = path.join(PROJECTS_DIR, `${slug}.md`);
        const fileContents = fs.readFileSync(fullPath, "utf8");
        const { data, content } = matter(fileContents);

        return {
            title: data.title,
            slug,
            date: data.date,
            tags: data.tags || [],
            description: data.description,
            content,
        } as Project;
    } catch (error) {
        console.error(`Failed to load project "${slug}":`, error);
        return null;
    }
}

/**
 * Get all unique tags from all projects
 */
export function getAllTags(): string[] {
    const projects = getAllProjects();
    const tagSet = new Set<string>();

    projects.forEach((project) => {
        project.tags.forEach((tag) => tagSet.add(tag));
    });

    return Array.from(tagSet).sort();
}
