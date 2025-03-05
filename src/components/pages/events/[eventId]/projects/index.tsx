"use client"

import { Event, Project, VCSProvider } from "@prisma/client"
import { ChevronRight, Github } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

import ActionCard from "@/components/common/action-card"

import { useEventEditAccess } from "@/util/hooks/use-edit-access"

const projectIconMap: Record<VCSProvider, React.ReactNode> = {
	[VCSProvider.GitHub]: <Github className={"m-2 size-8"} />,
}

type EventProjectsPageProps = {
	eventData: Event & {
		eventProjects: Project[]
	}
}

export default function EventsProjectsPage(props: EventProjectsPageProps) {
	const { eventData } = props
	const { eventProjects } = eventData

	const { allowedEvents, isLoading } = useEventEditAccess()

	const router = useRouter()

	useEffect(() => {
		if (!isLoading && !allowedEvents.includes(eventData.eventId)) {
			router.push("/")
		}
	}, [])

	return (
		<div
			className={
				"flex min-h-screen w-screen items-center justify-center py-32"
			}
		>
			<div className={"flex flex-col items-center gap-4"}>
				<h1 className={"text-5xl"}>{eventData.eventName} Projects</h1>
				<hr className={"w-full"} />
				{!eventProjects.length ? "No Projects" : null}
				{eventProjects.map((eventProject) => {
					return (
						<ActionCard
							key={eventProject.projectId}
							title={eventProject.projectName}
							href={`/events/${eventData.eventId}/projects/${eventProject.projectId}`}
							iconLeft={
								projectIconMap[eventProject.projectVCSProvider]
							}
							iconRight={
								<ChevronRight className={"m-2 size-8"} />
							}
						></ActionCard>
					)
				})}
			</div>
		</div>
	)
}
