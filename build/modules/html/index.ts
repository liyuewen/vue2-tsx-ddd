import path from 'path'
import HTMLWebpackPlugin from 'html-webpack-plugin'

export interface HTMLPluginOptions {
	template: string
	filename: string
	publicPath?: string
}

const HTMLPlugin = (options?: HTMLPluginOptions) => {
	return new HTMLWebpackPlugin(options || {
		template: path.resolve(__dirname, './template/index.html'),
		filename: 'index.html',
		// publicPath: publicPath,
	})
}

export default HTMLPlugin
