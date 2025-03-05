import { type Project, VCSProvider } from "@prisma/client"
import { App } from "octokit"

import type { Commit } from "@/util/app/commits"
import type { GitHubProjectMetadata } from "@/util/types/github"

export async function getGithubRepositoryCommits(
	projectData: Project,
): Promise<Commit[] | undefined> {
	const { projectVCSId, projectVCSProvider, projectMetadata } = projectData

	if (projectVCSProvider !== VCSProvider.GitHub) {
		return undefined
	}

	const { installationId } = (projectMetadata ?? {}) as GitHubProjectMetadata

	if (!installationId) {
		return undefined
	}

	const octoApp = new App({
		appId: process.env.NEXT_PUBLIC_GITHUB_APP_CLIENT_ID!,
		privateKey: process.env.GITHUB_APP_PRIVATE_KEY!,
		log: {
			warn: console.warn,
			debug: console.debug,
			error: console.error,
			info: console.info,
		},
	})

	const installationApp = await octoApp.getInstallationOctokit(
		Number.parseInt(installationId),
	)

	const installationRepositories = await installationApp.paginate(
		`GET /installation/repositories`,
	)

	const targetRepository = installationRepositories.find(
		(installationRepo) => {
			return installationRepo.id.toString() === projectVCSId
		},
	)

	if (!targetRepository) {
		return undefined
	}

	const { owner, name } = targetRepository

	const allCommits = await installationApp.paginate(
		`GET /repos/{owner}/{repo}/commits`,
		{
			owner: owner.login,
			repo: name,
			per_page: 100,
		},
	)

	const mappedCommits = allCommits.map((commitData) => {
		return {
			commitId: commitData.sha,
			commitAuthor:
				commitData.commit.author?.email ??
				commitData.committer?.email ??
				"UNKNOWN",
			commitTimestamp: new Date(commitData.commit.author?.date ?? 0),
		} satisfies Commit
	})

	return mappedCommits
}
