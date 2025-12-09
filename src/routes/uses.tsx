import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";

export const Route = createFileRoute("/uses")({
	head: () => ({

		meta: [
			{
				title: "Uses - Tools & Technologies | Mehdi Nourollah",
			},
			{
				name: "description",
				content:
					"Complete list of tools, technologies, and gear I use as a Software Engineer. Including development tools, hardware, browser extensions, and productivity apps.",
			},
			{
				name: "keywords",
				content:
					"Developer Tools, Fullstack Development Tools, VSCode, React Tools, Python Tools, AI Tools, Development Setup, Programming Gear",
			},
			{
				property: "og:title",
				content: "Uses - Tools & Technologies | Mehdi Nourollah",
			},
			{
				property: "og:description",
				content:
					"Discover the tools, technologies, and gear used by a Software Engineer for scalable development.",
			},

			{
				property: "og:url",
				content: "https://mehdinourollah.com/uses",
			},
			{
				name: "twitter:title",
				content: "Developer Tools & Setup | Mehdi Nourollah",
			},
			{
				name: "twitter:description",
				content:
					"Complete setup and tools used for Software development by a Senior Engineer.",
			},
		],

		links: [
			{
				rel: "canonical",
				href: "https://mehdinourollah.com/uses",
			},
		],
	}),
	component: RouteComponent,
});

export type Gear = Array<{
	header: string;
	items: Array<{
		name: string;
		url: string;
	}>;
}>;

const gearsMap: Gear = [
	{
		header: "Gears",
		items: [
			{
				name: "Lenovo Ideapad 3 (Linux Omarchy flavor)",
				url: "https://www.lenovo.com/de/de/p/laptops/ideapad/ideapad-300/310-(15-inch)/88ip3000719",
			},
			{
				name: "Macbook Pro M3 Pro",
				url: "https://support.apple.com/en-us/117736",
			},
			{
				name: "Apple Watch Ultra 2",
				url: "https://www.apple.com/am/apple-watch-ultra-2/specs/",
			},
		],
	},
	{
		header: "Desktop Apps",
		items: [
			{
				name: "Visual Studio Code",
				url: "https://code.visualstudio.com/",
			},
			{
				name: "Zed",
				url: "https://zed.dev/",
			},
			{
				name: "Google Chrome",
				url: "https://www.google.com/chrome/",
			},
			{
				name: "Firefox",
				url: "https://www.mozilla.org/en-US/firefox/developer/",
			},
			{
				name: "Postman",
				url: "https://www.postman.com/",
			},
			{
				name: "Figma",
				url: "https://www.figma.com/",
			},
			{
				name: "Slack",
				url: "https://slack.com/intl/en-in",
			},
			{
				name: "Spotify",
				url: "https://open.spotify.com",
			},
			{
				name: "Proton VPN",
				url: "https://protonvpn.com/download",
			},
		],
	},
	{
		header: "Mobile Apps",
		items: [
			{
				name: "Cromite - Privacy enabled chrome",
				url: "https://github.com/uazo/cromite",
			},
			{
				name: "Discord",
				url: "https://play.google.com/store/apps/details?id=com.discord&hl=en&gl=US",
			},
			{
				name: "Reddit",
				url: "https://play.google.com/store/apps/details?id=com.reddit.frontpage&hl=en&gl=US",
			},
			{
				name: "Adobe Scan",
				url: "https://play.google.com/store/apps/details?id=com.adobe.scan.android&hl=en&gl=US",
			},
			{
				name: "Proton VPN",
				url: "https://protonvpn.com/download",
			},
			{
				name: "Proton Mail",
				url: "https://proton.me/mail",
			},
			{
				name: "Apple Music",
				url: "https://play.google.com/store/apps/details?id=com.apple.android.music&hl=en-IN",
			},
			{
				name: "Sunoh Music",
				url: "https://sunoh.online/",
			},
			{
				name: "Stremio",
				url: "https://www.stremio.com/",
			},

			{
				name: "Strava",
				url: "https://play.google.com/store/apps/details?id=com.strava&hl=en-IN",
			},
		],
	},
	{
		header: "Learning",
		items: [
			{
				name: "Langchain",
				url: "https://academy.langchain.com/",
			},
			{
				name: "React Native",
				url: "https://www.udemy.com/course/react-native-the-practical-guide/?srsltid=AfmBOoo0jJgUrvTERAqH5g0-Zjhiw8OsdK8I6FuP08Gqkt4ufCCKnf2H",
			},
			{
				name: "Next.js",
				url:"https://nextjs.org/learn"
			}
		],
	},
	{
		header: "Entertainment",
		items: [
			{
				name: "Dota2",
				url: "https://www.dota2.com/",
			},
			{
				name:"Electric Guitars",
				url:"https://open.spotify.com/artist/2ye2Wgw4gimLv2eAKyk1NB?si=53d80d32895e4fbe"
			}
		],
		
	},
];

function RouteComponent() {
	return (
		<div className="min-h-screen bg-black text-white font-['JetBrains_Mono']">
			<div className="px-6 py-16 max-w-3xl mx-auto">
				<div className="space-y-12">
					{/* Header */}
					<div className="space-y-4">
						<h1 className="text-3xl sm:text-4xl font-light tracking-tighter bg-gradient-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent leading-[1.1] font-['JetBrains_Mono']">
							Uses
						</h1>
						<p className="text-base text-zinc-300 leading-relaxed max-w-xl font-['Geist'] tracking-tight">
							Here's a list of tools, apps, and gear I use daily to build
							software and stay productive.
						</p>
					</div>

					{/* Gear Sections */}
					<div className="space-y-12">
						{gearsMap.map((section) => (
							<div key={section.header} className="space-y-6">
								<h2 className="text-xl font-medium text-zinc-50 tracking-tight font-['Geist']">
									{section.header}
								</h2>
								<div className="space-y-2">
									{section.items.map((item) => (
										<a
											key={item.name}
											href={item.url}
											target="_blank"
											rel="noopener noreferrer"
											className="group flex items-center justify-between py-3 hover:text-zinc-300 transition-colors duration-200"
										>
											<span className="text-sm text-zinc-300 group-hover:text-zinc-200 font-['Geist']">
												{item.name}
											</span>
											<ExternalLink
												size={14}
												className="text-zinc-400 group-hover:text-zinc-300 transition-colors duration-200"
											/>
										</a>
									))}
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}
