export default function ProjectDonePage() {
	return (
		<div className={"flex h-screen w-screen items-center justify-center"}>
			<div className={"flex flex-col items-center gap-4"}>
				<h1 className={"text-5xl"}>All Done</h1>
				<p>
					You can close this tab, all commits and pushes made to your
					repository will be tracked
				</p>
			</div>
		</div>
	)
}
