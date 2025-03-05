import Link from "next/link"
import type React from "react"
import type { EventHandler, HTMLAttributeAnchorTarget } from "react"

type ActionCardContentProps = {
	iconLeft?: React.ReactNode
	title: React.ReactNode
	description?: React.ReactNode
	children?: React.ReactNode
	iconRight?: React.ReactNode
}

type ActionCardHrefProps = ActionCardContentProps & {
	href: string
	target?: HTMLAttributeAnchorTarget
}

type ActionCardButtonProps = ActionCardContentProps & {
	onClick: EventHandler<React.MouseEvent<HTMLButtonElement>>
}

type ActionCardProps = ActionCardHrefProps | ActionCardButtonProps

function ActionCardContent(props: ActionCardContentProps) {
	const { title, description, iconLeft, iconRight, children } = props
	return (
		<>
			<div className={"flex flex-row items-center gap-4"}>
				{iconLeft}
				<div
					className={
						"flex flex-col items-start justify-between gap-1"
					}
				>
					<p className={"font-bold"}>{title}</p>
					{typeof description === "string" ? (
						<p>{description}</p>
					) : (
						description
					)}
					{children}
				</div>
			</div>
			{iconRight}
		</>
	)
}

function ActionCardHref(props: ActionCardHrefProps) {
	const { target, href } = props
	return (
		<Link
			href={href}
			target={target}
			className={
				"flex w-[36rem] flex-row items-center justify-between rounded border p-4"
			}
		>
			<ActionCardContent {...props} />
		</Link>
	)
}

function ActionCardButton(props: ActionCardButtonProps) {
	const { onClick } = props
	return (
		<button
			onClick={onClick}
			className={
				"flex w-[36rem] flex-row items-center justify-between rounded border p-4"
			}
		>
			<ActionCardContent {...props} />
		</button>
	)
}

export default function ActionCard(props: ActionCardProps) {
	if ("href" in props) {
		return <ActionCardHref {...props}></ActionCardHref>
	} else if ("onClick" in props) {
		return <ActionCardButton {...props} />
	}
	return null
}
