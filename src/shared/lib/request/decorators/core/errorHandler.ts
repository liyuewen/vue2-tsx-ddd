import 'reflect-metadata';
import { METADATA_KEYS } from '../utils/decoratorUtils';

/**
 * 请求错误处理装饰器（方法装饰器）
 * @param customHandler 自定义错误处理函数
 */
export function ErrorHandler(customHandler?: (error: Error) => void) {
  return function (target: any, methodName: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;

    descriptor.value = async function (...args: any[]) {
      try {
        return await originalMethod.apply(this, args);
      } catch (error) {
        const err = error as Error;
        if (customHandler) {
          customHandler(err);
        } else {
          console.error(`[Request Error] ${methodName}:`, err.message);
        }
        throw err;
      }
    };

    // Reflect.defineMetadata(METADATA_KEYS.ERROR_HANDLER, customHandler, target, methodName);
    return descriptor;
  };
}