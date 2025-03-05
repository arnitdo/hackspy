import { ChevronRight, Github } from "lucide-react"

import ActionCard from "@/components/common/action-card"

export default function NewProjectPage() {
	return (
		<div className={"flex h-screen w-screen items-center justify-center"}>
			<div className={"flex flex-col items-center gap-4"}>
				<h1 className={"text-5xl"}>Submit a Project</h1>
				<hr className={"w-full"} />
				<ActionCard
					iconLeft={<Github className={"m-2 size-8"} />}
					iconRight={<ChevronRight className={"m-2 size-8"} />}
					title={"GitHub Repository"}
					description={
						<ul className={"ml-4 list-disc"}>
							<li>Install the Hackspy app on your repository</li>
							<li>
								If it is already installed, configure and add
								access to your submission repository
							</li>
						</ul>
					}
					href={process.env.NEXT_PUBLIC_GITHUB_APP_URL!}
				/>
			</div>
		</div>
	)
}
