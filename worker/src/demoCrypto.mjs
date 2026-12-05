import {
  constants,
  createCipheriv,
  createDecipheriv,
  createHash,
  createHmac,
  privateDecrypt,
  publicEncrypt,
} from 'node:crypto'
import { RSA_PRIVATE_KEY, RSA_PUBLIC_KEY } from '../../pages/src/lib/rsaDemoKeys.js'
import {
  AES_FORM_KEY_A,
  AES_FORM_KEY_B,
  AES_FORM_REQUEST_FIELDS,
  AES_FORM_RESPONSE_FIELDS,
  aesFormKeyForGroup,
} from '../../pages/src/lib/aesFormMulti.js'

export { RSA_PRIVATE_KEY, RSA_PUBLIC_KEY }
export {
  AES_FORM_KEY_A,
  AES_FORM_KEY_B,
  AES_FORM_REQUEST_FIELDS,
  AES_FORM_RESPONSE_FIELDS,
}

const AES_KEY = '1234567890123456'
const AES_IV = 'abcdefghijklmnop'
const GCM_NONCE = '123456789012'
const DES_KEY = '12345678'
const DES_IV = '87654321'
const TRIPLE_DES_KEY = '123456789012345678901234'
const TRIPLE_DES_IV = 'abcdefgh'
const HMAC_SECRET = 'devpeek-hmac-secret'

function rsaOptions(padding, oaepHash) {
  if (padding === 'oaep') {
    return {
      padding: constants.RSA_PKCS1_OAEP_PADDING,
      oaepHash: oaepHash || 'sha256',
    }
  }
  return { padding: constants.RSA_PKCS1_PADDING }
}

function aesEcbWithKey(key, plain) {
  const cipher = createCipheriv('aes-128-ecb', key, null)
  return Buffer.concat([cipher.update(String(plain ?? ''), 'utf8'), cipher.final()]).toString('base64')
}

function aesEcbDecryptWithKey(key, b64) {
  const decipher = createDecipheriv('aes-128-ecb', key, null)
  return Buffer.concat([
    decipher.update(Buffer.from(String(b64 ?? ''), 'base64')),
    decipher.final(),
  ]).toString('utf8')
}

function aesEcb(plain) {
  return aesEcbWithKey(AES_KEY, plain)
}

function aesEcbDecrypt(b64) {
  return aesEcbDecryptWithKey(AES_KEY, b64)
}

function packFormFieldMap(fields, plains = {}) {
  const ciphers = {}
  for (const field of fields) {
    const plain = plains[field.key] != null ? String(plains[field.key]) : field.defaultPlain
    ciphers[field.key] = aesEcbWithKey(aesFormKeyForGroup(field.group), plain)
  }
  return ciphers
}

function unpackFormFieldMap(fields, values = {}) {
  const plains = {}
  const errors = {}
  for (const field of fields) {
    const cipher = values[field.key]
    if (cipher == null || String(cipher) === '') continue
    try {
      plains[field.key] = aesEcbDecryptWithKey(aesFormKeyForGroup(field.group), cipher)
    } catch (err) {
      errors[field.key] = String(err.message || err)
    }
  }
  return { plains, errors }
}

export function packFormMultiRequest(plains = {}) {
  return packFormFieldMap(AES_FORM_REQUEST_FIELDS, plains)
}

export function unpackFormMultiRequest(values = {}) {
  return unpackFormFieldMap(AES_FORM_REQUEST_FIELDS, values)
}

export function packFormMultiResponse() {
  return packFormFieldMap(AES_FORM_RESPONSE_FIELDS, {})
}

function aesCbc(plain) {
  const cipher = createCipheriv('aes-128-cbc', AES_KEY, AES_IV)
  return Buffer.concat([cipher.update(plain, 'utf8'), cipher.final()]).toString('base64')
}

function aesCbcDecrypt(b64) {
  const decipher = createDecipheriv('aes-128-cbc', AES_KEY, AES_IV)
  return Buffer.concat([decipher.update(Buffer.from(b64, 'base64')), decipher.final()]).toString('utf8')
}

function aesGcm(plain) {
  const cipher = createCipheriv('aes-128-gcm', AES_KEY, GCM_NONCE, { authTagLength: 16 })
  const encrypted = Buffer.concat([cipher.update(plain, 'utf8'), cipher.final()])
  return Buffer.concat([encrypted, cipher.getAuthTag()]).toString('base64')
}

function aesGcmDecrypt(b64) {
  const buf = Buffer.from(b64, 'base64')
  const data = buf.subarray(0, buf.length - 16)
  const tag = buf.subarray(buf.length - 16)
  const decipher = createDecipheriv('aes-128-gcm', AES_KEY, GCM_NONCE, { authTagLength: 16 })
  decipher.setAuthTag(tag)
  return Buffer.concat([decipher.update(data), decipher.final()]).toString('utf8')
}

