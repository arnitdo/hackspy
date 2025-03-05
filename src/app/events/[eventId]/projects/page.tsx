import { notFound } from "next/navigation"

import EventsProjectsPage from "@/components/pages/events/[eventId]/projects"

import db from "@/util/db"

type ProjectsParams = {
	eventId?: string
}

type PageProps = {
	params: Promise<ProjectsParams>
}

export default async function Projects(props: PageProps) {
	const { params } = props

	const { eventId } = await params

	if (!eventId) {
		notFound()
	}

	const eventData = await db.event.findFirst({
		where: {
			eventId: eventId,
		},
		include: {
			eventProjects: true,
		},
	})

	if (!eventData) {
		notFound()
	}

	return <EventsProjectsPage eventData={eventData} />
}
