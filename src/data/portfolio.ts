export interface Experience {
	year: string;
	role: string;
	company: string;
	tech: string[];
	description: string;
}

export interface Project {
	name: string;
	desc: string;
	tech: string[];
	github: string;
	deployed: string | null;
	status: string;
	impact?: string;
	featured: boolean;
}

export interface SkillGroup {
	category: string;
	items: string[];
	level: number;
}

export interface GitHubStats {
	totalStars: number;
	totalForks: number;
	followers: number;
	contributions: number;
	username: string;
}



export const experiences: Experience[] = [
	{
		year: "Aug 2023 – Present",
		role: "Software Engineer",
		company: "Taxy.io",
		tech: ["React", "Python", "LangChain", "OpenAI", "Node.js"],
		description:
			"Building scalable tax-tech platforms and AI features. Reduced latency by 60% and boosted engagement by 90%.",
	},
	{
		year: "May 2023 – Aug 2023",
		role: "Software Engineer",
		company: "axxessio GmbH",
		tech: ["Software Engineering"],
		description:
			"Software engineering and development for enterprise clients.",
	},
	{
		year: "July 2022 – May 2023",
		role: "Mobile Engineer",
		company: "orangery Coworking GmbH",
		tech: ["React Native", "Redux", "iOS", "Android"],
		description:
			"Developed orangeryOS and orangeryOS Kiosk application using React Native. Implemented offline-first architecture using Redux-persist.",
	},
	{
		year: "Sept 2020 – July 2022",
		role: "Senior R&D Engineer",
		company: "Tegsoft",
		tech: ["React Native", "Vue.js", "CI/CD", "Kubernetes", "Microservices"],
		description:
			"Established Mobile Department. Developed Tegsoft Touch (SIP/VoIP CRM) for iOS/Android. Built new web interface with Vue 3. Managed CI/CD pipelines and Kubernetes clusters.",
	},
	{
		year: "March 2019 – Aug 2020",
		role: "Software Architect",
		company: "Sarmad Business Services",
		tech: ["Software Architecture", "Vue.js", "C#", "Redmine"],
		description:
			"Established Programming Department. Architected solutions based on Redmine with VueJS for web, mobile, and desktop (Electron/C#).",
	},
	{
		year: "July 2017 – March 2019",
		role: "Software Engineer",
		company: "BIMODEL",
		tech: ["C#", "Node.js", "Autodesk Forge", "Revit API"],
		description:
			"Established Programming Department. Developed BIM solutions and Revit plugins using C#. Created 3D model presentation platforms using Node.js and Autodesk Forge.",
	},
	{
		year: "May 2010 – Jan 2017",
		role: "Programmer",
		company: "Freelancer",
		tech: ["Java", "PHP", "Android", "C#"],
		description:
			"Developed various projects including an Android-based tracking system with real-time Google Maps integration and a Hospital Portal.",
	},
	{
		year: "2010 – 2015",
		role: "Bachelor of Science",
		company: "Semnan National University",
		tech: ["Computer Science", "Algorithms", "C++", "Java", "OS"],
		description:
			"Bachelor of Science in Computer Science. GPA: 2.8. Coursework: Algorithms, Operating Systems, Computer Architecture, Linear Algebra.",
	},
];

export const projects: Project[] = [
	{
		name: "Medusa E-Commerce Platform",
		desc: "Fullstack e-commerce solution with AI-powered search capabilities.",
		tech: ["React", "Next.js", "Node.js", "AI"],
		github: "https://github.com/mehdinourollah/medusa-ecommerce",
		deployed: "https://github.com/mehdinourollah/medusa-ecommerce",
		status: "Completed",
		featured: true,
	},
	{
		name: "Taxy.io Answers",
		desc: "RAG chatbot for answering questions about German tax law.",
		tech: ["LangChain", "OpenAI", "Qdrant", "Python"],
		github: "https://www.taxy.io/answers",
		deployed: "https://www.taxy.io/answers",
		status: "Production",
		featured: true,
	},
];

export const skills: SkillGroup[] = [
	{
		category: "Frontend & Mobile",
		items: [
			"React",
			"React Native",
			"Next.js",
			"Vue.js",
			"Flutter",
			"TypeScript",
			"JavaScript",
			"HTML/CSS",
			"Tailwind CSS",
		],
		level: 95,
	},
	{
		category: "Backend & AI",
		items: [
			"Python",
			"Node.js",
			"LangChain",
			"OpenAI",
			"RAG",
			"Vector DBs",
			"C#",
			"FastAPI",
		],
		level: 90,
	},
	{
		category: "DevOps & System",
		items: [
			"Linux Servers",
			"Docker",
			"Kubernetes",
			"NGINX",
			"CI/CD",
			"Low-level Programming",
		],
		level: 80,
	},
];

export const githubStats: GitHubStats = {
	totalStars: 0,
	totalForks: 0,
	followers: 0,
	contributions: 0,
	username: "mehdinourollah",
};
