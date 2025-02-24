"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import type { Event } from "@prisma/client"
import { useForm } from "react-hook-form"
import type { z } from "zod"

import { createEvent, updateEvent } from "@/actions/events"

import { DateTimePicker } from "@/components/common/date-picker"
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

	const { callAction, isLoading } = useAsyncActionLoading({
		actionFn: eventData ? createEvent : updateEvent,
	})

	const onSubmit = async (eventData: z.infer<typeof EventSchema>) => {
		await callAction({
			...eventData,
			eventId: eventData.eventId!,
			eventDescription: eventData.eventDescription ?? null,
			eventVisibilityPublic: eventData.eventVisibilityPublic === "true",
		})
	}

	return (
		<form
			className={"flex flex-col gap-4"}
			onSubmit={eventForm.handleSubmit(onSubmit)}
		>
			<Form {...eventForm}>
				<div className={"flex flex-row gap-4"}>
					<div className={"flex flex-col"}>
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
							name={"eventDescription"}
							render={({ field }) => (
								<FormItem
									className={"flex flex-grow flex-col gap-2"}
								>
									<FormLabel>Description</FormLabel>
									<FormControl>
										<Textarea
											{...field}
											className={"w-96 flex-grow"}
										/>
									</FormControl>
									<FormDescription />
									<FormMessage />
								</FormItem>
							)}
						/>
					</div>
					<div className={"flex flex-col"}>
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
				</div>
				<div className={"flex flex-grow flex-row justify-end"}>
					<Button disabled={isLoading}>
						<Loading isLoading={isLoading} />{" "}
						{eventData ? "Create Event" : "Update Event"}
					</Button>
				</div>
			</Form>
		</form>
	)
}
