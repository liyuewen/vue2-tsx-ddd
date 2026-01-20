import { componentToTsx } from '@/shared/lib/vue/fcTsx'
import { DatePicker } from 'element-ui'
import { ElementUIComponentSize } from 'element-ui/types/component'

const ElDatePicker = componentToTsx<{
	type?:
		| 'year'
		| 'month'
		| 'date'
		| 'week'
		| 'datetime'
		| 'datetimerange'
		| 'daterange'
	placeholder?: string
	clearable?: boolean
	size?: ElementUIComponentSize
	format?: string
	'value-format'?: string
	disabled?: boolean
	appendToBody?: boolean
	popperOptions2?: object
	onchange?(value: string): void
}>(DatePicker)

export default ElDatePicker
