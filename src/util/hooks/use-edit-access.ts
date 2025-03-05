"use client"

import { useEffect, useState } from "react"

const EVENT_EDIT_KEY = "hackspy-events-edit"

export function useEventEditAccess() {
	const [isLoading, setIsLoading] = useState(true)
	const [allowedEvents, setAllowedEvents] = useState<string[]>([])

	useEffect(() => {
		const lsValue = localStorage.getItem(EVENT_EDIT_KEY) ?? "[]"
		try {
			const parsedValue = JSON.parse(lsValue)
			if (!Array.isArray(parsedValue)) {
				return
			}
			for (const eventId of parsedValue) {
				if (typeof eventId !== "string") {
					return
				}
			}
			setAllowedEvents(Array.from(new Set(parsedValue)))
			setIsLoading(false)
		} catch (e) {
			console.error(e)
			setAllowedEvents([])
			setIsLoading(false)
		}
	}, [])

	const addAllowedEvent = (eventId: string) => {
		const updatedEvents = Array.from(new Set([...allowedEvents, eventId]))
		setIsLoading(() => true)
		setAllowedEvents(updatedEvents)
		setIsLoading(() => false)
		localStorage.setItem(EVENT_EDIT_KEY, JSON.stringify(updatedEvents))
	}

	return { isLoading, allowedEvents, addAllowedEvent }
}
