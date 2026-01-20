import Utils from '@/shared/lib/utils/utils'
import { METADATA_KEY_COLUMN_FIELDS, METADATA_KEY_COLUMN } from './config'
import { ColumnOptions } from './types'

/**
 * 校验错误结果类型
 */
interface ColumnValidateError {
	/** 字段名 */
	field: string
	/** 错误提示文案 */
	message: string
}

/**
 * 领域字段校验专属异常
 */
class ColumnFieldValidateError extends Error {
	public errors: ColumnValidateError[]

	constructor(errors: ColumnValidateError[]) {
		super(
			`字段校验失败：${errors.map(e => `${e.field}：${e.message}`).join('; ')}`
		)
		this.name = 'ColumnFieldValidateError'
		this.errors = errors
	}
}

const BUILT_IN_REGEX = {
	PHONE: /^1[3-9]\d{9}$/, // 国内手机号
	EMAIL: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, // 标准邮箱
}

/**
 * 实体字段校验函数
 * @param entityInstance 实体实例
 * @returns 校验错误结果（无错误返回空数组）
 */
function validateEntity(entityInstance: any): ColumnValidateError[] {
	const errors: ColumnValidateError[] = []
	const targetConstructor = entityInstance.constructor

	// 获取实体的所有字段
	const fields =
		Reflect.getMetadata(METADATA_KEY_COLUMN_FIELDS, targetConstructor) || []

	// 遍历字段，执行校验
	fields.forEach((field: string) => {
		// 读取字段的配置和当前值
		const columnOptions: ColumnOptions =
			Reflect.getMetadata(
				`${METADATA_KEY_COLUMN}:${field}`,
				targetConstructor
			) || {}

		const fieldValue = entityInstance[field]

		const requiredConfig = columnOptions.required

		// 处理空值
		if (requiredConfig) {
			let isRequired = true
			let requiredMessage = `字段${field}不能为空`

			if (typeof requiredConfig === 'object') {
				requiredMessage = requiredConfig.message || requiredMessage
			}

			const isEmpty = !Utils.isExists(fieldValue)

			if (isRequired && isEmpty) {
				errors.push({ field, message: requiredMessage })
				return
			}
		}

		// 处理长度校验
		const lengthConfig = columnOptions.length
		if (lengthConfig && fieldValue !== undefined && fieldValue !== null) {
			const { min, max, message } = lengthConfig
			const lengthErrorMessage =
				message || `字段${field}长度必须在${min}-${max}之间`

			let fieldLength = 0
			if (typeof fieldValue === 'string') {
				fieldLength = fieldValue.trim().length
			} else if (Array.isArray(fieldValue)) {
				fieldLength = fieldValue.length
			}

			if (fieldLength < min || fieldLength > max) {
				errors.push({ field, message: lengthErrorMessage })
			}
		}

		// 手机号校验
		if (
			columnOptions.phone &&
			fieldValue !== undefined &&
			fieldValue !== null
		) {
			const phoneMessage = `字段${field}格式错误，请输入11位有效手机号`
			if (
				typeof fieldValue === 'string' &&
				!BUILT_IN_REGEX.PHONE.test(fieldValue.trim())
			) {
				errors.push({ field, message: phoneMessage })
			}
		}

		// 邮箱校验
		if (
			columnOptions.email &&
			fieldValue !== undefined &&
			fieldValue !== null
		) {
			const emailMessage = `字段${field}格式错误，请输入有效的邮箱地址`
			if (
				typeof fieldValue === 'string' &&
				!BUILT_IN_REGEX.EMAIL.test(fieldValue.trim())
			) {
				errors.push({ field, message: emailMessage })
			}
		}

		// 自定义正则校验
		const patternConfig = columnOptions.pattern
		if (patternConfig && fieldValue !== undefined && fieldValue !== null) {
			const { reg, message } = patternConfig
			const patternMessage = message || `字段${field}格式错误`

			if (typeof fieldValue === 'string' && !reg.test(fieldValue.trim())) {
				errors.push({ field, message: patternMessage })
			}
		}
	})

	return errors
}

/**
 * 字段校验函数装饰器
 * 包装到函数上，重写函数
 * @returns 返回错误
 */
export function Validate() {
	return function (
		_target: any,
		_methodName: string,
		descriptor: PropertyDescriptor
	) {
		const originalMethod = descriptor.value

		descriptor.value = function () {
			const entityInstance = this

			const validationErrors = validateEntity(entityInstance)

			if (validationErrors.length > 0) {
				throw new ColumnFieldValidateError(validationErrors)
			}

			if (originalMethod) {
				return originalMethod.call(entityInstance)
			}

			return { valid: true, message: '字段校验通过' }
		}

		return descriptor
	}
}
