import { componentToTsx } from '@/shared/lib/vue/fcTsx'
import { Cascader } from 'element-ui'

export interface ElCascaderInterface<T = any> {
	value?: any
	vModel?: any
	options?: T[]
	placeholder?: string
	disabled?: boolean
	clearable?: boolean
	showAllLevels?: boolean
	separator?: string
	filterable?: boolean
	filterMethod?(node: T, keyword: string): boolean
	debounce?: number
	props?: {
		expandTrigger?: 'click' | 'hover'
		multiple?: boolean
		checkStrictly?: boolean
		emitPath?: boolean
		lazy?: boolean
		value?: string
		label?: string
		children?: string
		disabled?: string
		leaf?: string
	}
	appendToBody?: boolean
	size?: string
	popperOptions?: object
}

const ElCascader = componentToTsx<ElCascaderInterface>(Cascader)

export default ElCascader
