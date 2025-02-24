import { cn } from "@/lib/utils"
import type { ComponentProps } from "react"

import { Input } from "@/components/ui/input"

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
			<Input
				type={"number"}
				className={"w-[8ch]"}
				value={valueHours}
				onChange={(e) => {
					const newDateTime = generateDateTime({
						hours: e.target.value.toString().padStart(2, "0"),
					})
					if (newDateTime.toString() === INVALID_DATE_STRING) {
						props.onValueChange?.(null)
						return
					}
					props.onValueChange?.(newDateTime)
				}}
				min={0}
				max={23}
			/>
			<Input
				type={"number"}
				className={"w-[8ch]"}
				value={valueMinutes}
				onChange={(e) => {
					const newDateTime = generateDateTime({
						minutes: e.target.value.toString().padStart(2, "0"),
					})
					if (newDateTime.toString() === INVALID_DATE_STRING) {
						props.onValueChange?.(null)
						return
					}
					props.onValueChange?.(newDateTime)
				}}
				min={0}
				max={59}
			/>
			<Input
				type={"number"}
				className={"w-[8ch]"}
				value={valueSeconds}
				onChange={(e) => {
					const newDateTime = generateDateTime({
						seconds: e.target.value.toString().padStart(2, "0"),
					})
					if (newDateTime.toString() === INVALID_DATE_STRING) {
						props.onValueChange?.(null)
						return
					}
					props.onValueChange?.(newDateTime)
				}}
				min={0}
				max={59}
			/>
		</div>
	)
}
