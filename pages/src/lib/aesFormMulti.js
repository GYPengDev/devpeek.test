/** AES-ECB 双密钥多字段演示（16 字节 utf8 Key，无 IV） */

export const AES_FORM_KEY_A = 'devpeek-aes-keyA'
export const AES_FORM_KEY_B = 'devpeek-aes-keyB'

export const AES_FORM_REQUEST_FIELDS = [
  { key: 'token', group: 'A', defaultPlain: 'alice-token' },
  { key: 'userId', group: 'A', defaultPlain: '10001' },
  { key: 'payload', group: 'B', defaultPlain: '{"action":30007}' },
  { key: 'extra', group: 'B', defaultPlain: 'extra-ok' },
]

export const AES_FORM_RESPONSE_FIELDS = [
  { key: 'session', group: 'A', defaultPlain: 'sess-ok' },
  { key: 'profile', group: 'A', defaultPlain: '{"vip":true}' },
  { key: 'ticket', group: 'B', defaultPlain: 'tix-9' },
  { key: 'meta', group: 'B', defaultPlain: 'from-server' },
]

export function aesFormKeyForGroup(group) {
  return group === 'B' ? AES_FORM_KEY_B : AES_FORM_KEY_A
}
