"use client"

import { Event } from "@prisma/client"
import { ChevronRight, Flag } from "lucide-react"
import { useEffect, useState } from "react"

import { fetchEventsFromIds } from "@/actions/events"

import ActionCard from "@/components/common/action-card"

import { useEventEditAccess } from "@/util/hooks/use-edit-access"

export default function EventsPage() {
	const { addAllowedEvent, allowedEvents, isLoading } = useEventEditAccess()

	// const [searchQuery, setSearchQuery] = useState("")
	const [eventData, setEventData] = useState<Event[]>([])

	const fetchEventData = async () => {
		const fetchedData = await fetchEventsFromIds(allowedEvents)

		setEventData(fetchedData)
	}

	useEffect(() => {
		fetchEventData()
	}, [allowedEvents])

	return (
		<div className={"flex h-screen w-screen items-center justify-center"}>
			<div className={"flex flex-col items-center gap-4"}>
				<h1 className={"text-5xl"}>Browse Events</h1>
				<hr className={"w-full"} />
				{eventData.map((eventData) => {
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
