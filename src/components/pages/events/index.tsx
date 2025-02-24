"use client"

import type { Event } from "@prisma/client"
import { ChevronRight, Flag } from "lucide-react"
import { useState } from "react"

import ActionCard from "@/components/common/action-card"

type EventsPageProps = {
	events: Event[]
}

export default function EventsPage(props: EventsPageProps) {
	const { events } = props

	const [searchQuery, setSearchQuery] = useState("")

	return (
		<div className={"flex h-screen w-screen items-center justify-center"}>
			<div className={"flex flex-col items-center gap-4"}>
				<h1 className={"text-5xl"}>Browse Events</h1>
				<hr className={"w-full"} />
				{events.map((eventData) => {
					const { eventStartTimestamp, eventEndTimestamp } = eventData
					const startDate = eventStartTimestamp.toLocaleDateString()
					const endDate = eventEndTimestamp.toLocaleDateString()

					const dateDescriptor =
						startDate === endDate
							? startDate
							: `${startDate} - ${endDate}`

					return (
						<ActionCard
							key={eventData.eventId}
							title={`${eventData.eventName} (${dateDescriptor})`}
							description={
								eventData.eventDescription ?? undefined
							}
							href={`/events/${eventData.eventId}`}
							iconLeft={<Flag className={"m-2 size-8"} />}
							iconRight={
								<ChevronRight className={"m-2 size-8"} />
							}
						/>
					)
				})}
			</div>
		</div>
	)
}
