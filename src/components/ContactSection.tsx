const profiles = [
  ['LinkedIn', 'https://www.linkedin.com/in/khaliljackson2005/'],
  ['Handshake', 'https://kennesaw.joinhandshake.com/profiles/rwufvk'],
  ['Merit Pages', 'https://meritpages.com/Khalil-Jackson/8178900'],
];
function ContactSection() {
  return (
    <section
      id="Contact"
      className="contact-section"
      aria-labelledby="contact-heading"
    >
      <h1 id="contact-heading">Get in touch</h1>
      <p>
        For project questions and opportunities, email me at{' '}
        <a href="mailto:Jacksonkhalil05@gmail.com">Jacksonkhalil05@gmail.com</a>
        .
      </p>
      <div className="contact-menu">
        {profiles.map(([label, url]) => (
          <a
            key={label}
            className="menu-button"
            target="_blank"
            rel="noopener noreferrer"
            href={url}
          >
            {label} ↗
          </a>
        ))}
      </div>
    </section>
  );
}
export default ContactSection;
