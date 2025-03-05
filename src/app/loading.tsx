import Loading from "@/components/common/loading"

export default function LoadingPage() {
	return (
		<div className={"flex h-screen w-screen items-center justify-center"}>
			<Loading isLoading={true} />
		</div>
	)
}
