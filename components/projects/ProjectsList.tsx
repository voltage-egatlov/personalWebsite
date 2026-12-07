"use client";

import { useState } from "react";
import ProjectFilter from "@/components/projects/ProjectFilter";
import ProjectFilterMobile from "@/components/projects/ProjectFilterMobile";
import ProjectListItem from "@/components/projects/ProjectListItem";
import ProjectListItemMobile from "@/components/projects/ProjectListItemMobile";
import { ProjectListItem as ProjectListItemType } from "@/lib/projects/types";

interface ProjectsListProps {
    projects: ProjectListItemType[];
    tags: string[];
}

/**
 * Mobile and desktop variants are both rendered and switched with CSS
 * (md: breakpoint), so the server HTML is already right for the screen
 * size — no flash of the desktop layout on phones while JS loads.
 */
export default function ProjectsList({ projects, tags }: ProjectsListProps) {
    const [activeTag, setActiveTag] = useState<string | null>(null);

    const filteredProjects = activeTag
        ? projects.filter((project) => project.tags.includes(activeTag))
        : projects;

    return (
        <>
            {/* Filter */}
            <div className="mb-4">
                <div className="md:hidden">
                    <ProjectFilterMobile
                        tags={tags}
                        activeTag={activeTag}
                        onFilterChange={setActiveTag}
                    />
                </div>
                <div className="hidden md:block">
                    <ProjectFilter
                        tags={tags}
                        activeTag={activeTag}
                        onFilterChange={setActiveTag}
                    />
                </div>
            </div>

            {/* Projects List - Only this section changes */}
            {filteredProjects.length > 0 ? (
                <>
                    {/* Mobile: items are direct siblings so first:/last: work */}
                    <div className="md:hidden relative max-h-[75vh] overflow-y-auto scrollbar-visible">
                        {filteredProjects.map((project) => (
                            <ProjectListItemMobile
                                key={project.slug}
                                project={project}
                            />
                        ))}
                    </div>
                    <div className="hidden md:block min-h-[400px]">
                        {filteredProjects.map((project) => (
                            <ProjectListItem
                                key={project.slug}
                                project={project}
                            />
                        ))}
                    </div>
                </>
            ) : (
                <div className="text-center py-20">
                    <p className="text-base md:text-[1.5vw] text-black">
                        No projects found in this category.
                    </p>
                </div>
            )}
        </>
    );
}
