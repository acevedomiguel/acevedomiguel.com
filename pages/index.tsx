import Head from "next/head";
import Image from "next/image";
import Container from "../components/container";
import Layout from "../components/layout";
import AreaExpertise from "../components/area_expertise";

const PROJECTS = [
	{
		title: "DashBurn",
		description:
			"A read-only terminal dashboard that shows Kimi Code quota and OpenRouter credits side by side.",
		href: "https://acevedomiguel.github.io/dashburn/",
		image: "/images/projects/dashburn.png",
	},
	{
		title: "Burn Blocks",
		description:
			"Shared read-only Go libraries and a CLI for Kimi Code, OpenRouter and DeepSeek usage, credits and estimated runway.",
		href: "https://acevedomiguel.github.io/burnblocks/",
		image: "/images/projects/burnblocks.png",
	},
];

const ExternalArrow = () => (
	<svg
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		strokeWidth={2}
		strokeLinecap="round"
		strokeLinejoin="round"
		aria-hidden="true"
		className="h-3.5 w-3.5 shrink-0 text-gray-500 transition-colors group-hover:text-sky-900"
	>
		<path d="M7 17 17 7" />
		<path d="M8 7h9v9" />
	</svg>
);

export default function Index() {
	return (
		<Layout pageType="home">
			<Head>
				<title>Acevedo Miguel Angel - Cloud Architect &amp; DevOps Engineer</title>
			</Head>
			<Container>
				<main id="main-content">
					<article className="editorial-page mx-auto max-w-3xl px-4 py-10 sm:px-6">
						<section aria-labelledby="page-title">
							<h1
								id="page-title"
								className="mb-1.5 text-[26px] leading-[1.15] font-semibold tracking-[-0.012em] sm:text-[30px]"
							>
								Acevedo Miguel Angel
							</h1>

							<p className="editorial-ui mb-4 text-sm font-medium text-gray-700 sm:text-[15px]">
								Cloud Architect and DevOps Engineer
							</p>

							<p className="mb-5">
								I design serverless, high-availability infrastructure, with over 20
								years across APAC. Today I am Cloud Lead &amp; IoT at Tensor Energy,
								building smart-energy platforms for the Japan market, and I work with
								teams in Singapore, the US, Europe and Japan from Hong Kong.
							</p>

							<div className="editorial-ui flex flex-col gap-2.5 sm:flex-row sm:gap-3">
								<a
									href="/resume"
									className="editorial-button-primary bg-sky-900 hover:bg-sky-700 text-white text-sm py-3 px-6 rounded-full transition-colors text-center"
									title="View my complete professional resume"
								>
									View resume
								</a>

								<a
									href="/contact"
									className="inline-flex items-center justify-center bg-white hover:bg-gray-50 text-sky-900 border border-sky-900 text-sm py-3 px-6 rounded-full transition-colors"
									title="Contact me about roles and projects"
								>
									Contact me
								</a>
							</div>
						</section>

						<section
							id="selected-work"
							className="mt-9 border-t border-gray-200 pt-6"
							aria-labelledby="selected-work-heading"
						>
							<h2
								id="selected-work-heading"
								className="editorial-ui mb-3.5 text-[16.5px] font-semibold sm:text-lg"
							>
								Selected work
							</h2>

							<ul>
								{PROJECTS.map((project, index) => (
									<li
										key={project.title}
										className={`py-3.5 first:pt-0 ${
											index > 0 ? "border-t border-gray-200" : ""
										}`}
									>
										<a
											href={project.href}
											target="_blank"
											rel="noopener noreferrer"
											className="group flex items-start gap-3.5 sm:gap-4"
										>
											<span className="h-[60px] w-24 shrink-0 overflow-hidden rounded-[5px] border border-gray-200 bg-[#0b0e14] sm:h-[75px] sm:w-[120px] sm:rounded-md">
												<Image
													src={project.image}
													alt=""
													width={120}
													height={75}
													className="h-full w-full object-cover object-top"
												/>
											</span>

											<span className="block min-w-0">
												<span className="editorial-ui flex items-center gap-1.5 text-[14.5px] font-semibold text-gray-900 transition-colors group-hover:text-sky-900 sm:text-[15px]">
													{project.title}
													<ExternalArrow />
													<span className="sr-only">
														(opens in a new tab)
													</span>
												</span>

												<span className="block text-[14.5px] leading-[1.5] text-gray-600 sm:text-[15px]">
													{project.description}
												</span>
											</span>
										</a>
									</li>
								))}
							</ul>
						</section>

						<section
							className="mt-9 border-t border-gray-200 pt-6"
							aria-labelledby="expertise"
						>
							<AreaExpertise />
						</section>

						<section
							className="mt-9 border-t border-gray-200 pt-6"
							aria-labelledby="work-with-me"
						>
							<h2
								id="work-with-me"
								className="editorial-ui mb-3.5 text-[16.5px] font-semibold sm:text-lg"
							>
								Work with me
							</h2>

							<p>
								I&apos;m open to work. DevOps, backend development and IoT projects
								are the best fit &mdash; email{" "}
								<a href="mailto:me@acevedomiguel.com">me@acevedomiguel.com</a>.
							</p>
						</section>
					</article>
				</main>
			</Container>
		</Layout>
	);
}
