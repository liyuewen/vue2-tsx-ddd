import { componentToTsx } from '@/shared/lib/vue/fcTsx'
import { TableColumn } from 'element-ui'

interface ElTableColumnInterface<T = any> {
	prop?: string
	label?: string
	type?: 'selection' | 'index' | 'expand'
	align?: 'left' | 'center' | 'right'
	width?: string
	fixed?: true | 'left' | 'right'
	'min-width'?: string
	minWidth?: string
	renderHeader?(): JSX.Element
	'show-overflow-tooltip'?: boolean
	scopedSlots?: {
		header?: () => JSX.Element
		default?: (props: { row: any; $index: number }) => JSX.Element
	}
	sortable?: 'custom' | boolean
}

const ElTableColumn = componentToTsx<ElTableColumnInterface>(TableColumn)

export default ElTableColumn
