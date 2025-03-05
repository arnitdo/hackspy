import { notFound } from "next/navigation"

import EventPage from "@/components/pages/events/[eventId]"

import db from "@/util/db"

type Params = {
	eventId: string
}

type EventProps = {
	params: Promise<Params>
}

export default async function Event(props: EventProps) {
	const { params } = props
	const { eventId } = await params

	const eventData = await db.event.findFirst({
		where: {
			eventId: eventId,
		},
	})

	if (eventData === null) {
		notFound()
	}

	return <EventPage eventData={eventData} />
}
