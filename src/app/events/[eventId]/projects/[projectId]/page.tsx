import { Project, VCSProvider } from "@prisma/client"
import { notFound } from "next/navigation"

import ProjectViewPage from "@/components/pages/events/[eventId]/projects/[projectId]"

import type { Commit } from "@/util/app/commits"
import { getGithubRepositoryCommits } from "@/util/app/commits/github"
import db from "@/util/db"

type ProjectParams = {
	eventId?: string
	projectId?: string
}

type PageProps = {
	params: Promise<ProjectParams>
}

type CommitFn = (projectData: Project) => Promise<Commit[] | undefined>

const providerCommitFnMap: Record<VCSProvider, CommitFn> = {
	[VCSProvider.GitHub]: getGithubRepositoryCommits,
}

export default async function ProjectView(props: PageProps) {
	const { params } = props
	const { eventId, projectId } = await params

	if (
		!eventId ||
		typeof eventId !== "string" ||
		!projectId ||
		typeof projectId !== "string"
	) {
		notFound()
	}

	const projectData = await db.project.findFirst({
		where: {
			projectEventId: eventId,
			projectId: projectId,
		},
		include: {
			projectEvent: true
		}
	})

	if (!projectData) {
		notFound()
	}

	const mappedFn = providerCommitFnMap[projectData.projectVCSProvider]

	const [duplicateCount, projectCommits] = await Promise.all([
		db.project.count({
			where: {
				projectId: {
					not: projectId,
				},
				projectVCSId: projectData.projectVCSId,
			},
		}),
		mappedFn(projectData),
	])

	return (
		<ProjectViewPage
			projectData={projectData}
			projectCommits={projectCommits ?? []}
			projectVCSDuplicateCount={duplicateCount}
		/>
	)
}
