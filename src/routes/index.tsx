import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import {
	Header,
	Hero,
} from "../components/sections";

// Lazy load all sections below the fold for optimal initial loading
const ExperienceSection = lazy(() => 
	import("../components/sections/ExperienceSection").then(module => ({ 
		default: module.ExperienceSection 
	}))
);

const ProjectsSection = lazy(() => 
	import("../components/sections/ProjectsSection").then(module => ({ 
		default: module.ProjectsSection 
	}))
);

const ContactSection = lazy(() => 
	import("../components/sections/ContactSection").then(module => ({ 
		default: module.ContactSection 
	}))
);

export const Route = createFileRoute("/")({
	head: () => ({

		meta: [
			{
				title:
					"Mehdi Nourollah - Software Engineer | Personal Portfolio",
			},
			{
				name: "description",
				content:
					"Software Engineer passionate about computers and everything they enable. Expert in React, Python, RAG, and Agents. Building scalable applications and AI solutions.",
			},
			{
				name: "keywords",
				content:
					"Mehdi Nourollah, Software Engineer, AI Engineer, React, Python, LangChain, RAG, Next.js, Web Development, Software Engineer, Germany",
			},
			{
				property: "og:title",
				content: "Mehdi Nourollah - Software Engineer Portfolio",
			},
			{
				property: "og:description",
				content:
					"Software Engineer based in Germany. Specializing in React, Python, RAG, and Agents. View my projects, experience, and technical expertise.",
			},

			{
				property: "og:url",
				content: "https://mehdinourollah.com",
			},
			{
				name: "twitter:title",
				content: "Mehdi Nourollah - Software Engineer",
			},
			{
				name: "twitter:description",
				content:
					"Software Engineer building scalable applications and AI solutions. Expert in React, Python, and modern web technologies.",
			},
		],

		links: [
			{
				rel: "canonical",
				href: "https://mehdinourollah.com",
			},
		],
	}),
	component: Portfolio,
});

function Portfolio() {
	return (
		<div className="min-h-screen bg-black text-white font-['JetBrains_Mono']">
			<Header />
			<Hero />
			<Suspense fallback={
				<div className="flex items-center justify-center py-20">
					<div className="text-zinc-400 text-sm">Loading experience...</div>
				</div>
			}>
				<ExperienceSection />
			</Suspense>
			<Suspense fallback={
				<div className="flex items-center justify-center py-20">
					<div className="text-zinc-400 text-sm">Loading projects...</div>
				</div>
			}>
				<ProjectsSection />
			</Suspense>
			<Suspense fallback={
				<div className="flex items-center justify-center py-20">
					<div className="text-zinc-400 text-sm">Loading contact section...</div>
				</div>
			}>
				<ContactSection />
			</Suspense>
		</div>
	);
}
