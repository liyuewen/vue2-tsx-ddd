import { componentToTsx } from '@/shared/lib/vue/fcTsx'
import { TimePicker } from 'element-ui'

const ElTimePicker = componentToTsx<{
  'value-format'?: string
  'picker-options'?: any
  size?: string
  disabled?: boolean
  placeholder?: string
  'default-value'?: string | Date
}>(TimePicker)

export default ElTimePicker