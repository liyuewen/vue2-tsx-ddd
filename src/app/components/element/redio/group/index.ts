import { componentToTsx } from '@/shared/lib/vue/fcTsx'
import { RadioGroup } from 'element-ui'
import { ElementUIComponentSize } from 'element-ui/types/component'

const ElRadioGroup = componentToTsx<{
	size?: ElementUIComponentSize
  "on-change"?: (e: number | string) => void
}>(RadioGroup)

export default ElRadioGroup
