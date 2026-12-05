import { RSA_PRIVATE_KEY, RSA_PUBLIC_KEY } from './rsaDemoKeys.js'

export const DEFAULT_PLAIN = 'hello-devpeek'
export const FIELD_KEY = 'data'

const AES_KEY = '1234567890123456'
const AES_IV = 'abcdefghijklmnop'
const GCM_NONCE = '123456789012'

export const TRANSFORM_CASES = {
  base64: {
    algorithmId: 'base64',
    reversible: true,
    ruleParams: [
      { label: 'DevPeek 算法', value: 'Base64' },
      { label: '目标字段', value: 'Body JSON → data' },
      { label: '字符集', value: 'utf8' },
    ],
  },
  'aes-ecb': {
    algorithmId: 'aes-ecb',
    reversible: true,
    ruleParams: [
      { label: 'DevPeek 算法', value: 'AES-ECB' },
      { label: '目标字段', value: 'Body JSON → data' },
      { label: '密钥 (Key)', value: AES_KEY },
      { label: '密钥编码', value: 'utf8' },
      { label: '密文输入编码', value: 'base64（内置默认）' },
      { label: '填充', value: 'PKCS#7' },
    ],
  },
  'aes-cbc': {
    algorithmId: 'aes-cbc',
    reversible: true,
    ruleParams: [
      { label: 'DevPeek 算法', value: 'AES-CBC' },
      { label: '目标字段', value: 'Body JSON → data' },
      { label: '密钥 (Key)', value: AES_KEY },
      { label: '密钥编码', value: 'utf8' },
      { label: '初始向量 (IV)', value: AES_IV },
      { label: 'IV 编码', value: 'utf8' },
      { label: '密文输入编码', value: 'base64' },
      { label: '输出编码', value: 'utf8' },
      { label: '填充', value: 'PKCS#7' },
    ],
  },
  'aes-gcm': {
    algorithmId: 'aes-gcm',
    reversible: true,
    ruleParams: [
      { label: 'DevPeek 算法', value: 'AES-GCM' },
      { label: '目标字段', value: 'Body JSON → data' },
      { label: '密钥 (Key)', value: AES_KEY },
      { label: '密钥编码', value: 'utf8' },
      { label: 'Nonce', value: GCM_NONCE },
      { label: 'Nonce 编码', value: 'utf8' },
      { label: '密文输入编码', value: 'base64' },
      { label: 'Auth Tag 长度', value: '16' },
      { label: 'Auth Tag 位置', value: '拼接在密文末尾' },
    ],
  },
  'des-cbc': {
    algorithmId: 'des-cbc',
    reversible: true,
    ruleParams: [
      { label: 'DevPeek 算法', value: 'DES-CBC' },
      { label: '目标字段', value: 'Body JSON → data' },
      { label: '密钥 (Key)', value: '12345678' },
      { label: '密钥编码', value: 'utf8' },
      { label: '初始向量 (IV)', value: '87654321' },
      { label: 'IV 编码', value: 'utf8' },
      { label: '密文输入编码', value: 'base64' },
      { label: '填充', value: 'PKCS#7' },
    ],
  },
  '3des-cbc': {
    algorithmId: '3des-cbc',
    reversible: true,
    ruleParams: [
      { label: 'DevPeek 算法', value: '3DES-CBC' },
      { label: '目标字段', value: 'Body JSON → data' },
      { label: '密钥 (Key)', value: '123456789012345678901234' },
      { label: '密钥编码', value: 'utf8' },
      { label: '初始向量 (IV)', value: 'abcdefgh' },
      { label: 'IV 编码', value: 'utf8' },
      { label: '密文输入编码', value: 'base64' },
      { label: '填充', value: 'PKCS#7' },
    ],
  },
  'rsa-pkcs1': {
    algorithmId: 'rsa',
    reversible: true,
    ruleParams: [
      { label: 'DevPeek 算法', value: 'RSA' },
      { label: '目标字段', value: 'Body JSON → data' },
      { label: '填充方式', value: 'PKCS#1' },
      { label: '密文输入编码', value: 'base64' },
      { label: '私钥（解密）', value: RSA_PRIVATE_KEY },
      { label: '公钥（重新加密）', value: RSA_PUBLIC_KEY },
    ],
  },
  'rsa-oaep': {
    algorithmId: 'rsa',
    reversible: true,
    ruleParams: [
      { label: 'DevPeek 算法', value: 'RSA' },
      { label: '目标字段', value: 'Body JSON → data' },
      { label: '填充方式', value: 'OAEP' },
      { label: 'OAEP Hash', value: 'sha256' },
      { label: '密文输入编码', value: 'base64' },
      { label: '私钥（解密）', value: RSA_PRIVATE_KEY },
      { label: '公钥（重新加密）', value: RSA_PUBLIC_KEY },
    ],
  },
  md5: {
    algorithmId: 'md5',
    reversible: false,
    ruleParams: [
      { label: 'DevPeek 算法', value: 'MD5' },
      { label: '目标字段', value: 'Body JSON → data' },
      { label: '盐值 (Salt)', value: '（空）' },
      { label: '摘要编码', value: 'hex' },
    ],
  },
  sha256: {
    algorithmId: 'sha256',
    reversible: false,
    ruleParams: [
      { label: 'DevPeek 算法', value: 'SHA-256' },
      { label: '目标字段', value: 'Body JSON → data' },
      { label: '盐值 (Salt)', value: '（空）' },
      { label: '摘要编码', value: 'hex' },
    ],
  },
  'hmac-sha256': {
    algorithmId: 'hmac-sha256',
    reversible: false,
    ruleParams: [
      { label: 'DevPeek 算法', value: 'HMAC-SHA256' },
      { label: '目标字段', value: 'Body JSON → data' },
      { label: '密钥 (Secret)', value: 'devpeek-hmac-secret' },
      { label: '摘要编码', value: 'hex' },
    ],
  },
}

/** 可逆算法，用作响应解密案例（摘要类不解）。 */
export const RESPONSE_ALGO_IDS = [
  'base64',
  'aes-ecb',
  'aes-cbc',
  'aes-gcm',
  'des-cbc',
  '3des-cbc',
  'rsa-pkcs1',
  'rsa-oaep',
]

/**
 * 把请求侧「目标字段」改成响应侧文案，其余密钥参数不变。
 * @param {string} caseId
 * @param {string} [targetValue]
 */
export function responseRuleParams(caseId, targetValue = '响应 JSON → data') {
  const cfg = TRANSFORM_CASES[caseId]
  if (!cfg) return []
  return cfg.ruleParams.map((row) =>
    row.label === '目标字段' ? { label: row.label, value: targetValue } : row,
  )
}
