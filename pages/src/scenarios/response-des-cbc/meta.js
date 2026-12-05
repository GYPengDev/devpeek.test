export default {
  id: 'des-cbc',
  group: 'response',
  order: 5,
  title: 'DES-CBC',
  summary: '响应 JSON 的 data 是 DES-CBC 密文。部分环境默认关闭 DES，DevPeek 若解不开，先确认本机允许这个算法。',
  features: ['响应解密', 'DES-CBC', 'JSON 字段'],
  expect: [
    '抓包详情的「参数转换」里，响应原始值是密文，产出是你填的明文。',
    '请求本身没有密文。',
  ],
}
