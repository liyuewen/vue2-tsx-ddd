import { componentToTsx } from '@/shared/lib/vue/fcTsx'
import { Row } from 'element-ui'
import { HorizontalAlignment, VertialAlignment } from 'element-ui/types/row'

const ElRow = componentToTsx<{
	gutter?: string
	type?: string
	justify?: HorizontalAlignment
	align?: VertialAlignment
	tag?: string
}>(Row)

export default ElRow
