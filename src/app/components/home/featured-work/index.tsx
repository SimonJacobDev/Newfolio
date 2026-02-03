"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

type Project = {
  title: string;
  image: string;
  roles: string[];
  demoUrl?: string;
  githubUrl?: string;
};

const FeaturedWork = () => {
  const [featureWork, setFeatureWork] = useState<Project[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/featured-work");
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setFeatureWork(data?.featureWork || []);
      } catch (error) {
        console.error("Error fetching featured work:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <section>
      <div className="container">
        <div className="border-x border-primary/10">
          {/* Header */}
          <div className="flex flex-col max-w-3xl mx-auto py-10 px-4 sm:px-7">
            <div className="flex flex-col xs:flex-row gap-5 items-center justify-between">
              <p className="text-sm tracking-[2px] text-primary uppercase font-medium">
                Featured Projects
              </p>
              <Button asChild variant="outline" className="h-auto">
                <Link href="/resume.pdf" className="py-3 px-5">
                  Download Resume
                </Link>
              </Button>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-primary/10">
            {featureWork.map((project, index) => {
              const isRightCol = index % 2 === 1;

              return (
                <div
                  key={index}
                  className={`group flex flex-col gap-4 p-4 sm:p-6 ${
                    isRightCol ? "md:border-l md:border-primary/10" : ""
                  }`}
                >
                  {/* Image */}
                  <div className="relative w-full aspect-square overflow-hidden rounded-lg bg-muted">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      priority={index === 0}
                    />

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                      
                      {/* Live Demo — CORRECT direction */}
                      {project.demoUrl && (
                        <Link
                          href={project.demoUrl}
                          target="_blank"
                          aria-label="Live Demo"
                          className="h-12 w-12 flex items-center justify-center rounded-full bg-white text-black hover:scale-110 transition-transform"
                        >
                          <span className="text-xl rotate-0 group-hover:-rotate-45 transition-transform duration-750 ease-in-out">
                            →
                          </span>
                        </Link>
                      )}

                      {/* GitHub */}
                      {project.githubUrl && (
                        <Link
                          href={project.githubUrl}
                          target="_blank"
                          aria-label="GitHub Repository"
                          className="h-12 w-12 flex items-center justify-center rounded-full bg-white text-black hover:scale-110 transition-transform"
                        >
                          <svg
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="h-6 w-6"
                          >
                            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 
                            3.438 9.8 8.205 11.385.6.113.82-.258.82-.577
                            0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61
                            -4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756
                            -1.09-.745.083-.729.083-.729 1.205.085
                            1.84 1.236 1.84 1.236 1.07 1.835 2.807
                            1.305 3.495.998.108-.776.418-1.305
                            .762-1.605-2.665-.305-5.467-1.332-5.467-5.93
                            0-1.31.468-2.38 1.236-3.22-.124-.303-.536
                            -1.523.117-3.176 0 0 1.008-.322 3.3
                            1.23a11.5 11.5 0 0 1 6.006 0c2.292
                            -1.552 3.297-1.23 3.297-1.23.655
                            1.653.243 2.873.12 3.176.77.84
                            1.235 1.91 1.235 3.22 0 4.61-2.807
                            5.624-5.48 5.92.43.37.823 1.102.823
                            2.222 0 1.604-.015 2.896-.015 3.286
                            0 .322.216.694.825.576C20.565
                            21.796 24 17.297 24 12c0-6.63-5.37-12-12-12z" />
                          </svg>
                        </Link>
                      )}
                    </div>
                  </div>

                  {/* Text */}
                  <div className="flex flex-col gap-1 px-2">
                    <h4>{project.title}</h4>
                    <p className="text-primary text-sm">
                      {project.roles.join(" • ")}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedWork;
