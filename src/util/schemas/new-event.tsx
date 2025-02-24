import { z } from "zod"

export const EventSchema = z.object({
	eventId: z.string().optional(),
	eventName: z.string().nonempty(),
	eventDescription: z.string().optional(),
	eventVisibilityPublic: z.string().default("false"),
	eventStartTimestamp: z.date(),
	eventEndTimestamp: z.date(),
})
