"use server"

import type { Event } from "@prisma/client"

import db from "@/util/db"

type CreateEventArgs = Omit<Event, "eventId">

export async function createEvent(args: CreateEventArgs) {
	return db.event.create({
		data: args,
	})
}

export async function updateEvent(args: Event) {
	return db.event.update({
		where: {
			eventId: args.eventId,
		},
		data: args,
	})
}
