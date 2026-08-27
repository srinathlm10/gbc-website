import { ImageOff } from 'lucide-react';
import { useState } from 'react';

import { EmptyState } from '@/components/EmptyState';
import { ImagePlaceholder } from '@/components/ImagePlaceholder';
import { Lightbox } from '@/components/Lightbox';
import { PageHeader } from '@/components/PageHeader';
import { SEO } from '@/components/SEO';
import { Section } from '@/components/Section';
import {
  getAllGalleryImages,
  getEventsWithGallery,
  getGalleryForEvent,
} from '@/lib/selectors';
import { formatDate } from '@/lib/utils';
import type { GalleryImage } from '@/types';

/*
 * ALBUM THRESHOLD
 *
 * While photographs are sparse the page shows one mixed masonry grid, because
 * three albums of two photos each looks thinner than six photos in one wall.
 * Once three or more events have images attached the layout switches to per
 * event album sections on its own. Nothing needs configuring, it just changes.
 */
const ALBUM_THRESHOLD = 3;

export default function Gallery() {
  const [lightbox, setLightbox] = useState<{
    images: GalleryImage[];
    index: number | null;
  }>({ images: [], index: null });

  const allImages = getAllGalleryImages();
  const eventsWithPhotos = getEventsWithGallery();
  const useAlbums = eventsWithPhotos.length >= ALBUM_THRESHOLD;

  const openLightbox = (images: GalleryImage[], index: number) =>
    setLightbox({ images, index });

  return (
    <>
      <SEO title="Gallery | Grapevine" />

      <PageHeader title="Gallery" subtitle="Photographs from Grapevine events." />

      <Section>
        {allImages.length === 0 ? (
          <EmptyState
            icon={ImageOff}
            heading="Photos coming soon"
            body="We are putting our event photographs together. Check back shortly."
          />
        ) : useAlbums ? (
          /* Populated state: one section per event, newest first. */
          <div className="flex flex-col gap-14 lg:gap-20">
            {eventsWithPhotos.map((event) => {
              const images = getGalleryForEvent(event.id);
              return (
                <div key={event.id}>
                  <h2 className="font-display text-2xl font-semibold sm:text-3xl">
                    {event.title}
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {formatDate(event.startDate)} , {images.length} photos
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
                    {images.map((image, index) => (
                      <GalleryTile
                        key={image.id}
                        image={image}
                        onClick={() => openLightbox(images, index)}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /*
           * Sparse state, in use now. A CSS column masonry wall: two columns on
           * phones, three from sm, four from lg. Columns rather than grid so
           * photographs of differing heights pack without leaving gaps.
           */
          <div className="masonry columns-2 sm:columns-3 lg:columns-4">
            {allImages.map((image, index) => (
              <GalleryTile
                key={image.id}
                image={image}
                onClick={() => openLightbox(allImages, index)}
              />
            ))}
          </div>
        )}
      </Section>

      <Lightbox
        images={lightbox.images}
        index={lightbox.index}
        onIndexChange={(index) => setLightbox((current) => ({ ...current, index }))}
      />
    </>
  );
}

function GalleryTile({
  image,
  onClick,
}: {
  image: GalleryImage;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="block w-full overflow-hidden rounded-md transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <ImagePlaceholder
        ratio="4:3"
        src={image.src}
        label={image.caption}
        className="w-full"
      />
      <span className="sr-only">{image.caption}</span>
    </button>
  );
}
