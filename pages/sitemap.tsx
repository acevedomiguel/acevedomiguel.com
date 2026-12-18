import type { GetStaticProps } from "next";
import Head from "next/head";
import Link from "next/link";
import Breadcrumbs from "../components/Breadcrumbs";
import Container from "../components/container";
import Layout from "../components/layout";
import PageTitle from "../components/page-title";

interface SitemapProps {
	lastUpdated?: string;
}

export default function Sitemap({ lastUpdated }: SitemapProps) {
	const sitePages = [
		{
			title: "Home",
			url: "/",
			description:
				"Learn about Miguel Angel Acevedo, Cloud Architect and DevOps Engineer with 20+ years experience",
		},
		{
			title: "Resume",
			url: "/resume",
			description:
				"Complete professional resume with work experience, skills, and achievements",
		},
		{
			title: "Projects",
			url: "/projects",
			description:
				"Software and hardware projects, listed newest first",
		},
		{
			title: "Contact",
			url: "/contact",
			description:
				"Open to work: DevOps, backend development and IoT projects",
		},
		{
			title: "Links",
			url: "/links",
			description:
				"Social profiles and developer links across LinkedIn, GitHub, GitLab, Codeberg, and Stack Overflow",
		},
	];

	return (
		<Layout
			pageType="generic"
			title="Site Map — Miguel Angel Acevedo"
			description="Complete site map for acevedomiguel.com - navigate to all pages including resume, projects, contact, and links."
		>
			<Head>
				<title>Site Map — Miguel Angel Acevedo</title>
			</Head>
			<Container>
				<Breadcrumbs className="max-w-3xl mx-auto px-6 mb-4 pt-4" />
				<main role="main" id="main-content">
					<article className="max-w-3xl mx-auto py-8">
						<header className="mb-8">
							<PageTitle className="mb-4 editorial-ui text-gray-800">
								Site Map
							</PageTitle>
							<p className="text-lg text-gray-600">
								Navigate to all pages on acevedomiguel.com
							</p>
						</header>

						<section aria-labelledby="main-pages">
							<h2 id="main-pages" className="text-xl font-semibold mb-6">
								Main Pages
							</h2>

							<nav aria-label="Site map navigation">
								<ul className="space-y-6" role="list">
									{sitePages.map((page) => (
										<li
											key={page.url}
											className="border-l-4 border-sky-600 pl-4"
										>
											<h3 className="text-lg font-medium mb-2">
												<Link
													href={page.url}
													className="text-sky-900 hover:text-sky-700 transition-colors"
													title={`Visit ${page.title}`}
												>
													{page.title}
												</Link>
											</h3>
											<p className="text-gray-600 text-sm">
												{page.description}
											</p>
											<span className="text-xs text-gray-500 font-mono">
												{page.url === "/"
													? "acevedomiguel.com"
													: `acevedomiguel.com${page.url}`}
											</span>
										</li>
									))}
								</ul>
							</nav>
						</section>

						<section
							className="mt-12 pt-8 border-t border-gray-200"
							aria-labelledby="technical-info"
						>
							<h2 id="technical-info" className="text-xl font-semibold mb-4">
								Technical Information
							</h2>

							<div className="grid md:grid-cols-2 gap-6 text-sm">
								<div>
									<h3 className="font-medium text-gray-900 mb-2">
										SEO Resources
									</h3>
									<ul className="text-gray-600 space-y-1" role="list">
										<li>
											<a
												href="/sitemap.xml"
												className="hover:text-sky-600 transition-colors"
												title="XML Sitemap for search engines"
											>
												XML Sitemap
											</a>
										</li>
										<li>
											<a
												href="/robots.txt"
												className="hover:text-sky-600 transition-colors"
												title="Robots.txt file for web crawlers"
											>
												Robots.txt
											</a>
										</li>
										<li>
											<a
												href="/llms.txt"
												className="hover:text-sky-600 transition-colors"
												title="LLMs.txt guide for AI assistants"
											>
												LLMs.txt
											</a>
										</li>
									</ul>
								</div>

								{lastUpdated && (
									<div>
										<h3 className="font-medium text-gray-900 mb-2">
											Last Updated
										</h3>
										<p className="text-gray-600">{lastUpdated}</p>
									</div>
								)}
							</div>
						</section>
					</article>
				</main>
			</Container>
		</Layout>
	);
}

export const getStaticProps: GetStaticProps<SitemapProps> = async () => {
	return {
		props: {
			lastUpdated: new Date().toLocaleDateString("en-US", {
				year: "numeric",
				month: "long",
				day: "numeric",
			}),
		},
	};
};
