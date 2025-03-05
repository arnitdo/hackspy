"use server"

import type { Project } from "@prisma/client"

import db from "@/util/db"

type CreateProjectArgs = Omit<Project, "projectId">

export async function createProject(args: CreateProjectArgs) {
	return await db.project.create({
		data: {
			...args,
			projectId: undefined,
			projectMetadata: args.projectMetadata ?? {},
		},
	})
}

export async function updateProject(args: Project) {
	return await db.project.update({
		where: {
			projectId: args.projectId,
		},
		data: {
			...args,
			projectId: undefined,
			projectEventId: undefined,
			projectVCSId: undefined,
			projectVCSProvider: undefined,
			projectMetadata: undefined,
		},
	})
}
