import { componentToTsx } from '@/shared/lib/vue/fcTsx'
import { RadioButton } from 'element-ui'
import { ElementUIComponentSize } from 'element-ui/types/component'

const ElRadioButton = componentToTsx<{
	disabled?: boolean
	label?: string | number
	size?: ElementUIComponentSize
	border?: boolean
}>(RadioButton)

export default ElRadioButton
