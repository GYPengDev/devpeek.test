export default {
  id: "aes-cbc",
  group: 'transform',
  order: 3,
  title: "AES-CBC",
  summary: "AES-128-CBC，Key / IV 与主仓库用例相同。最常见的接口字段加密。",
  features: ["AES-CBC","固定 IV","可逆"],
  proxy: '系统代理或手动代理到 DevPeek。只看 POST /api/transform/aes-cbc，可忽略 /api/crypto/pack。',
  expect: [
    "抓包列表出现 POST /api/transform/本场景，Body.data 是密文",
    "加解密规则按页上参数保存后，参数转换能命中 data",
    "详情「参数转换」原始值为密文，产出为 hello-devpeek（或你改过的明文）",
    "重发抽屉改明文后再发，开启重新加密时出去的应是密文"
  ],
}
