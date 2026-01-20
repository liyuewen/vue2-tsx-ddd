import { Component, Vue } from 'vue-property-decorator'
import styles from './index.module.less'
import {
	ElButton,
	ElCheckbox,
	ElCol,
	ElForm,
	ElFormItem,
	ElInput,
	ElRow,
} from '@/app/components/element'
import LoginServe from './serve'

@Component
export default class Login extends Vue {
	serve = new LoginServe(this)

	protected render() {
		return (
			<div class={styles.loginContainer}>
				{/* 登录主体区域 */}
				<ElRow
					type="flex"
					justify="center"
					align="middle"
					class={styles.loginWrapper}
				>
					<ElCol span={10} class={styles.loginBox}>
						{/* 平台标题 */}
						<div class={styles.loginTitle}>
							<h2>后台管理平台</h2>
							<p>这是一个提示的小字</p>
						</div>

						{/* 登录表单 */}
						<ElForm
							ref="loginFormRef"
							class={styles.loginForm}
							label-width="0px"
						>
							{/* 账号输入框 */}
							<ElFormItem prop="username">
								<ElInput
									placeholder="请输入账号/手机号/邮箱"
									prefix-icon="el-icon-user"
									size="large"
									class={styles.formInput}
								/>
							</ElFormItem>

							{/* 密码输入框 */}
							<ElFormItem prop="password">
								<ElInput
									type="password"
									placeholder="请输入密码"
									prefix-icon="el-icon-lock"
									size="large"
									class={styles.formInput}
								/>
							</ElFormItem>

							{/* 记住密码 & 忘记密码 */}
							<ElFormItem class={styles.formOption}>
								<ElCheckbox class={styles.rememberCheckbox}>
									记住密码
								</ElCheckbox>
								<a href="#/forget-password" class={styles.forgetPwd}>
									忘记密码？
								</a>
							</ElFormItem>

							{/* 登录按钮 */}
							<ElFormItem class={styles.formSubmit}>
								<ElButton
									type="primary"
									size="large"
									icon="el-icon-s-custom"
									class={styles.loginBtn}
									onclick={() => this.serve.login()}
								>
									登录系统
								</ElButton>
							</ElFormItem>

							{/* 注册入口 */}
							<ElFormItem class={styles.registerTip}>
								还没有账号？
								<a href="#/register" class={styles.registerLink}>
									立即注册
								</a>
							</ElFormItem>
						</ElForm>
					</ElCol>
				</ElRow>
			</div>
		)
	}
}
