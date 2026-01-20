import { componentToTsx } from '@/shared/lib/vue/fcTsx'
import { Menu, Submenu, MenuItemGroup, MenuItem } from 'element-ui'

const ElMenu = componentToTsx<{
	class?: string
	style?: object
}>(Menu)

const ElSubmenu = componentToTsx<{
	class?: string
	style?: object
	index?: string
}>(Submenu)

const ElMenuItemGroup = componentToTsx<{
	class?: string
	style?: object
}>(MenuItemGroup)

const ElMenuItem = componentToTsx<{
	class?: string
	style?: object
	index?: string
}>(MenuItem)

export { ElMenu, ElSubmenu, ElMenuItemGroup, ElMenuItem }
