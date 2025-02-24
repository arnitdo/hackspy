import { cn } from "@/lib/utils"
import { Loader2 } from "lucide-react"

type LoadingProps = {
	isLoading?: boolean
	className?: string
}

export default function Loading(props: LoadingProps) {
	if (props.isLoading !== true) {
		return null
	}

	return <Loader2 className={cn("animate-spin", props.className)} />
}
