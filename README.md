# Khalil Jackson’s portfolio

This React and TypeScript portfolio uses a Minecraft-inspired title screen. The main menu opens Work & Experience, Projects, or Contact. The home screen also includes a short bio and highlights.

## Run locally

Use the latest Node.js 22 or 24 LTS release.

```sh
npm ci
npm run dev
```

Open the Vite URL at `/Web-Dev-Project/`. Vite uses that base path locally and on GitHub Pages.

Choose **Play walkthrough** from the main menu to follow the pixel character to GymTracker and Contact. You can advance at your own pace, stop anytime, or use the normal menu without starting the tour.

## Find and update content

| Content                                                    | Location                         |
| ---------------------------------------------------------- | -------------------------------- |
| Home menu, bio, and highlights                             | `src/components/HeroSection.tsx` |
| Screen navigation, header, and footer                      | `src/App.tsx`                    |
| Engineering roles, headshot, and experience gallery photos | `src/data/portfolio.ts`          |
| Project descriptions, links, and previews                  | `src/data/projects.ts`           |
| Styles                                                     | `src/design.css`                 |

Place photos in `public/photos/` and project previews in `public/projects/`. Image paths in the data are relative to `public/`. Include descriptive alt text. The GymTracker iOS screenshots live in the iOS entry’s `preview.screenshots` array under `editions`. Replace `public/khalil-jackson-resume.pdf` to update both résumé links.

## Checks and deployment

Run `npm run lint`, `npm run format:check`, and `npm run build`. The build type-checks the site and its tests. The `typescript-native` alias provides the compiler used by the build, while `typescript-eslint` uses the standard TypeScript package.

Install Playwright’s browsers once with `npx playwright install chromium firefox webkit`. Run `npm test` for the unit and browser suites. The browser tests build the current source locally and start a dedicated preview on port 4174. They exercise Chromium, Firefox, and mobile Safari.

Site CI builds one production artifact and uses it in all three browser jobs. After the reliability gate succeeds on a push to `main`, the GitHub Pages workflow deploys that artifact. Browser reports and failure traces are available as CI artifacts.

Require the Reliability gate on pull requests into `develop` and `main` through GitHub branch protection. If CodeRabbit skips a review, request one with `@coderabbitai review` and check that it reviewed the latest commit before merging.
