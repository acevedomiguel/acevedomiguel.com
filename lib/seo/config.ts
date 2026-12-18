import type { SEOConfig } from "./types";

export const seoConfig: SEOConfig = {
	site: {
		name: "Acevedo Miguel - Cloud Architect & DevOps Engineer",
		url: "https://acevedomiguel.com",
		description:
			"Cloud Architect & DevOps Engineer with 20+ years building serverless infrastructure across APAC. Cloud Lead & IoT at Tensor Energy, Hong Kong.",
		author: {
			"@type": "Person",
			name: "Acevedo Miguel Angel",
			alternateName: [
				"Miguel Acevedo",
				"Miguel Angel Acevedo",
				"Acevedo Miguel",
			],
			jobTitle: "Cloud Architect & DevOps Engineer",
			description:
				"Cloud Architect and DevOps Engineer with 20+ years of experience in cloud computing, IoT, and infrastructure.",
			url: "https://acevedomiguel.com",
			image: "https://acevedomiguel.com/og-image.png",
			email: "me@acevedomiguel.com",
			telephone: "+852 6435-6936",
			address: {
				"@type": "PostalAddress",
				addressLocality: "Kowloon",
				addressCountry: "HK",
				addressRegion: "Hong Kong",
			},
			sameAs: [
				"https://www.linkedin.com/in/acevedomiguel/",
				"https://github.com/acevedomiguel",
				"https://gitlab.com/acevedomiguel/",
				"https://codeberg.org/acevedomiguel",
				"https://stackoverflow.com/users/599036/miguel-angel-acevedo",
				"https://www.instagram.com/acevedomiguel/",
				"https://twitter.com/faultydev",
				"https://rebel.ar/@acevedomiguel",
				"https://infosec.exchange/@faultydev",
			],
			knowsAbout: [
				"DevOps",
				"Backend Development",
				"Cloud Computing",
				"IoT",
				"AWS",
				"Kubernetes",
				"Node.js",
				"TypeScript",
				"Python",
				"Go",
				"Infrastructure as Code",
				"Microservices",
				"CI/CD",
			],
		},
		social: {
			twitter: "@faultydev",
			linkedin: "https://www.linkedin.com/in/acevedomiguel/",
			github: "https://github.com/acevedomiguel",
		},
	},
	pages: {
		home: {
			title: "Miguel Angel Acevedo — Cloud Architect & DevOps Engineer",
			description:
				"Cloud Architect & DevOps Engineer with 20+ years building serverless infrastructure across APAC. Cloud Lead & IoT at Tensor Energy, Hong Kong.",
			keywords: [
				"DevOps Engineer",
				"Backend Developer",
				"Cloud Computing",
				"IoT Specialist",
				"AWS Expert",
				"Kubernetes",
				"Senior Software Engineer",
				"Hong Kong",
				"Tensor Energy",
			],
			structuredDataTypes: ["Person", "Website"],
		},
		resume: {
			title: "Resume — Miguel Angel Acevedo | Cloud Architect & DevOps",
			description:
				"Resume of Acevedo Miguel: Cloud Architect & DevOps Engineer. 20+ years in AWS, Kubernetes, serverless and IoT across Hong Kong and APAC.",
			keywords: [
				"Resume",
				"CV",
				"DevOps Experience",
				"Backend Development",
				"Cloud Architecture",
				"IoT Projects",
				"AWS Certification",
				"Kubernetes Expert",
				"Senior Engineer",
				"Hong Kong Tech",
			],
			structuredDataTypes: ["Person", "WorkExperience", "Organization"],
		},
		contact: {
			title: "Contact Miguel Angel Acevedo — Cloud Architect & DevOps",
			description:
				"Acevedo Miguel is open to work on DevOps, backend development and IoT projects. Based in Hong Kong, working globally.",
			keywords: [
				"Contact",
				"DevOps Engineer",
				"Backend Developer",
				"IoT Specialist",
				"Hong Kong",
				"Freelance",
				"Open to Work",
			],
			structuredDataTypes: ["Person", "ContactPoint"],
		},
		projects: {
			title: "Projects — Miguel Angel Acevedo | Software & Hardware",
			description:
				"Software and hardware projects built by Acevedo Miguel: developer tools, IoT and infrastructure, listed newest first.",
			keywords: [
				"Projects",
				"Portfolio",
				"Software Projects",
				"Hardware Projects",
				"IoT",
				"DevOps",
				"Acevedo Miguel",
			],
			structuredDataTypes: ["Person"],
		},
	},
	defaults: {
		titleTemplate: "%s | Acevedo Miguel",
		description:
			"Cloud Architect and DevOps Engineer with 20+ years of experience in cloud computing, IoT, and infrastructure.",
		openGraph: {
			type: "website",
			siteName: "Acevedo Miguel",
			image: "https://acevedomiguel.com/og-image.png",
		},
		twitter: {
			card: "summary_large_image",
			creator: "@faultydev",
		},
	},
};

export default seoConfig;
