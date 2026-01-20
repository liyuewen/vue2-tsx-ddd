import { Column, Model, Validate } from '@/shared/lib/decorators'

export interface UserModelInterface {
	id: string
	name: string
	role: string
	lastIP: string
}

@Model()
export default class UserModel implements UserModelInterface {
	private readonly _id: string

	@Column({
		length: {
			min: 2,
			max: 12,
			message: '长度不符合要求',
		},
	})
	private _name: string

	@Column()
	private _role: string

	@Column()
	private _lastIP: string

	constructor(config: UserModelInterface) {
		if (!config.id) {
			throw '当前模型中没有传入id'
		}
		this._id = config.id
		this._name = config.name || '未知用户'
		this._lastIP = config.lastIP || '0.0.0.0'
		this._role = this._validateRole(config.role)
	}

	get id(): string {
		return this._id
	}

	get name(): string {
		return this._name
	}

	get role(): string {
		return this._role
	}

	get lastIP(): string {
		return this._lastIP
	}

	changeRole(newRole: string): void {
		this._role = this._validateRole(newRole)
	}

	updateLastIP(newIP: string): void {
		this._lastIP = newIP || '0.0.0.0'
	}

	isAdmin() {
		return this._role === 'admin'
	}

	@Validate()
	valid() {}

	private _validateRole(role?: string): string {
		if (!role) return 'visitor'
		const trimmedRole = role.trim()
		const validRoles = ['admin', 'editor', 'visitor']
		return validRoles.includes(trimmedRole) ? trimmedRole : 'visitor'
	}
}
