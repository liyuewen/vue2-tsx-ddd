import { componentToTsx } from '@/shared/lib/vue/fcTsx'
import { OptionGroup } from "element-ui"

const ElOptionGroup = componentToTsx<{ label: string }>(OptionGroup)

export default ElOptionGroup