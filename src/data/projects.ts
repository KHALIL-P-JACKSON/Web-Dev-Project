export interface AppScreenshot {
  id: string;
  label: string;
  image: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProjectDetails {
  description: string;
  technologies: string[];
  highlights: string[];
  repositoryUrl: string;
  websiteUrl?: string;
  buildNote?: string;
  preview: {
    image: string;
    alt: string;
    kind: 'website' | 'app';
    // Real app screenshots, with image paths relative to public/.
    screenshots?: AppScreenshot[];
  };
}

interface ProjectEdition extends ProjectDetails {
  id: string;
  label: string;
}

export type Project = {
  id: string;
  title: string;
  category: string;
} & (ProjectDetails | { editions: [ProjectEdition, ...ProjectEdition[]] });

// Images are relative to public/; ProjectCard resolves the GitHub Pages base path.
export const projects: Project[] = [
  {
    id: 'gymtracker',
    title: 'GymTracker',
    category: 'iOS & Android apps',
    editions: [
      {
        id: 'ios',
        label: 'iOS',
        description:
          'An offline iPhone workout log that autosaves unfinished sessions. Previous sets appear beside each exercise so you can pick up where you left off.',
        technologies: ['SwiftUI', 'SwiftData', 'Swift Charts'],
        highlights: [
          'Resume a workout draft after closing and reopening the app',
          'Load a preset split, build a custom plan, or backfill a past workout',
          'Chart estimated one-rep max over time and export workout history to CSV',
        ],
        repositoryUrl: 'https://github.com/KHALIL-P-JACKSON/Gym-App',
        preview: {
          image: 'projects/gymtracker-icon.png',
          alt: 'GymTracker app icon',
          kind: 'app',
          screenshots: [
            {
              id: 'home',
              label: 'Home',
              image: 'projects/gymtracker-home.jpg',
              alt: 'GymTracker Home screen with Start Workout, day streak, workout count, and volume summary',
              width: 588,
              height: 1280,
            },
            {
              id: 'workout',
              label: 'Workout',
              image: 'projects/gymtracker-workout.jpg',
              alt: 'GymTracker Workout screen with exercise search, custom exercises, and a chest exercise list',
              width: 588,
              height: 1280,
            },
            {
              id: 'plan',
              label: 'Plan',
              image: 'projects/gymtracker-plan.jpg',
              alt: 'GymTracker Plan screen showing Push Day, Pull Day, and Leg Day preset splits with Add to Workout buttons',
              width: 588,
              height: 1280,
            },
          ],
        },
      },
      {
        id: 'android',
        label: 'Android',
        description:
          'A Kotlin port of the iPhone strength tracker. Log a workout offline, compare each exercise with your previous sets, and save completed sessions on the device.',
        technologies: ['Kotlin', 'Jetpack Compose', 'Room', 'DataStore'],
        highlights: [
          'Start from 37 exercises and six preset splits, or create your own plan',
          'Edit past workouts and compare estimated one-rep max over time',
          'Switch between pounds and kilograms and share workout history as CSV',
        ],
        repositoryUrl: 'https://github.com/KHALIL-P-JACKSON/Gym-app-andriod',
        preview: {
          image: 'projects/gymtracker-android.png',
          alt: 'GymTracker Android’s green launcher icon with a white barbell',
          kind: 'app',
          screenshots: [
            {
              id: 'android-home',
              label: 'Android home',
              image: 'projects/gymtracker-android-home.png',
              alt: 'GymTracker Android home screen with Start Workout, workout totals, and the Strength Progress panel',
              width: 1080,
              height: 2400,
            },
          ],
        },
      },
      {
        id: 'gf-edition',
        label: 'GF Edition',
        description:
          'A pink edition of GymTracker that adds outdoor runs to the strength log. Record a GPS route with the screen locked, then revisit the route and splits in workout history.',
        technologies: ['Kotlin', 'Jetpack Compose', 'Room', 'MapLibre'],
        highlights: [
          'Set a distance goal and hear spoken pace and distance updates',
          'Review runs in miles or kilometers with a mapped route and splits',
          'Recover interrupted runs with gaps marked and export run summaries to CSV',
        ],
        repositoryUrl:
          'https://github.com/KHALIL-P-JACKSON/Gym-app-andriod/tree/MyLove',
        preview: {
          image: 'projects/gymtracker-gf-edition.png',
          alt: 'GF Edition’s pink Android launcher icon with a white barbell',
          kind: 'app',
        },
      },
    ],
  },
  {
    id: 'dluxe-beauty',
    title: 'D’Luxe Beauty',
    category: 'Business website',
    description:
      'A nail studio site where clients compare acrylic and gel services, choose a design, and sign in to request an appointment.',
    technologies: ['React', 'TypeScript', 'Vite'],
    highlights: [
      'Service and length-based pricing carries through to the booking form',
      'A photo carousel shows finished sets and nail art',
      'Client accounts keep contact details ready for the next booking request',
    ],
    repositoryUrl: 'https://github.com/KHALIL-P-JACKSON/D-Scott-Site',
    websiteUrl: 'https://khalil-p-jackson.github.io/D-Scott-Site/',
    preview: {
      image: 'projects/dluxe-beauty.jpg',
      alt: 'D’Luxe Beauty homepage with service pricing and booking links beside a featured nail set',
      kind: 'website',
    },
  },
  {
    id: 'com-un',
    title: 'Com-un',
    category: 'Community web app',
    description:
      'An Atlanta community discovery demo. Browse sample volunteer opportunities, workshops, and internships, then save the ones you want to revisit.',
    technologies: ['React', 'TypeScript', 'Vite', 'Leaflet'],
    highlights: [
      'Search the feed and filter by opportunity type',
      'Find events on an OpenStreetMap map or browse the accessible list',
      'Keep saved listings in the same browser between visits',
    ],
    repositoryUrl: 'https://github.com/KHALIL-P-JACKSON/Com-un',
    websiteUrl: 'https://khalil-p-jackson.github.io/Com-un/',
    preview: {
      image: 'projects/com-un.jpg',
      alt: 'Com-un homepage with navigation for the community feed, internships, event map, and saved listings',
      kind: 'website',
    },
  },
  {
    id: 'portfolio',
    title: 'Personal Portfolio',
    category: 'Portfolio website',
    description:
      'My published portfolio brings project demos, software field-testing photos, and career milestones together on GitHub Pages.',
    technologies: ['React', 'TypeScript', 'Radix UI', 'Vite'],
    highlights: [
      'Switch between real GymTracker screens in the project showcase',
      'Open full-size field photos and the résumé from the experience section',
      'Keyboard navigation through the project showcase',
    ],
    repositoryUrl: 'https://github.com/KHALIL-P-JACKSON/Web-Dev-Project',
    websiteUrl: 'https://khalil-p-jackson.github.io/Web-Dev-Project/',
    buildNote:
      'Rebuilding this portfolio around a keyboard-friendly game menu and a project selector with screenshots.',
    preview: {
      image: 'projects/portfolio.jpg',
      alt: 'Khalil Jackson’s portfolio homepage with introduction and profile photo',
      kind: 'website',
    },
  },
];
