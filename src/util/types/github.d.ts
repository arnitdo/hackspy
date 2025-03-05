import type { Endpoints } from "@octokit/types"

export type GithubRepository =
	Endpoints["GET /installation/repositories"]["response"]["data"]["repositories"][number]

export type GitHubProjectMetadata = {
	installationId: string
}
