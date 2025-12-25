// 中国大陆手机号（最常见）：1 + 10位数字
export function isPhoneCN(v) {
    return /^1\d{10}$/.test(String(v || '').trim())
  }
  
  // 你如果未来要国际化，可以换成 E.164（7~15位数字）规则：
  // export function isPhoneE164(v) {
  //   return /^\d{7,15}$/.test(String(v || '').trim())
  // }