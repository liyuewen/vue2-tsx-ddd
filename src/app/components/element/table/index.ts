import { componentToTsx } from '@/shared/lib/vue/fcTsx'
import { Table } from 'element-ui'
import { ElementUIComponentSize } from 'element-ui/types/component'
import { cellCallbackParams } from 'element-ui/types/table'

interface ElTableInterface<T = any> {
	data?: T[]
	size?: ElementUIComponentSize
	spanMethod?(pram: cellCallbackParams): boolean
	treeProps?: {
		hasChildren?: string
		children: string
	}
	cellClassName?:
		| string
		| (({
				row,
				column,
				rowIndex,
				columnIndex,
		  }: {
				row: any
				column: any
				rowIndex: any
				columnIndex: any
		  }) => any)
	headerCellClassName?:
		| string
		| (({
				row,
				column,
				rowIndex,
				columnIndex,
		  }: {
				row: any
				column: any
				rowIndex: any
				columnIndex: any
		  }) => any)
	expandRowKeys?: string[]
	rowKey?: string
	border?: boolean
	defaultExpandAll?: boolean
	fit?: boolean
	'tooltip-effect'?: 'dark' | 'light'
	height?: string | number
	maxHeight?: number | null | string
	stripe?: boolean
	'cell-class-name'?:
		| string
		| ((params: {
				row: T
				column: any
				rowIndex: number
				columnIndex: number
		  }) => string | void)
	onReady?(table: Table): void
	'on-selection-change'?(data: T[]): void
	'on-cell-click'?: (
		row: T,
		column: any,
		cell: HTMLTableDataCellElement,
		event: MouseEvent
	) => void
	'on-sort-change'?: (options: {
		column: any
		prop: string
		order: string
	}) => void
	'on-header-click'?: (column: any, event: any) => void
}

const ElTable = componentToTsx<ElTableInterface>(Table)

export default ElTable
