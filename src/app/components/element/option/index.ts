
import { componentToTsx } from '@/shared/lib/vue/fcTsx'
import { Option } from "element-ui"

const ElOption = componentToTsx<{ value: any, label: string }>(Option)

export default ElOption