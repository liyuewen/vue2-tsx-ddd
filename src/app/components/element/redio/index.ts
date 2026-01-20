import { componentToTsx } from '@/shared/lib/vue/fcTsx'
import { Radio } from 'element-ui'
import { ElementUIComponentSize } from 'element-ui/types/component'

const ElRadio = componentToTsx<{
	disabled?: boolean
	label?: string | number
	size?: ElementUIComponentSize
	border?: boolean
}>(Radio)

export default ElRadio
