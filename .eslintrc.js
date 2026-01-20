// eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin eslint-plugin-import eslint-import-resolver-typescript eslint-import-resolver-alias
// eslint@8.57.0 @typescript-eslint/eslint-plugin@5.62.0 @typescript-eslint/parser@5.62.0 eslint-plugin-import@2.29.0 eslint-import-resolver-typescript@3.6.1 --save-dev
// npm install eslint@8.57.0 @typescript-eslint/eslint-plugin@6.21.0 @typescript-eslint/parser@6.21.0 eslint-plugin-import@2.29.0 eslint-import-resolver-typescript@3.6.1 --save-dev
module.exports = {
	env: {
		browser: true,
		node: true,
		es2021: true,
	},
	parser: '@typescript-eslint/parser',
	parserOptions: {
		ecmaVersion: 2021,
		sourceType: 'module',
		project: './src/tsconfig.json',
		warnOnUnsupportedTypeScriptVersion: false,
	},
	plugins: ['import', '@typescript-eslint'],
	settings: {
		'import/resolver': {
			typescript: {
				alwaysTryTypes: true,
				project: './src/tsconfig.json',
			},
		},
	},
	rules: {
		'import/no-restricted-paths': [
			'error',
			{
				zones: [
					{
						target: './src/shared/**/*',
						from: './src/modules/**/*',
						message: 'shared 不能引用 modules',
					},
					{
						target: './src/shared/**/*',
						from: './src/infrastructure/**/*',
						message: 'shared 不能引用 infrastructure',
					},
					{
						target: './src/modules/**/domain/**/*',
						from: './src/infrastructure/**/*',
						message: 'domain 不能引用 infrastructure',
					},
				],
			},
		],
		'no-unused-vars': 'off',
		'@typescript-eslint/no-unused-vars': 'off',
	},
	ignorePatterns: [
		'node_modules/**',
		'dist/**',
		'build/**',
		'.eslintrc.js',
		'postcss.config.js',
		'tailwind.config.js'
	]
}
