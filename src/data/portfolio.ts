// Image paths are relative to public/. Keep the GitHub Pages base path out of data.
export const portrait = {
  image: 'photos/khalil-headshot.jpg',
  alt: 'Headshot of Khalil Jackson smiling, wearing glasses and a collared shirt',
  position: '50% 40%',
  width: 800,
  height: 800,
};

export const fieldPhotos = [
  {
    image: 'photos/chick-fil-a-software-testing.jpg',
    alt: 'Khalil Jackson checking a tablet while a Chick-fil-A team member serves a drive-thru guest',
    title: 'Testing in the drive-thru',
    caption: 'Checking software in the environment where it’s used.',
  },
  {
    image: 'photos/chick-fil-a-drive-thru-testing.jpg',
    alt: 'Khalil Jackson and a colleague observing a Chick-fil-A drive-thru interaction with tablets in hand',
    title: 'Observing the workflow',
    caption: 'Seeing how software fits into the restaurant’s day-to-day work.',
  },
  {
    image: 'photos/chick-fil-a-field-discussion.jpg',
    alt: 'Khalil Jackson discussing field testing with a Chick-fil-A colleague outside the restaurant',
    title: 'Comparing notes',
    caption: 'Talking through observations with the team in the field.',
  },
  {
    image: 'photos/chick-fil-a-team-collaboration.jpg',
    alt: 'Khalil Jackson and a Chick-fil-A colleague collaborating with tablets near the drive-thru',
    title: 'Working with the team',
    caption:
      'Connecting the people building software with the people using it.',
  },
];

export const currentBuild = {
  title: 'A portfolio that feels like me.',
  description:
    'Rebuilding this portfolio around a keyboard-friendly game menu and a project selector with screenshots.',
  technologies: ['React', 'TypeScript', 'Radix UI'],
  repositoryUrl: 'https://github.com/KHALIL-P-JACKSON/Web-Dev-Project',
};

export const resumeUrl = import.meta.env.BASE_URL + 'khalil-jackson-resume.pdf';

export const presentationPhotos = [
  {
    image: 'photos/co-op-group.jpg',
    title: 'The co-op team',
    alt: 'Eight colleagues standing together in business attire for a group portrait.',
  },
  {
    image: 'photos/co-op-presentation-overview.jpg',
    title: 'Presenting the work',
    alt: 'Khalil standing beside projected slides at the front of a meeting room.',
  },
  {
    image: 'photos/co-op-presentation-room.jpg',
    title: 'In the meeting room',
    alt: 'Khalil speaking in front of a projection screen, seen between two seated attendees.',
  },
  {
    image: 'photos/co-op-presentation-slides.jpg',
    title: 'Walking through the slides',
    alt: 'Khalil pointing toward his slides during the presentation.',
  },
  {
    image: 'photos/co-op-presentation-speaker.jpg',
    title: 'At the front of the room',
    alt: 'Khalil in a navy jacket and yellow tie holding a presentation remote.',
  },
];

export const milestones = [
  {
    id: 'co-op-ii',
    role: 'Co-op II, Software Engineer',
    dates: 'August – December 2026',
    employer: 'Chick-fil-A Support Center',
    work: [
      'Redesigned beverage and dessert selection in Jetpack Compose for an Android point-of-sale app running on 13,000+ active devices. A full-width grid replaced long lists and made options easier to read at larger font sizes.',
      'Reworked offline checkout so staff could retry payment in one step when connectivity returned and review adjusted totals before submitting an order.',
      'Added 469 Kotlin/JUnit regression tests for ordering, payments and connectivity. Reported code coverage rose from 68.1% to 71.5%.',
      'Built a Claude Code workflow to prioritize high-risk functions for testing. Mutation testing confirmed that the order customization suite caught all 15 deliberately introduced faults.',
    ],
  },
  {
    id: 'co-op-i',
    role: 'Co-op I, Systems Analyst – Software Engineer',
    dates: 'January – May 2026',
    employer: 'Chick-fil-A Support Center',
    work: [
      'Built automated back-end systems on AWS with mentorship from senior developers.',
      'Used Python, regular expressions, JSON and React to develop internal staff tools.',
      'Worked with other departments to automate manual tasks and used Scrum to plan development work.',
    ],
  },
];
