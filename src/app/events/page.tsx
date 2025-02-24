"use server"

import EventsPage from "@/components/pages/events"

import db from "@/util/db"

export default async function Events() {
	const publicEvents = await db.event.findMany({
		where: {
			eventVisibilityPublic: true,
			eventEndTimestamp: {
				gte: new Date(),
			},
		},
		orderBy: {
			eventStartTimestamp: "asc",
		},
	})

	return <EventsPage events={publicEvents} />
}
