import { componentToTsx } from '@/shared/lib/vue/fcTsx'
import { Pagination } from 'element-ui'

export interface ElPaginationInterface {
	background?: boolean
	currentPage?: number
	pageSizes?: number[]
	pageSize?: number
	total?: number
	layout?: string
	'on-size-change'?: (current: number) => void
	'on-current-change'?: (current: number, pageSize: number) => void
}

const ElPagination = componentToTsx<ElPaginationInterface>(Pagination)

export default ElPagination
