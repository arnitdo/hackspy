"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import type { Event } from "@prisma/client"
import { ClipboardIcon } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import type { z } from "zod"

import { createEvent, updateEvent } from "@/actions/events"

import { DateTimePicker } from "@/components/common/date-time-picker"
import Loading from "@/components/common/loading"
import { Button } from "@/components/ui/button"
import {
	Form,
	FormControl,
	FormDescription,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

import { useAsyncActionLoading } from "@/util/hooks/use-action-loading"
import { useEventEditAccess } from "@/util/hooks/use-edit-access"
import { EventSchema } from "@/util/schemas/new-event"

type EventFormProps = {
	eventData?: Event
}

export default function EventForm(props: EventFormProps) {
	const { eventData } = props

	const eventForm = useForm({
		resolver: zodResolver(EventSchema),
		defaultValues: eventData
			? {
					...eventData,
					eventDescription: eventData.eventDescription ?? undefined,
					eventVisibilityPublic:
						eventData.eventVisibilityPublic.toString(),
				}
			: {
					eventId: undefined,
					eventName: "",
					eventDescription: undefined,
					eventVisibilityPublic: "false",
					eventStartTimestamp: new Date(),
					eventEndTimestamp: new Date(),
				},
	})

	const router = useRouter()

	const { callAction, isLoading } = useAsyncActionLoading({
		actionFn: eventData ? updateEvent : createEvent,
	})

	const { addAllowedEvent } = useEventEditAccess()

	const onSubmit = async (formEventData: z.infer<typeof EventSchema>) => {
		const eventResp = await callAction({
			...formEventData,
			eventId: formEventData.eventId!,
			eventDescription: formEventData.eventDescription ?? null,
			eventVisibilityPublic:
				formEventData.eventVisibilityPublic === "true",
		})

		if (eventResp) {
			const { eventId } = eventResp
			addAllowedEvent(eventId)
			setTimeout(() => {
				router.push(`/events/${eventId}`)
			}, 1000)
		}
	}

	return (
		<form
			onSubmit={eventForm.handleSubmit(onSubmit)}
			className={"flex flex-col gap-4"}
		>
			<Form {...eventForm}>
				<div className={"grid grid-cols-2 gap-4"}>
					{eventData ? (
						<FormField
							control={eventForm.control}
							name={"eventId"}
							render={({ field }) => (
								<FormItem className={"col-span-2"}>
									<FormLabel>Event Code</FormLabel>
									<FormControl>
										<div className={"flex flex-row"}>
											<Input
												{...field}
												disabled
												className={"rounded-r-none"}
											/>
											<Button
												type={"button"}
												variant={"secondary"}
												className={"rounded-l-none"}
												onClick={() => {
													navigator.clipboard.writeText(
														eventData.eventId,
													)
												}}
											>
												<ClipboardIcon />
											</Button>
										</div>
									</FormControl>
									<FormDescription>
										Share this event code with participants
									</FormDescription>
									<FormMessage />
								</FormItem>
							)}
						/>
					) : null}
					<FormField
						control={eventForm.control}
						name={"eventName"}
						render={({ field }) => (
							<FormItem>
								<FormLabel>Name</FormLabel>
								<FormControl>
									<Input {...field} className={"w-96"} />
								</FormControl>
								<FormDescription />
								<FormMessage />
							</FormItem>
						)}
					/>
					<FormField
						control={eventForm.control}
						name={"eventVisibilityPublic"}
						render={({ field }) => (
							<FormItem>
								<FormLabel>Visibility</FormLabel>
								<FormControl>
									<Select
										{...field}
										value={field.value}
										onValueChange={(newValue) => {
											eventForm.setValue(
												"eventVisibilityPublic",
												newValue,
											)
										}}
									>
										<SelectTrigger className={"w-96"}>
											<SelectValue
												placeholder={
													"Select Visibility"
												}
											/>
										</SelectTrigger>
										<SelectContent>
											<SelectItem value={"true"}>
												Public
											</SelectItem>
											<SelectItem value={"false"}>
												Private
											</SelectItem>
										</SelectContent>
									</Select>
								</FormControl>
								<FormDescription />
								<FormMessage />
							</FormItem>
						)}
					/>
					<FormField
						control={eventForm.control}
						name={"eventDescription"}
						render={({ field }) => (
							<FormItem className={"row-span-2 flex flex-col"}>
								<FormLabel>Description</FormLabel>
								<FormControl>
									<Textarea
										{...field}
										cols={10}
										style={{ resize: "none" }}
										className={"w-96 flex-grow"}
									/>
								</FormControl>
								<FormDescription />
								<FormMessage />
							</FormItem>
						)}
					/>
					<FormField
						control={eventForm.control}
						name={"eventStartTimestamp"}
						render={({ field }) => (
							<FormItem>
								<FormLabel>Starts At</FormLabel>
								<FormControl>
									<DateTimePicker
										value={field.value}
										onValueChange={(newValue) => {
											if (newValue) {
												eventForm.setValue(
													"eventStartTimestamp",
													newValue,
												)
											}
										}}
									/>
								</FormControl>
								<FormDescription />
								<FormMessage />
							</FormItem>
						)}
					/>
					<FormField
						control={eventForm.control}
						name={"eventEndTimestamp"}
						render={({ field }) => (
							<FormItem>
								<FormLabel>Ends At</FormLabel>
								<FormControl>
									<DateTimePicker
										value={field.value}
										onValueChange={(newValue) => {
											if (newValue) {
												eventForm.setValue(
													"eventEndTimestamp",
													newValue,
												)
											}
										}}
									/>
								</FormControl>
								<FormDescription />
								<FormMessage />
							</FormItem>
						)}
					/>
				</div>
				<div
					className={
						"col-span-2 flex flex-grow flex-row justify-end gap-4"
					}
				>
					{eventData ? (
						<Link href={`/events/${eventData.eventId}/projects`}>
							<Button type={"button"}>View Projects</Button>
						</Link>
					) : null}
					<Button disabled={isLoading}>
						<Loading isLoading={isLoading} />{" "}
						{eventData ? "Update Event" : "Create Event"}
					</Button>
				</div>
			</Form>
		</form>
	)
}
