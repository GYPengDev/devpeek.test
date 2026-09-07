export default {
  id: "rsa-pkcs1",
  group: 'transform',
  order: 7,
  title: "RSA PKCS#1",
  summary: "RSA 公钥加密、私钥解密，填充 PKCS#1。页上提供演示 PEM。Node 20 起私钥解密 PKCS#1 可能被禁，以 DevPeek 实际结果为准。",
  features: ["RSA","PKCS#1","公私钥"],
  proxy: '系统代理或手动代理到 DevPeek。只看 POST /api/transform/rsa-pkcs1，可忽略 /api/crypto/pack。',
  expect: [
    "抓包列表出现 POST /api/transform/本场景，Body.data 是密文",
    "加解密规则按页上参数保存后，参数转换能命中 data",
    "详情「参数转换」原始值为密文，产出为 hello-devpeek（或你改过的明文）",
    "重发抽屉改明文后再发，开启重新加密时出去的应是密文"
  ],
}
