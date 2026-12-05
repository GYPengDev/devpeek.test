export default {
  id: "des-cbc",
  group: 'transform',
  order: 5,
  title: "DES-CBC",
  summary: "DES-CBC，8 字节 Key / IV。OpenSSL 3 默认关掉 DES；本仓库 API 会开 legacy 才能出密文。DevPeek 若同样无法解密，记下即可。",
  features: ["DES-CBC","PKCS#7","可逆"],
  proxy: '系统代理或手动代理到 DevPeek。只看 POST /api/transform/des-cbc，可忽略 /api/crypto/pack。',
  expect: [
    "抓包列表出现 POST /api/transform/本场景，Body.data 是密文",
    "加解密规则按页上参数保存后，参数转换能命中 data",
    "详情「参数转换」原始值为密文，产出为 hello-devpeek（或你改过的明文）",
    "重发抽屉改明文后再发，开启重新加密时出去的应是密文"
  ],
}
