import { componentToTsx } from '@/shared/lib/vue/fcTsx'
import { Col } from 'element-ui'
import { ResponsiveColumn } from 'element-ui/types/col'

const ElCol = componentToTsx<{
	span?: number
	offset?: number
	push?: number
	pull?: number
	xs?: ResponsiveColumn
	sm?: ResponsiveColumn
	md?: ResponsiveColumn
	lg?: ResponsiveColumn
	xl?: ResponsiveColumn
	tag?: number
}>(Col)

export default ElCol

