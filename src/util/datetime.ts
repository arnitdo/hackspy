export function extractDateTimeComponents(dateTimeValue: Date) {
	const dateData = {
		year: dateTimeValue.getFullYear().toString().padStart(4, "0"),
		month: (dateTimeValue.getMonth() + 1).toString().padStart(2, "0"),
		date: dateTimeValue.getDate().toString().padStart(2, "0"),
		hours: dateTimeValue.getHours().toString().padStart(2, "0"),
		minutes: dateTimeValue.getMinutes().toString().padStart(2, "0"),
		seconds: dateTimeValue.getSeconds().toString().padStart(2, "0"),
	}

	return dateData
}
