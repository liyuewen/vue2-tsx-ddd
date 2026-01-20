import { getPrefixedName } from "./utils";

/**
 * 管理本地cookie
 */
export default class CookieStorage {

  /**
   * 根据传入的key获取对应的cookie中的值
   * @param name cookie中的原始键名
   * @returns 解码后的cookie值（无对应值返回空字符串）
   */
  static getCookie(name: string) {
    const prefixedName = getPrefixedName(name);
    
    if (document.cookie.length > 0) {
      var start = document.cookie.indexOf(prefixedName + '=');
      if (start != -1) {
        start = start + prefixedName.length + 1;
        let end = document.cookie.indexOf(';', start);
        if (end == -1) end = document.cookie.length;
        return decodeURIComponent(document.cookie.substring(start, end));
      }
    }
    return '';
  }

  /**
   * 设置cookie
   * @param name cookie中的原始键名
   * @param value cookie中的键值
   * @param expiredays 过期时间（天），默认没有过期时间
   */
  static setCookie(name: string, value: string, expiredays: number = 0) {
    const prefixedName = getPrefixedName(name);
    var exdate = new Date();
    exdate.setDate(exdate.getDate() + expiredays);
    
    let cookieParts = [
      `${encodeURIComponent(prefixedName)}=${encodeURIComponent(value)}`,
    ];
    
    if (expiredays > 0) {
      cookieParts.push(`expires=${exdate.toUTCString()}`);
    }
    cookieParts.push(`path=/`);
    const currentDomain = window.location.hostname;
    cookieParts.push(`domain=${currentDomain}`);
    cookieParts.push(`SameSite=Lax`);
    
    const cookieStr = cookieParts.join('; ');
    document.cookie = cookieStr;
  }
}