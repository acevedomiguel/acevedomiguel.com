/**
 * The identity block shown at the top of the homepage and the resume.
 *
 * The resume page renders `basics.name` / `basics.label` from
 * `public/resume.json`. The homepage has no data source, so those strings used to
 * be hard-coded there and drifted apart — the role line read "and" on one page and
 * "&" on the other. Point the homepage at these constants, and
 * `components/profile-heading.test.tsx` fails if they ever fall out of step with
 * the resume JSON.
 */
export const PROFILE = {
	name: "Acevedo Miguel Angel",
	role: "Cloud Architect & DevOps Engineer",
} as const;
