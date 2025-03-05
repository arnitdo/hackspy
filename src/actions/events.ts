"use server"

import type { Event } from "@prisma/client"

import db from "@/util/db"

type CreateEventArgs = Omit<Event, "eventId">

export async function createEvent(args: CreateEventArgs) {
	return await db.event.create({
		data: { ...args, eventId: undefined },
	})
}

export async function updateEvent(args: Event) {
	return await db.event.update({
		where: {
			eventId: args.eventId,
		},
		data: {
			...args,
			eventId: undefined,
		},
	})
}

export async function fetchEventsFromIds(eventIds: string[]){
	return await db.event.findMany({
		where: {
			eventId: {
				in: eventIds
			}
		}
	})
}