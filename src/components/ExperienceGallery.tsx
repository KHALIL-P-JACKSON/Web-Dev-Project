import { fieldPhotos, presentationPhotos } from '../data/portfolio';

const galleries = [
  {
    id: 'presentation',
    title: 'Co-op presentation',
    photos: presentationPhotos,
  },
  {
    id: 'field-testing',
    title: 'Field testing at Chick-fil-A',
    photos: fieldPhotos,
  },
];
export default function ExperienceGallery() {
  return galleries.map((gallery) => (
    <section
      key={gallery.id}
      className={`field-gallery field-gallery--${gallery.id}`}
      aria-labelledby={`gallery-${gallery.id}`}
    >
      <h2 className="field-gallery-heading" id={`gallery-${gallery.id}`}>
        {gallery.title}
      </h2>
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
                {photo.caption && <p>{photo.caption}</p>}
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  ));
}
