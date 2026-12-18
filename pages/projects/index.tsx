import Head from "next/head";
import Container from "../../components/container";
import Layout from "../../components/layout";
import PageTitle from "../../components/page-title";
import ProjectItem from "../../components/project_entry";
import { sortProjectsNewestFirst } from "../../lib/projects";

export default function Projects() {
	const projects = sortProjectsNewestFirst();

	return (
		<Layout pageType="projects">
			<Head>
				<title>Projects — Miguel Angel Acevedo | Software &amp; Hardware</title>
			</Head>
			<Container>
				<main id="main-content">
					<article className="editorial-page mx-auto max-w-3xl px-4 py-10 sm:px-6">
						<header className="mb-8">
							<PageTitle className="mb-3">Projects</PageTitle>
							<p className="text-gray-600">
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
