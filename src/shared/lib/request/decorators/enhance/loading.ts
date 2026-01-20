import 'reflect-metadata';

/**
 * 加载状态装饰器
 * @param loadingKey 实例加载状态属性名
 */
export function Loading(loadingKey: string) {
  return function (_target: any, _methodName: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;

    descriptor.value = async function (this: Record<string, any>, ...args: any[]) {
      try {
        this[loadingKey] = true;
        return await originalMethod.apply(this, args);
      } finally {
        this[loadingKey] = false;
      }
    };

    return descriptor;
  };
}