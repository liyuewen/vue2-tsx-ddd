import { Component, Vue } from 'vue-property-decorator'

import {
	ElMenu,
	ElMenuItem,
	ElMenuItemGroup,
	ElSubmenu,
} from '@/app/components/element'

@Component
export default class Sidebar extends Vue {
	protected render() {
		return (
			<ElMenu class='h-full w-full' >
				<ElSubmenu index="1">
					<template slot="title">
						<i class="el-icon-location"></i>
						<span>导航一</span>
					</template>
					<ElMenuItemGroup>
						<ElMenuItem index="1-1">选项1</ElMenuItem>
						<ElMenuItem index="1-2">选项2</ElMenuItem>
					</ElMenuItemGroup>
				</ElSubmenu>
        <ElSubmenu index="2">
					<template slot="title">
						<i class="el-icon-location"></i>
						<span>导航二</span>
					</template>
					<ElMenuItemGroup>
						<ElMenuItem index="2-1">选项1</ElMenuItem>
						<ElMenuItem index="2-2">选项2</ElMenuItem>
					</ElMenuItemGroup>
				</ElSubmenu>
			</ElMenu>
		)
	}
}
