import cssLoader from 'modules/css'
import fileLoader from 'modules/file'
import lessLoader from 'modules/less'
import vueLoader from 'modules/vue-tsx'

const rulesHandle = () => {
	return [
		vueLoader({
			es5: false,
		}),
		cssLoader(),
		lessLoader(),
		fileLoader(),
	]
}

export default rulesHandle
