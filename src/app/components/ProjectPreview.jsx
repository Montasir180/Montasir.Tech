"use client";

import { useState } from "react";
import Image from "next/image";

import {
  ArrowUpRight,
  Layers3,
  Sparkles,
  HeartPulse,
  CalendarDays,
} from "lucide-react";

/* =========================================
   PROJECT FALLBACK ARTWORK
========================================= */

export function PreviewArtwork({ project }) {
  const projectName = project?.name || "Project";

  const isBazarDor = projectName === "BazarDor";
  const isNextLearn = projectName === "NextLearn";
  const isHealthFind = projectName === "HealthFind";
  const isUMingle = projectName === "U Mingle";

  const ProjectIcon = isHealthFind
    ? HeartPulse
    : isUMingle
      ? CalendarDays
      : isBazarDor
        ? Layers3
        : isNextLearn
          ? Sparkles
          : ArrowUpRight;

  const artworkClass = isBazarDor
    ? "smw-artwork--bazar"
    : isNextLearn
      ? "smw-artwork--learn"
      : "smw-artwork--course";

  return (
    <div className={`smw-artwork ${artworkClass}`}>
      <div className="smw-artwork__top">
        <span>{projectName}</span>
        <span>{project.number}</span>
      </div>

      <div className="smw-artwork__center">
        <span className="smw-artwork__icon">
          <ProjectIcon size={28} strokeWidth={1.7} />
        </span>

        <h3>{projectName}</h3>

        <p>{project.type || "Full Stack Project"}</p>
      </div>

      <div className="smw-artwork__bottom">
        <span>SELECTED WORK</span>
        <span>{project.year || "2026"}</span>
      </div>
    </div>
  );
}

/* =========================================
   PROJECT IMAGE
   Uses fallback artwork if image is missing
   or fails to load.
========================================= */

export default function ProjectPreview({
  project,
  imageClassName = "smw-card__image",
  loading = "lazy",
}) {
  const [imageError, setImageError] = useState(false);

  if (!project?.preview || imageError) {
    return <PreviewArtwork project={project} />;
  }

  return (
    <Image
      src={project.preview}
      alt={`${project.name} project preview`}
      className={imageClassName}
      width={1200}
      height={800}
      loading={loading}
      onError={() => setImageError(true)}
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
    />
  );
}