export default {
  id: "sha256",
  group: 'transform',
  order: 10,
  title: "SHA-256",
  summary: "发出 SHA-256 hex 摘要。参数转换不能解密，只验证规则与提示。",
  features: ["SHA-256","不可逆","hex"],
  proxy: '系统代理或手动代理到 DevPeek。只看 POST /api/transform/sha256，可忽略 /api/crypto/pack。',
  expect: [
    "抓包列表出现 POST，Body.data 是 hex 摘要，不是明文",
    "可按页上参数建加解密规则（MD5 / SHA-256 / HMAC）",
    "参数转换无法从摘要还原明文，详情应提示不可逆或转换失败",
    "本页请求结果里的 received 可与自行计算的摘要对照"
  ],
}