function desCbc(plain) {
  const cipher = createCipheriv('des-cbc', DES_KEY, DES_IV)
  return Buffer.concat([cipher.update(plain, 'utf8'), cipher.final()]).toString('base64')
}

function desCbcDecrypt(b64) {
  const decipher = createDecipheriv('des-cbc', DES_KEY, DES_IV)
  return Buffer.concat([decipher.update(Buffer.from(b64, 'base64')), decipher.final()]).toString('utf8')
}

function tripleDesCbc(plain) {
  const cipher = createCipheriv('des-ede3-cbc', TRIPLE_DES_KEY, TRIPLE_DES_IV)
  return Buffer.concat([cipher.update(plain, 'utf8'), cipher.final()]).toString('base64')
}

function tripleDesCbcDecrypt(b64) {
  const decipher = createDecipheriv('des-ede3-cbc', TRIPLE_DES_KEY, TRIPLE_DES_IV)
  return Buffer.concat([decipher.update(Buffer.from(b64, 'base64')), decipher.final()]).toString('utf8')
}

function rsaEncrypt(plain, padding) {
  return publicEncrypt(
    { key: RSA_PUBLIC_KEY, ...rsaOptions(padding) },
    Buffer.from(plain, 'utf8'),
  ).toString('base64')
}

function rsaDecrypt(b64, padding) {
  return privateDecrypt(
    { key: RSA_PRIVATE_KEY, ...rsaOptions(padding) },
    Buffer.from(b64, 'base64'),
  ).toString('utf8')
}

/** 与 DevPeek 内置加解密算法对齐的演示参数（密钥取值同主仓库用例） */
export const CRYPTO_CASES = {
  base64: {
    algorithmId: 'base64',
    reversible: true,
    pack: (plain) => Buffer.from(plain, 'utf8').toString('base64'),
    unpack: (cipher) => Buffer.from(cipher, 'base64').toString('utf8'),
  },
  'aes-ecb': {
    algorithmId: 'aes-ecb',
    reversible: true,
    pack: aesEcb,
    unpack: aesEcbDecrypt,
  },
  'aes-cbc': {
    algorithmId: 'aes-cbc',
    reversible: true,
    pack: aesCbc,
    unpack: aesCbcDecrypt,
  },
  'aes-gcm': {
    algorithmId: 'aes-gcm',
    reversible: true,
    pack: aesGcm,
    unpack: aesGcmDecrypt,
  },
  'des-cbc': {
    algorithmId: 'des-cbc',
    reversible: true,
    pack: desCbc,
    unpack: desCbcDecrypt,
  },
  '3des-cbc': {
    algorithmId: '3des-cbc',
    reversible: true,
    pack: tripleDesCbc,
    unpack: tripleDesCbcDecrypt,
  },
  'rsa-pkcs1': {
    algorithmId: 'rsa',
    reversible: true,
    pack: (plain) => rsaEncrypt(plain, 'pkcs1'),
    unpack: (cipher) => rsaDecrypt(cipher, 'pkcs1'),
  },
  'rsa-oaep': {
    algorithmId: 'rsa',
    reversible: true,
    pack: (plain) => rsaEncrypt(plain, 'oaep'),
    unpack: (cipher) => rsaDecrypt(cipher, 'oaep'),
  },
  md5: {
    algorithmId: 'md5',
    reversible: false,
    pack: (plain) => createHash('md5').update(plain, 'utf8').digest('hex'),
    unpack: null,
  },
  sha256: {
    algorithmId: 'sha256',
    reversible: false,
    pack: (plain) => createHash('sha256').update(plain, 'utf8').digest('hex'),
    unpack: null,
  },
  'hmac-sha256': {
    algorithmId: 'hmac-sha256',
    reversible: false,
    pack: (plain) => createHmac('sha256', HMAC_SECRET).update(plain, 'utf8').digest('hex'),
    unpack: null,
  },
}

export function packCase(id, plain) {
  const item = CRYPTO_CASES[id]
  if (!item) throw new Error(`unknown crypto case: ${id}`)
  const text = String(plain ?? '')
  const cipher = item.pack(text)
  return {
    id,
    algorithmId: item.algorithmId,
    reversible: item.reversible,
    plain: text,
    cipher,
    payload: {
      data: cipher,
      algorithm: item.algorithmId,
      scene: id,
    },
  }
}

export function unpackCase(id, cipher) {
  const item = CRYPTO_CASES[id]
  if (!item) throw new Error(`unknown crypto case: ${id}`)
  if (!item.reversible || !item.unpack) {
    return { reversible: false, plain: null }
  }
  try {
    return { reversible: true, plain: item.unpack(String(cipher ?? '')) }
  } catch (err) {
    return { reversible: true, plain: null, error: String(err.message || err) }
  }
}
