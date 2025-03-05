"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { type Project, VCSProvider } from "@prisma/client"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import type { z } from "zod"

import { createProject, updateProject } from "@/actions/projects"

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

import { useAsyncActionLoading } from "@/util/hooks/use-action-loading"
import { ProjectGitHubSchema } from "@/util/schemas/new-project-github"
import type {
	GitHubProjectMetadata,
	GithubRepository,
} from "@/util/types/github"

type ProjectGitHubFormProps = {
	repos: GithubRepository[]
	installationId: string
	projectData?: Project
}

export default function ProjectGitHubForm(props: ProjectGitHubFormProps) {
	const { repos, projectData: propProjectData, installationId } = props
	const projectGithubForm = useForm({
		resolver: zodResolver(ProjectGitHubSchema),
		defaultValues: {
			projectName: "",
			projectEventId: "",
			projectVCSId: "",
			projectVCSProvider: VCSProvider.GitHub,
			projectInstallationId:
				(
					propProjectData?.projectMetadata as
						| GitHubProjectMetadata
						| undefined
				)?.installationId ?? installationId,
		},
	})

	const router = useRouter()

	const { callAction, isLoading } = useAsyncActionLoading({
		actionFn: propProjectData ? updateProject : createProject,
	})

	const onSubmit = async (
		projectData: z.infer<typeof ProjectGitHubSchema>,
	) => {
		const projectDataWithoutInstallation = { ...projectData }
		// @ts-expect-error installationId is part of projectMetadata
		delete projectDataWithoutInstallation["projectInstallationId"]

		const actionResp = await callAction({
			...projectDataWithoutInstallation,
			projectId: propProjectData?.projectId ?? "",
			projectMetadata: {
				installationId: projectData.projectInstallationId,
			} satisfies GitHubProjectMetadata,
		})

		if (actionResp) {
			router.push("/projects/done")
		}
	}

	return (
		<form
			className={"flex flex-col gap-4"}
			onSubmit={projectGithubForm.handleSubmit(onSubmit, console.error)}
		>
			<Form {...projectGithubForm}>
				<div className={"flex flex-col"}>
					<FormField
						control={projectGithubForm.control}
						name={"projectName"}
						render={({ field }) => (
							<FormItem>
								<FormLabel>Name</FormLabel>
								<FormControl>
									<Input
										{...field}
										className={"w-96"}
										placeholder={"Name"}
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
						control={projectGithubForm.control}
						name={"projectVCSId"}
						render={({ field }) => (
							<FormItem>
								<FormLabel>Repository</FormLabel>
								<FormControl>
									<Select
										{...field}
										value={field.value}
										onValueChange={(newValue) => {
											projectGithubForm.setValue(
												"projectVCSId",
												newValue,
											)
										}}
									>
										<SelectTrigger className={"w-96"}>
											<SelectValue
												placeholder={
													"Select Repository"
												}
											/>
										</SelectTrigger>
										<SelectContent>
											{repos.map((repoData) => {
												return (
													<SelectItem
														key={repoData.id.toString()}
														value={repoData.id.toString()}
													>
														{repoData.full_name}
													</SelectItem>
												)
											})}
										</SelectContent>
									</Select>
								</FormControl>
								<FormDescription />
								<FormMessage />
							</FormItem>
						)}
					/>
					<div className={"flex flex-col"}>
						<FormField
							control={projectGithubForm.control}
							name={"projectEventId"}
							render={({ field }) => (
								<FormItem>
									<FormLabel>Event Code</FormLabel>
									<FormControl>
										<Input
											{...field}
											className={"w-96"}
											placeholder={
												"Get the Event Code from Organizers"
											}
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
						{propProjectData ? "Update Project" : "Create Project"}
					</Button>
				</div>
			</Form>
		</form>
	)
}
