import { METADATA_KEY_COLUMN, METADATA_KEY_COLUMN_FIELDS } from './config'
import { ColumnOptions } from './types'

/**
 * 管理字段配置，可以对字段校验增加配置
 * 但是字段的校验不是在new的时候校验的，而是需要主动调用校验函数的
 * 滞后手动校验是为了页面中可以捕获当前错误好做处理
 * 若是自动校验很容易出现数据没到UI层就开始发出错误，导致UI层那边发生错误，还有额外的做一次处理
 * @param options 字段配置项
 */
export function Column(options: ColumnOptions = {}) {
	return function (target: any, propertyKey: string) {
		const targetClass = target.constructor

		// 存储单个字段的配置
		Reflect.defineMetadata(
			`${METADATA_KEY_COLUMN}:${propertyKey}`,
			options,
			targetClass
		)

		// 存储当前类的所有字段名
		const existingFields =
			Reflect.getMetadata(METADATA_KEY_COLUMN_FIELDS, targetClass) || []
		if (!existingFields.includes(propertyKey)) {
			existingFields.push(propertyKey)
			Reflect.defineMetadata(
				METADATA_KEY_COLUMN_FIELDS,
				existingFields,
				targetClass
			)
		}

		/** 接管当前字段的set、get */
		const originalDescriptor =
			Object.getOwnPropertyDescriptor(target, propertyKey) || {}
		const newDescriptor: PropertyDescriptor = {
			...originalDescriptor,
			get: function () {
				const self = this as any
				const value = self[`__${propertyKey}__`]
				/** 若是当前设置了默认值，并且当前字段没有值的话那么获取默认值进行填充 */
				if (value === undefined || value === null) {
					const defaultValue = options.defaultValue
					const finalDefault =
						typeof defaultValue === 'function'
							? defaultValue(this)
							: defaultValue
					return finalDefault
				}
				return value
			},
			set: function (value) {
				const self = this as any
				/** 开启不可变后，原型上的字段是不允许修改的 */
				if (options.immutable) {
					const existingValue = self[`__${propertyKey}__`]
					if (existingValue !== undefined && existingValue !== null) {
						throw new Error(`字段${propertyKey}为不可变字段，禁止修改`)
					}
				}
				self[`__${propertyKey}__`] = value
			},
			enumerable: true,
			configurable: true,
		}

		Object.defineProperty(target, propertyKey, newDescriptor)
	}
}
