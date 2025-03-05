import { cn } from "@/lib/utils"
import type { ComponentProps } from "react"

import { Input } from "@/components/ui/input"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select"

import { extractDateTimeComponents } from "@/util/datetime"

const INVALID_DATE_STRING = "Invalid Date"

type DateTimePickerProps = Omit<ComponentProps<"input">, "value"> & {
	value: Date
	onValueChange?: (newValue: Date | null) => void
	layout?: "vertical" | "horizontal"
}

type DateTimeComponents = ReturnType<typeof extractDateTimeComponents>

export function DateTimePicker(props: DateTimePickerProps) {
	const { value, layout = "horizontal" } = props

	const layoutClassname = layout === "horizontal" ? "flex-row" : "flex-col"

	const valueComponents = extractDateTimeComponents(value)

	const {
		year: valueYear,
		month: valueMonth,
		date: valueDate,
		hours: valueHours,
		minutes: valueMinutes,
		seconds: valueSeconds,
	} = valueComponents

	const fmtDateValue = `${valueYear}-${valueMonth}-${valueDate}`

	const generateDateTime = (
		dateTimeComponents: Partial<DateTimeComponents>,
	) => {
		const mergedComponents = {
			...valueComponents,
			...dateTimeComponents,
		}

		const {
			year: newYear,
			month: newMonth,
			date: newDate,
			hours: newHours,
			minutes: newMinutes,
			seconds: newSeconds,
		} = mergedComponents

		const generatedDate = new Date(
			`${newYear}-${newMonth}-${newDate}T${newHours}:${newMinutes}:${newSeconds}.000`,
		)

		return generatedDate
	}

	const handleNewYYYYMMDD = (newDateStr: string) => {
		const newDate = new Date(newDateStr)
		if (newDate.toString() === INVALID_DATE_STRING) {
			props.onValueChange?.(null)
			return
		}

		const { year, month, date } = extractDateTimeComponents(newDate)

		const newMergedDate = generateDateTime({
			year: year,
			month: month,
			date: date,
		})
		props.onValueChange?.(newMergedDate)
	}

	return (
		<div className={cn("flex gap-1", layoutClassname)}>
			<Input
				type={"date"}
				value={fmtDateValue}
				onChange={(e) => {
					handleNewYYYYMMDD(e.target.value)
				}}
			/>
			<Select
				value={valueHours}
				onValueChange={(newValue) => {
					const newDateTime = generateDateTime({
						hours: newValue.padStart(2, "0"),
					})
					if (newDateTime.toString() === INVALID_DATE_STRING) {
						props.onValueChange?.(null)
						return
					}
					props.onValueChange?.(newDateTime)
				}}
			>
				<SelectTrigger className={""}>
					<SelectValue />
				</SelectTrigger>
				<SelectContent>
					{Array(24)
						.fill(undefined)
						.map((_elem, idx) => {
							return idx.toString().padStart(2, "0")
						})
						.map((hour) => {
							return (
								<SelectItem key={hour} value={hour}>
									{hour}
								</SelectItem>
							)
						})}
				</SelectContent>
			</Select>
			<Select
				value={valueMinutes}
				onValueChange={(newValue) => {
					const newDateTime = generateDateTime({
						minutes: newValue.padStart(2, "0"),
					})
					if (newDateTime.toString() === INVALID_DATE_STRING) {
						props.onValueChange?.(null)
						return
					}
					props.onValueChange?.(newDateTime)
				}}
			>
				<SelectTrigger className={""}>
					<SelectValue />
				</SelectTrigger>
				<SelectContent>
					{Array(60)
						.fill(undefined)
						.map((_elem, idx) => {
							return idx.toString().padStart(2, "0")
						})
						.map((minute) => {
							return (
								<SelectItem key={minute} value={minute}>
									{minute}
								</SelectItem>
							)
						})}
				</SelectContent>
			</Select>
			<Select
				value={valueSeconds}
				onValueChange={(newValue) => {
					const newDateTime = generateDateTime({
						seconds: newValue.padStart(2, "0"),
					})
					if (newDateTime.toString() === INVALID_DATE_STRING) {
						props.onValueChange?.(null)
						return
					}
					props.onValueChange?.(newDateTime)
				}}
			>
				<SelectTrigger className={""}>
					<SelectValue />
				</SelectTrigger>
				<SelectContent>
					{Array(60)
						.fill(undefined)
						.map((_elem, idx) => {
							return idx.toString().padStart(2, "0")
						})
						.map((second) => {
							return (
								<SelectItem key={second} value={second}>
									{second}
								</SelectItem>
							)
						})}
				</SelectContent>
			</Select>
		</div>
	)
}
