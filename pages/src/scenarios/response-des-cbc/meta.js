export default {
  id: 'des-cbc',
  group: 'response',
  order: 5,
  title: 'DES-CBC',
  summary: '响应 JSON.data 为 DES-CBC 密文。本仓库 API 已开 OpenSSL legacy；DevPeek 进程若未开，解密可能失败。',
  features: ['响应解密', 'DES-CBC', 'JSON 字段'],
  proxy: '系统代理到 DevPeek。只看 GET /api/response/des-cbc。',
  expect: [
    '抓包出现 GET /api/response/des-cbc，响应 data 是密文',
    '参数转换打开「响应」，目标 JSON 字段 data，Key / IV 按页上复制',
    '详情「参数转换」产出 hello-devpeek（DevPeek 未开 legacy 时记下失败即可）',
  ],
}
