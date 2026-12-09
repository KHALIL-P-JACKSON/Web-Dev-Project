import Reveal from './Reveal';
import { fieldPhotos, presentationPhotos } from '../data/portfolio';

const galleries = [
  { title: 'Co-op presentation', photos: presentationPhotos },
  { title: 'Field testing at Chick-fil-A', photos: fieldPhotos },
];
export default function FieldTestingGallery() {
  return galleries.map((gallery) => (
    <section
      key={gallery.title}
      className="field-gallery"
      aria-label={gallery.title}
    >
      <Reveal className="field-gallery-heading">
        <h2>{gallery.title}</h2>
      </Reveal>
      <div className="field-photo-grid">
        {gallery.photos.map((photo) => {
          const url = import.meta.env.BASE_URL + photo.image;
          return (
            <figure key={photo.image} className="field-photo">
              <a
                className="field-photo-link"
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open full photo: ${photo.title}`}
              >
                <img
                  src={url}
                  alt={photo.alt}
                  width="900"
                  height="1200"
                  loading="lazy"
                  decoding="async"
                />
              </a>
              <figcaption>
                <h3>{photo.title}</h3>
                {'caption' in photo && typeof photo.caption === 'string' && (
                  <p>{photo.caption}</p>
                )}
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  ));
}
