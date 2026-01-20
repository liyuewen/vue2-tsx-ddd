import { Component, Vue } from 'vue-property-decorator'
import setUp from './svg/setUp.svg'
import style from './index.module.less'
import {
	ElDialog,
	ElForm,
	ElFormItem,
	ElAutocomplete,
	ElButton,
} from '../element'
import { ProxyConfigurationServer } from './server'

@Component
export default class ProxyConfiguration extends Vue {
	serve = new ProxyConfigurationServer()

	render() {
		return (
			<div class={style.proxyConfiguration}>
				<img
					onclick={() => (this.serve.dialogVisible = true)}
					class={style.img}
					src={setUp}
				/>
				<ElDialog
					title="切换代理"
					width="400px"
					visible={this.serve.dialogVisible}
					modal-append-to-body={false}
					close-on-press-escape={false}
					close-on-click-modal={false}
					append-to-body
					before-close={() => {
						this.serve.dialogVisible = false
					}}
				>
					<ElForm label-width="40px">
						<ElFormItem label="IP">
							<ElAutocomplete
								vModel={this.serve.ip}
								style={{ width: '100%' }}
								size="mini"
								fetch-suggestions={(query, cb) => {
									return cb(this.serve.ipList)
								}}
							/>
						</ElFormItem>
						<div style={{ textAlign: 'center' }}>
							<ElButton
								style={{ width: '240px' }}
								type="primary"
								size="mini"
								onclick={() => this.serve.submit()}
							>
								确定
							</ElButton>
						</div>
					</ElForm>
				</ElDialog>
			</div>
		)
	}
}
