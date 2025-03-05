"use client"

import EventForm from "../event-form"
import type { Event } from "@prisma/client"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

import { useEventEditAccess } from "@/util/hooks/use-edit-access"

type EventPageProps = {
	eventData: Event
}

export default function EventPage(props: EventPageProps) {
	const { eventData } = props

	const { allowedEvents, isLoading } = useEventEditAccess()

	const router = useRouter()

	useEffect(() => {
		if (!isLoading && !allowedEvents.includes(eventData.eventId)) {
			router.push("/")
		}
	}, [])
	return (
		<div className={"flex h-screen w-screen items-center justify-center"}>
			<div className={"flex flex-col items-center gap-4"}>
				<h1 className={"text-5xl"}>{eventData.eventName}</h1>
				<p>
					Save the link to this page to edit and view event
					submissions. The event will only be editable on <b>this</b>{" "}
					device.
				</p>
				<hr className={"w-full"} />
				<EventForm eventData={eventData} />
			</div>
		</div>
	)
}
