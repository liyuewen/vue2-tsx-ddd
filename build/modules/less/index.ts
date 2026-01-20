import { RuleSetRule } from 'webpack'

const lessLoader = (): RuleSetRule[] => {
	return [
		{
			test: /\.module\.less$/,
			use: [
				{
					loader: 'style-loader',
				},
				{
					loader: 'css-loader',
					options: {
						modules: {
							getLocalIdent(
								loaderContext: any,
								localIdentName: any,
								localName: any,
								options: any
							) {
								return `${localName}--${loaderContext._module.debugId}`
							},
							localIdentName: '[local]--[hash]',
						},
					},
				},
				{
					loader: 'postcss-loader',
				},
				{
					loader: 'less-loader',
				},
			],
		},
		{
			test: /(?<!\.module)\.less$/,
			use: [
				{
					loader: 'style-loader',
				},
				{
					loader: 'css-loader',
				},
				{
					loader: 'postcss-loader',
				},
				{
					loader: 'less-loader',
				},
			],
		},
	]
}

export default lessLoader
