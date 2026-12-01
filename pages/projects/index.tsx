import Head from "next/head";
import Container from "../../components/container";
import Layout from "../../components/layout";
import ProjectItem from "../../components/project_entry";
import { sortProjectsNewestFirst } from "../../lib/projects";

export default function Projects() {
	const projects = sortProjectsNewestFirst();

	return (
		<Layout
			pageType="projects"
			title="Projects - Acevedo Miguel | Software and Hardware"
			description="Software and hardware projects built by Acevedo Miguel, listed newest first."
		>
			<Head>
				<title>Projects - Acevedo Miguel</title>
			</Head>
			<Container>
				<main id="main-content">
					<article className="editorial-page mx-auto max-w-3xl px-4 py-10 sm:px-6">
						<header className="mb-8">
							<h1 className="editorial-ui text-3xl font-semibold text-gray-900 sm:text-4xl">
								Projects
							</h1>
							<p className="mt-3 text-gray-600">
								Software and hardware I have built, newest first.
							</p>
						</header>

						<ul>
							{projects.map((project, index) => (
								<ProjectItem
									key={project.id}
									project={project}
									className={
										index > 0
											? "border-t border-gray-200 py-3.5"
											: "pb-3.5"
									}
								/>
							))}
						</ul>
					</article>
				</main>
			</Container>
		</Layout>
	);
}
