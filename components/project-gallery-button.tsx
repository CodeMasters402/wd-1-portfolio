"use client";

import * as React from "react";
import { Images } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Lightbox } from "@/components/lightbox";
import type { GalleryImage } from "@/lib/galleries";

/**
 * "View Images" button for a finished project card. Opens the project's
 * screenshots in the full-screen lightbox. Only rendered when the project
 * actually has a gallery — coming-soon projects get no button.
 */
export function ProjectGalleryButton({
  images,
  projectTitle,
}: {
  images: GalleryImage[];
  projectTitle: string;
}) {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        className="w-full"
        onClick={() => setOpen(true)}
        title={`View ${images.length} screenshots of ${projectTitle}`}
        aria-label={`View ${images.length} screenshots of ${projectTitle}`}
      >
        <Images />
        View Images ({images.length})
      </Button>
      {open && (
        <Lightbox
          images={images}
          index={0}
          title={projectTitle}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
