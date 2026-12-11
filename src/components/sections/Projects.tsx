"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section-header";
import { portfolioData, Project, ProjectCategory } from "@/data/portfolio";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Eye, Github, Layers, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

function ProjectThumbnail({ project }: { project: Project }) {
  const [imgError, setImgError] = useState(false);
  const [showLivePreview, setShowLivePreview] = useState(false);
  const canPreview = project.category === "Web App" && Boolean(project.links.demo);

  return (
    <div className="relative w-full h-72 bg-muted/30 overflow-hidden border-b border-border/50 group-hover:border-primary/20 transition-colors">
      {showLivePreview && project.links.demo ? (
        <iframe
          src={project.links.demo}
          className="w-full h-full object-cover"
          title={`${project.title} live preview`}
          loading="lazy"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
        />
      ) : project.image && !imgError ? (
        <Image
          src={project.image}
          alt={`${project.title} — ${project.category} built by ${portfolioData.identity.name}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
          onError={() => setImgError(true)}
        />
      ) : (
        <>
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute inset-0 flex items-center justify-center opacity-40 group-hover:opacity-100 transition-opacity duration-500">
            <Layers className="w-16 h-16 text-primary/50" />
          </div>
        </>
      )}

      {!showLivePreview && (
        <div className="absolute inset-0 bg-gradient-to-t from-background/65 via-transparent to-black/30 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none" />
      )}

      {/* Category Badge overlay */}
      <div className="absolute top-4 left-4 pointer-events-none">
        <Badge
          variant="secondary"
          className="backdrop-blur-md bg-background/70">
          {project.category}
        </Badge>
      </div>

      {/* On-demand Live Preview toggle */}
      {canPreview && (
        <button
          type="button"
          onClick={() => setShowLivePreview((prev) => !prev)}
          aria-label={
            showLivePreview
              ? `Close live preview for ${project.title}`
              : `Open live preview for ${project.title}`
          }
          className="absolute top-4 right-4 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono bg-background/80 hover:bg-primary hover:text-black text-foreground border border-border/80 hover:border-primary backdrop-blur-md transition-colors">
          {showLivePreview ? (
            <>
              <X className="w-3.5 h-3.5" />
              Close
            </>
          ) : (
            <>
              <Eye className="w-3.5 h-3.5" />
              Live Preview
            </>
          )}
        </button>
      )}
    </div>
  );
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>(
    "All"
  );

  const categories: ("All" | ProjectCategory)[] = [
    "All",
    "Web App",
    "Mobile App",
    "Software",
    "SaaS",
    "Startup"
  ];

  const visibleProjects = portfolioData.projects.filter(
    (project) => project.featured !== false
  );

  const filteredProjects =
    activeCategory === "All"
      ? visibleProjects
      : visibleProjects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 relative">
      {/* Background Grid Pattern specifically for this section */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20 z-0 [mask-image:linear-gradient(to_bottom,transparent,black,transparent)]" />

      <div className="container px-4 md:px-6 z-10 relative">
        <SectionHeader title="Selected Works" subtitle="Pixels with purpose." />

        {/* Filter Tabs */}
        <div
          className="flex flex-wrap justify-center gap-2 mb-12"
          role="tablist"
          aria-label="Filter projects by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${
                activeCategory === category
                  ? "bg-primary/10 border-primary text-primary shadow-[0_0_10px_rgba(0,240,255,0.3)]"
                  : "bg-background/50 border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
              }`}>
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={project.id}>
                <Card className="h-full flex flex-col group hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 bg-card/40 backdrop-blur-sm">
                  <ProjectThumbnail project={project} />

                  <CardHeader>
                    <div className="flex justify-between items-start gap-2 mb-2">
                      <CardTitle className="text-xl group-hover:text-primary transition-colors">
                        {project.title}
                      </CardTitle>
                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} source code on GitHub`}
                          className="text-muted-foreground hover:text-primary transition-colors shrink-0">
                          <Github className="w-5 h-5" />
                        </a>
                      )}
                    </div>
                    <CardDescription className="line-clamp-3">
                      {project.description}
                    </CardDescription>

                    {project.architecture && (
                      <div className="mt-3 p-3 rounded-lg bg-primary/5 border border-primary/20 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1.5 font-mono font-semibold text-[11px] text-primary uppercase tracking-wider mb-1">
                          <Layers className="w-3.5 h-3.5" />
                          System Architecture
                        </div>
                        <p className="leading-relaxed line-clamp-3 group-hover:line-clamp-none transition-all duration-300">
                          {project.architecture}
                        </p>
                      </div>
                    )}
                  </CardHeader>

                  <CardContent className="mt-auto">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.techStack.map((tech) => (
                        <Badge
                          key={tech}
                          variant="outline"
                          className="text-xs text-muted-foreground border-border/50">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>

                  <CardFooter className="pt-0">
                    {project.links.demo && (
                      <a
                        href={project.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full">
                        <Button variant="neon" className="w-full group/btn">
                          View Project
                          <ExternalLink className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </Button>
                      </a>
                    )}
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
