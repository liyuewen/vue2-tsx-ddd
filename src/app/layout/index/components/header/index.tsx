import { Component, Vue } from 'vue-property-decorator'
import styles from './index.module.less'
import {
	ElDropdown,
	ElDropdownItem,
	ElDropdownMenu,
} from '@/app/components/element'

@Component
export default class Header extends Vue {
	protected render() {
		return (
			<header class={styles.headerContainer}>
				{/* 左侧 Logo 区域 */}
				<div class={styles.logoWrapper}>
					<div class={styles.logoIcon}></div>
					<div class={styles.logoText}>
						<h1>律道通</h1>
						<p>专业律师服务平台</p>
					</div>
				</div>
				{/* 右侧占位区域 */}
				<div class={styles.headerAction}>
					{/* 通知图标占位 */}
					<div class={styles.actionItem}>
						<i class="el-icon-bell"></i>
					</div>
					{/* 用户信息占位 */}
					<ElDropdown trigger="click">
						<div class={styles.userWrapper}>
							<div class={styles.avatar}></div>
							<span class={styles.userName}>张律师</span>
							<i class="el-icon-arrow-down"></i>
						</div>
						<ElDropdownMenu slot="dropdown">
							<ElDropdownItem>
								<div style={{ width: '120px' }}>a</div>
							</ElDropdownItem>
							<ElDropdownItem>
								<div style={{ width: '120px' }}>b</div>
							</ElDropdownItem>
							<ElDropdownItem>
								<div style={{ width: '120px' }}>c</div>
							</ElDropdownItem>
							<ElDropdownItem disabled>
								<div style={{ width: '120px' }}>d</div>
							</ElDropdownItem>
							<ElDropdownItem divided>
								<div style={{ width: '120px' }}>e</div>
							</ElDropdownItem>
						</ElDropdownMenu>
					</ElDropdown>
				</div>
			</header>
		)
	}
}
