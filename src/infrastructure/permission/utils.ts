/**
 * 通用权限判断方法
 * TODO: 目前这个权限列表可以是路由的name，也可以是专属的权限码，等真实写再处理
 * @param userPermissions 用户拥有的权限列表
 * @param requiredPermission 需要的权限码
 * @returns 是否有权限
 */
export const hasPermission = (
	userPermissions: string[],
	requiredPermission: string
): boolean => {
	// 无需权限码默认放行
	if (!requiredPermission) return true
	if (!userPermissions || userPermissions.length === 0) return false
	return userPermissions.includes(requiredPermission)
}
