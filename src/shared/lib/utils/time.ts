interface DateItem {
	year: number
	month: number
	day: number
	week: number
}

const getWeek = (year: number, month: number, day: number) => {
	const date = new Date(`${year}-${month}-${day}`)
	return date.getDay()
}

const getPreMonthDays = (year: number, month: number, day: number) => {
	const result: DateItem[] = []
	const firstDay = new Date(year, month - 1, day).getDay()
	if (firstDay !== 0) {
		const lastMonthDays = new Date(year, month - 1, 0).getDate()
		Array.from({ length: firstDay }, (_, i) => {
			const tempYear = month === 1 ? year - 1 : year
			const tempMonth = month === 1 ? 12 : month - 1
			const tempDays = lastMonthDays - i
			result.unshift({
				year: tempYear,
				month: tempMonth,
				day: tempDays,
				week: getWeek(tempYear, tempMonth, tempDays),
			})
		})
	}
	return result
}
const getNextMonthDays = (year: number, month: number) => {
	const result: DateItem[] = []
	const lastDay = new Date(year, month, 0).getDay()
	if (lastDay !== 6) {
		Array.from({ length: 6 - lastDay }, (_, i) => {
			const tempYear = month === 12 ? year + 1 : year
			const tempMonth = month === 12 ? 1 : month + 1
			const tempDays = i + 1
			result.push({
				year: tempYear,
				month: tempMonth,
				day: tempDays,
				week: getWeek(tempYear, tempMonth, tempDays),
			})
		})
	}
	return result
}
const getMonthDays = (year: number, month: number) => {
	const result: DateItem[] = []
	const days = new Date(year, month, 0).getDate()
	Array.from({ length: days }, (_, index) => {
		result.push({
			year,
			month,
			day: index + 1,
			week: getWeek(year, month, index + 1),
		})
	})
	return result
}

/** 获取当月日历 */
const getMonthData = (date?: Date | Omit<DateItem, 'week' | 'day'>) => {
	date = date || new Date()
	let year!: number
	let month!: number
	if (date instanceof Date) {
		year = date.getFullYear()
		month = date.getMonth() + 1
	} else {
		year = date.year
		month = date.month
	}
	const preMonthDays = getPreMonthDays(year, month, 1)
	const monthDays = getMonthDays(year, month)
	const nextMonthDays = getNextMonthDays(year, month)
	return [...preMonthDays, ...monthDays, ...nextMonthDays]
}

/** 传入任意一天数据，返回当前一周数据，需要和月份数据一样 开头是从周日开始到周六结尾 */
const getWeekData = (year: number, month: number, day: number) => {
	const date = new Date(year, month - 1, day)
	const week = date.getDay()
	const result: DateItem[] = []
	Array.from({ length: 7 }, (_, index) => {
		const diffDay = index - week
		const time = date.getTime() + diffDay * 24 * 60 * 60 * 1000
		const newDate = new Date(time)
		result.push({
			year: newDate.getFullYear(),
			month: newDate.getMonth() + 1,
			day: newDate.getDate(),
			week: newDate.getDay(),
		})
	})
	return result
}

export { getMonthData, getWeekData }
