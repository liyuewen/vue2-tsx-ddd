import { componentToTsx } from '@/shared/lib/vue/fcTsx'
import { Select } from "element-ui"

const ElSelect = componentToTsx<{
  multiple?: boolean
  filterable?: boolean
  size?: string
  clearable?: boolean
  placeholder?: string
  disabled?: boolean
}>(Select)

export default ElSelect