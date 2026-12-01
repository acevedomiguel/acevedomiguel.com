/**
 * The name and role line shared by the homepage and the resume.
 *
 * Both pages used to render this block inline and drifted apart: the resume role
 * line inherited the serif body face, the two pages disagreed on the name's
 * line-height and on the spacing below the role, and the homepage role silently
 * rendered at the body size because `.editorial-page p` out-specified Tailwind's
 * `text-sm`. Rendering it once, with the shared styles in `styles/index.css`, keeps
 * the two headers identical.
 *
 * An optional `action` renders on the same line as the name, aligned to the right
 * (used by the resume for the download link). With no `action` the output is
 * byte-for-byte what it always was, so the homepage is unaffected.
 */
interface ProfileHeadingProps {
	name: string;
	role: string;
	/** Optional id for the <h1>, so a section can point `aria-labelledby` at it. */
	id?: string;
	/** Optional trailing control, shown on the name's line, aligned right. */
	action?: React.ReactNode;
}

export default function ProfileHeading({ name, role, id, action }: ProfileHeadingProps) {
	const heading = (
		<h1
			id={id}
			className="mb-1.5 text-[26px] leading-[1.15] font-semibold tracking-[-0.012em] sm:text-[30px]"
		>
			{name}
		</h1>
	);

	return (
		<>
			{action ? (
				<div className="flex items-start justify-between gap-4">
					{heading}
					{action}
				</div>
			) : (
				heading
			)}

			<p className="profile-role mb-5 text-sm font-medium text-gray-700 sm:text-[15px]">
				{role}
			</p>
		</>
	);
}
