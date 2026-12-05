<template>
  <section class="panel welcome">
    <h1>请求与响应参数转换</h1>
    <p>左侧两组：请求解密（POST 密文字段）和响应解密（GET，密文在回包里）。浏览器走 DevPeek 代理（默认 <code>8888</code>）。</p>
    <h3>请求解密</h3>
    <ol>
      <li>在仓库根执行 <code>pnpm install</code> 与 <code>pnpm dev</code>。用局域网 IP 打开页面（默认端口 <code>5173</code>），<code>/api</code> 由页面同源转到本机 Worker <code>8787</code>，这样 DevPeek 才能抓到。</li>
      <li>按页上参数建加解密规则，再对 Body 字段 <code>data</code> 建<strong>请求</strong>参数转换。</li>
      <li>点「POST /api/transform/…」发密文。忽略准备密文时的 <code>/api/crypto/pack</code>。</li>
      <li>抓包详情的「参数转换」应出现对照明文 <code>hello-devpeek</code>（摘要类除外）。</li>
    </ol>
    <h3>响应解密</h3>
    <ol>
      <li>同一套密钥，规则改配<strong>响应</strong>：JSON 字段 <code>data</code>，或形状页写的整段 / <code>result.data</code>。</li>
      <li>点「GET /api/response/…」。请求无密文；只看响应体。</li>
      <li>详情响应体应切到「参数转换」，产出 <code>hello-devpeek</code>。</li>
      <li>形状页：整段密文、嵌套字段、整段 JSON 为正常路径；数组路径、octet-stream 为已知边界（预期解不开 / 跳过）。</li>
    </ol>
    <p>
      密钥与主仓库内置算法用例对齐（如 AES Key <code>1234567890123456</code>）。
      URL 固定，方便反复点、对照开/关规则。
    </p>
  </section>
</template>
