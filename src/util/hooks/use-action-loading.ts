"use client"

import { type Dispatch, type SetStateAction, useState } from "react"

type UseAsyncActionLoadinArgs<ArgT, ReturnT> = {
	defaultLoading?: boolean
	actionFn: (actionArgs: ArgT) => Promise<ReturnT>
	onError?: (err: Error) => never
}
type UseSyncActionLoadingArgs<ArgT, ReturnT> = {
	defaultLoading?: boolean
	actionFn: (actionArgs: ArgT) => ReturnT
	onError?: (err: Error) => never
}

type UseAsyncActionLoadingRet<ArgT, ReturnT> = {
	isLoading: boolean
	setIsLoading: Dispatch<SetStateAction<boolean>>
	callAction: (args: ArgT) => Promise<ReturnT | undefined>
}

type UseSyncActionLoadingRet<ArgT, ReturnT> = {
	isLoading: boolean
	setIsLoading: Dispatch<SetStateAction<boolean>>
	callAction: (args: ArgT) => ReturnT | undefined
}

export function useAsyncActionLoading<ArgT, ReturnT>(
	args: UseAsyncActionLoadinArgs<ArgT, ReturnT>,
): UseAsyncActionLoadingRet<ArgT, ReturnT> {
	const { actionFn, defaultLoading = false, onError } = args
	const [isLoading, setIsLoading] = useState<boolean>(defaultLoading)

	const retFn = async (args: ArgT) => {
		setIsLoading(true)
		try {
			const actionRet = await actionFn(args)
			setIsLoading(false)
			return actionRet
		} catch (e) {
			setIsLoading(false)
			onError?.(e as Error)
		}
	}

	return {
		isLoading: isLoading,
		setIsLoading: setIsLoading,
		callAction: retFn,
	}
}

export function useSyncActionLoading<ArgT, ReturnT>(
	args: UseSyncActionLoadingArgs<ArgT, ReturnT>,
): UseSyncActionLoadingRet<ArgT, ReturnT> {
	const { actionFn, defaultLoading = false, onError } = args
	const [isLoading, setIsLoading] = useState<boolean>(defaultLoading)

	const retFn = (args: ArgT) => {
		setIsLoading(true)
		try {
			const actionRet = actionFn(args)
			setIsLoading(false)
			return actionRet
		} catch (e) {
			setIsLoading(false)
			onError?.(e as Error)
		}
	}

	return {
		isLoading: isLoading,
		setIsLoading: setIsLoading,
		callAction: retFn,
	}
}
