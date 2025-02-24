import EventForm from "@/components/pages/events/event-form"

export default function NewEventPage() {
	return (
		<div className={"flex h-screen w-screen items-center justify-center"}>
			<div className={"flex flex-col items-center gap-4"}>
				<h1 className={"text-5xl"}>Host an Event</h1>
				<hr className={"w-full"} />
				<EventForm />
			</div>
		</div>
	)
}
