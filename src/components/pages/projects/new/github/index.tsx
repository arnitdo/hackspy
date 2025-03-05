import ProjectGitHubForm from "@/components/pages/projects/new/github/project-github-form"

import type { GithubRepository } from "@/util/types/github"

type NewGithubProjectPageProps = {
	repos: GithubRepository[]
	installationId: string
}

export default function NewGithubProjectPage(props: NewGithubProjectPageProps) {
	return (
		<div className={"flex h-screen w-screen items-center justify-center"}>
			<div className={"flex flex-col items-center gap-4"}>
				<h1 className={"text-5xl"}>New Project (GitHub)</h1>
				<hr className={"w-full"} />
				<ProjectGitHubForm
					repos={props.repos}
					installationId={props.installationId}
				/>
			</div>
		</div>
	)
}
