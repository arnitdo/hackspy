import { VCSProvider } from "@prisma/client"
import { z } from "zod"

export const ProjectGitHubSchema = z.object({
	projectName: z.string().nonempty(),
	projectVCSProvider: z.enum([VCSProvider.GitHub]),
	projectVCSId: z.string().nonempty(),
	projectEventId: z.string().nonempty(),
	projectInstallationId: z.string().nonempty(),
})
