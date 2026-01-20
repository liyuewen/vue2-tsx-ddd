import { componentToTsx } from '@/shared/lib/vue/fcTsx'
import { Switch } from 'element-ui'

const ElSwitch = componentToTsx<{
  disabled?: boolean
  width?: number
  activeText?: string
  inactiveText?: string
  activeValue?: boolean | string | number
  inactiveValue?: boolean | string | number
}>(Switch)

export default ElSwitch