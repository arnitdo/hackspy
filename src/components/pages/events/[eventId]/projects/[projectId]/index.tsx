import type { Event, Project } from "@prisma/client"
import { GitCommit } from "lucide-react"

import ActionCard from "@/components/common/action-card"

import type { Commit } from "@/util/app/commits"

type ProjectViewPageProps = {
	projectData: Project & {
		projectEvent: Event
	}
	projectCommits: Commit[]
	projectVCSDuplicateCount: number
}

export default function ProjectViewPage(props: ProjectViewPageProps) {
	const { projectData, projectCommits, projectVCSDuplicateCount } = props

	const commitAuthorSet = new Set<string>()

	const commitTimestamps = new Array<number>()

	for (const projectCommit of projectCommits) {
		commitAuthorSet.add(projectCommit.commitAuthor)
		commitTimestamps.push(projectCommit.commitTimestamp.getTime())
	}

	commitTimestamps.sort()

	let largestCommitDelta = 0
	if (commitTimestamps.length > 1) {
		largestCommitDelta = commitTimestamps.reduce(
			(prev, _ignore_curr, currIdx) => {
				if (currIdx === commitTimestamps.length - 1) {
					return prev
				}
				const currDelta =
					commitTimestamps[currIdx + 1] - commitTimestamps[currIdx]
				return currDelta > prev ? currDelta : prev
			},
			largestCommitDelta,
		)
	}

	const eventStartTimestamp =
		projectData.projectEvent.eventStartTimestamp.getTime()
	const eventEndTimestamp =
		projectData.projectEvent.eventEndTimestamp.getTime()

	const [beforeStartCounts, afterEndCounts] = commitTimestamps.reduce(
		([prevBefore, prevAfter], commitTime) => {
			if (commitTime < eventStartTimestamp) {
				return [prevBefore + 1, prevAfter]
			} else if (commitTime > eventEndTimestamp) {
				return [prevBefore, prevAfter + 1]
			}
			return [prevBefore, prevAfter]
		},
		[0, 0] as [number, number],
	)

	const commitAuthorArr = Array.from(commitAuthorSet)

	return (
		<div
			className={
				"flex min-h-screen w-screen items-center justify-center py-32"
			}
		>
			<div className={"flex flex-col items-center gap-4"}>
				<h1 className={"text-5xl"}>{projectData.projectName}</h1>
				<hr className={"w-full"} />
				<div className={"grid grid-cols-2 gap-4"}>
					<div
						className={
							"flex max-w-64 flex-col items-center justify-between gap-2 rounded border p-2"
						}
					>
						<b>Duplicates</b>
						<p>
							This project has been submitted in{" "}
							<b>{projectVCSDuplicateCount}</b> other projects /
							events
						</p>
					</div>
					<div
						className={
							"flex max-w-64 flex-col items-center justify-between gap-2 rounded border p-2"
						}
					>
						<b>Stats</b>
						<p>
							Total <b>{commitAuthorArr.length}</b> authors with a
							total of <b>{projectCommits.length}</b> commits
						</p>
					</div>
					<div
						className={
							"flex max-w-64 flex-col items-center justify-between gap-2 rounded border p-2"
						}
					>
						<b>Early Commits</b>
						<p>{beforeStartCounts}</p>
					</div>
					<div
						className={
							"flex max-w-64 flex-col items-center justify-between gap-2 rounded border p-2"
						}
					>
						<b>Late Commits</b>
						<p>{afterEndCounts}</p>
					</div>
					<div
						className={
							"flex max-w-64 flex-col items-center justify-between gap-2 rounded border p-2"
						}
					>
						<b>Commit Difference</b>
						<p>
							{largestCommitDelta !== 0 ? (
								<>
									Maximum commit difference of{" "}
									{Math.round(
										largestCommitDelta / (60 * 1000),
									)}{" "}
									minutes
								</>
							) : (
								<>Could not calculate commit difference</>
							)}
						</p>
					</div>
					<div
						className={
							"flex max-w-64 flex-col items-center justify-between gap-2 rounded border p-2"
						}
					>
						<b>Commit Authors</b>
						{commitAuthorArr.map((commitAuthor) => {
							return (
								<div
									key={commitAuthor}
									className={"flex-grow p-2"}
								>
									{commitAuthor}
								</div>
							)
						})}
					</div>
				</div>
				<hr className={"w-full"} />
				{!projectCommits.length ? "No Commits" : null}
				{projectCommits.map((projectCommit) => {
					return (
						<ActionCard
							key={projectCommit.commitId}
							title={projectCommit.commitId}
							description={`${projectCommit.commitAuthor} at ${projectCommit.commitTimestamp.toLocaleString()}`}
							href={""}
							iconLeft={<GitCommit className={"m-2 size-8"} />}
						/>
					)
				})}
			</div>
		</div>
	)
}
