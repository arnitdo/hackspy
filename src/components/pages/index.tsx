import { ChevronRight, Flag, FolderGit2, LayoutDashboard } from "lucide-react"

import ActionCard from "@/components/common/action-card"

export default function HomePage() {
	return (
		<div className={"flex h-screen flex-col items-center justify-center"}>
			<div className={"flex flex-col items-center justify-between gap-4"}>
				<h1 className={"text-5xl"}>Welcome to HackSpy</h1>
				<div className={"flex flex-col items-center gap-2"}>
					<ActionCard
						href={"/projects/new"}
						iconLeft={<FolderGit2 className={"m-2 size-8"} />}
						iconRight={<ChevronRight className={"m-2 size-8"} />}
						title={"Submit a Project"}
						description={
							"A submission that automatically tracks your commits"
						}
					/>
					<div
						className={
							"flex min-w-[36rem] flex-row items-center gap-2"
						}
					>
						<hr className={"flex-grow"}></hr>
						OR
						<hr className={"flex-grow"}></hr>
					</div>
					<ActionCard
						href={"/events/new"}
						iconLeft={<Flag className={"m-2 size-8"} />}
						iconRight={<ChevronRight className={"m-2 size-8"} />}
						title={"Host an Event"}
						description={
							"Track participant submissions and project commits"
						}
					/>
					<div
						className={
							"flex min-w-[36rem] flex-row items-center gap-2"
						}
					>
						<hr className={"flex-grow"}></hr>
						OR
						<hr className={"flex-grow"}></hr>
					</div>
					<ActionCard
						href={"/events"}
						iconLeft={<LayoutDashboard className={"m-2 size-8"} />}
						iconRight={<ChevronRight className={"m-2 size-8"} />}
						title={"Browse your Events"}
						description={"Browse events setup that you've setup"}
					/>
				</div>
			</div>
		</div>
	)
}
