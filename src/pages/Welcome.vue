<template>
  <section class="panel welcome">
    <h2>参数转换 · 加密案例</h2>
    <ol>
      <li>执行 <code>pnpm install</code> 与 <code>pnpm dev</code>。页面默认 <code>5173</code>，API 默认 <code>4177</code>。</li>
      <li>打开 DevPeek，代理指到本机（默认 <code>8888</code>），浏览器走该代理。</li>
      <li>左侧选一种算法。按页上参数建加解密规则，再对 Body 字段 <code>data</code> 建参数转换。</li>
      <li>点「POST /api/transform/…」发密文。忽略准备密文时的 <code>/api/crypto/pack</code>，只看 transform 那条。</li>
      <li>抓包详情的「参数转换」应出现对照明文 <code>hello-devpeek</code>（摘要类除外，不可逆）。</li>
    </ol>
    <p>
      密钥与主仓库内置算法用例对齐（如 AES Key <code>1234567890123456</code>）。
      URL 固定，方便反复点、对照开/关规则。
    </p>
  </section>
</template>
