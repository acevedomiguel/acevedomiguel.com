import Head from "next/head";
import Link from "next/link";
import Container from "../components/container";
import Layout from "../components/layout";
import AreaExpertise from "../components/area_expertise";
import ProfileHeading from "../components/profile-heading";
import ProjectItem from "../components/project_entry";
import { getFeaturedProject } from "../lib/projects";
import { PROFILE } from "../lib/profile";

export default function Index() {
	const featuredProject = getFeaturedProject();

	return (
		<Layout pageType="home">
			<Head>
				<title>Miguel Angel Acevedo — Cloud Architect &amp; DevOps Engineer</title>
			</Head>
			<Container>
				<main id="main-content">
					<article className="editorial-page mx-auto max-w-3xl px-4 py-10 sm:px-6">
						<section aria-labelledby="page-title">
							<ProfileHeading
								id="page-title"
								name={PROFILE.name}
								role={PROFILE.role}
							/>

							<p className="mb-5">
								I design serverless, high-availability infrastructure, with over 20
								years across APAC. Today I am Cloud Lead &amp; IoT at Tensor Energy,
								building smart-energy platforms for the Japan market, and I work with
								teams in Singapore, the US, Europe and Japan from Hong Kong.
							</p>

							<div className="editorial-ui flex flex-col gap-2.5 sm:flex-row sm:gap-3">
								<Link
									href="/resume"
									className="editorial-button-primary text-sm py-3 px-6 rounded-full transition-colors text-center"
									title="View my complete professional resume"
								>
									View resume
								</Link>

								<Link
									href="/contact"
									className="editorial-button-secondary inline-flex items-center justify-center text-sm py-3 px-6 rounded-full transition-colors"
									title="Contact me about roles and projects"
								>
									Contact me
								</Link>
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
								Working on
							</h2>

							{featuredProject && (
								<ul>
									<ProjectItem
										project={featuredProject}
										variant="featured"
										className="pb-3.5"
									/>
								</ul>
							)}

							<Link
								href="/projects"
								className="editorial-ui mt-3 inline-flex items-center text-[14.5px] font-medium text-gray-900 transition-colors hover:text-sky-900 sm:text-[15px]"
							>
								View all projects
							</Link>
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
