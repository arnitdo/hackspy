"use server"

import { notFound } from "next/navigation"
import { App } from "octokit"

import NewGithubProjectPage from "@/components/pages/projects/new/github"

import type { GithubRepository } from "@/util/types/github"

type GithubOAuthSearchParams = {
	code?: string
	installation_id?: string
}

type NewGithubProjectPageProps = {
	searchParams: Promise<GithubOAuthSearchParams>
}

export default async function NewGithubProject(
	props: NewGithubProjectPageProps,
) {
	const { searchParams } = props
	const { code, installation_id } = await searchParams

	if (!code || !installation_id) {
		notFound()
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
		Number.parseInt(installation_id),
	)

	const installationRepos = (await installationApp.paginate(
		`GET /installation/repositories`,
	)) as GithubRepository[]

	return (
		<NewGithubProjectPage
			installationId={installation_id}
			repos={installationRepos}
		/>
	)
}
