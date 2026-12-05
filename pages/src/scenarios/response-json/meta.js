export default {
  id: 'json',
  group: 'response',
  order: 22,
  title: '整段 JSON',
  summary: '把一整段 JSON 对象加密成密文字符串再作为响应体。解密后应能当 JSON 树展开。',
  features: ['响应解密', '整段 JSON', 'AES-GCM'],
  algo: 'aes-gcm',
  target: '响应整段正文',
  sendHint: '响应是 text/plain 密文；明文是 {"ok":true,"msg":"hello-devpeek","user":"alice"}。',
  proxy: '系统代理到 DevPeek。只看 GET /api/response-shape/json。',
  expect: [
    '抓包出现 GET /api/response-shape/json，响应体是密文，Content-Type 不是 json',
    '参数转换打开「响应」，目标整段正文，算法 AES-GCM',
    '详情「参数转换」产出可展开的 JSON：ok / msg / user，msg 为 hello-devpeek',
  ],
}
