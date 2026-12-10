import {
  coOpTeamPhoto,
  fieldPhotos,
  presentationPhotos,
  type ExperiencePhoto,
} from '../data/portfolio';

const galleries = [
  {
    id: 'presentation',
    title: 'Co-op presentation',
    portrait: coOpTeamPhoto,
    photos: presentationPhotos,
    caption:
      'Sharing my co-op work with colleagues at the Chick-fil-A Support Center.',
  },
  {
    id: 'field-testing',
    title: 'Field testing at Chick-fil-A',
    photos: fieldPhotos,
    caption:
      'Testing software in the drive-thru with restaurant team members and discussing how it fit into their workflow.',
  },
];

function PhotoLink({ photo }: { photo: ExperiencePhoto }) {
  const url = import.meta.env.BASE_URL + photo.image;
  return (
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
  );
}

export default function ExperienceGallery() {
  return galleries.map((gallery) => (
    <section
      key={gallery.id}
      className="field-gallery"
      aria-labelledby={`gallery-${gallery.id}`}
    >
      <h2 className="field-gallery-heading" id={`gallery-${gallery.id}`}>
        {gallery.title}
      </h2>
      <div
        className={gallery.portrait ? 'field-gallery-with-portrait' : undefined}
      >
        {gallery.portrait && (
          <figure className="field-gallery-portrait">
            <PhotoLink photo={gallery.portrait} />
            <figcaption>{gallery.portrait.title}</figcaption>
          </figure>
        )}
        <figure className="field-photo-group">
          <div className="field-photo-grid">
            {gallery.photos.map((photo) => (
              <PhotoLink key={photo.image} photo={photo} />
            ))}
          </div>
          <figcaption>{gallery.caption}</figcaption>
        </figure>
      </div>
    </section>
  ));
}
