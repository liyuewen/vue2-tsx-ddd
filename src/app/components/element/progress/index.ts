import { componentToTsx } from '@/shared/lib/vue/fcTsx'
import { Progress } from 'element-ui'

const ElProgress = componentToTsx<{
  type?: 'line'
  strokeWidth?: number
  percentage?: number
}>(Progress)
export default ElProgress