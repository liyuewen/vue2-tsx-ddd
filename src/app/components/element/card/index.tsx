import { componentToTsx } from '@/shared/lib/vue/fcTsx'
import { Card } from 'element-ui'

const ElCard = componentToTsx<{
	header?: string
	shadow?: 'always' | 'hover' | 'never'
  bodyStyle?: string
}>(Card)

export default ElCard
