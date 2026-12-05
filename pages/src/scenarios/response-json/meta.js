export default {
  id: 'json',
  group: 'response',
  order: 22,
  title: '整段 JSON',
  summary: '一整段 JSON 先加密成密文字符串，再作为响应正文。解密后可以展开成 JSON。',
  features: ['响应解密', '整段 JSON', 'AES-GCM'],
  algo: 'aes-gcm',
  target: '响应整段正文',
  sendHint: '响应是 text/plain 密文。明文是 {"ok":true,"msg":"hello-devpeek","user":"alice"}。',
  expect: [
    '参数转换的目标选响应整段正文。',
    '解密后的内容可以展开，其中 msg 是 hello-devpeek。',
  ],
}
