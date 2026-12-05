<template>
  <section class="panel welcome">
    <h1>请求与响应参数转换</h1>
    <p>
      这里用固定地址发出真实的加密请求。把系统代理指到 DevPeek（默认 <code>8888</code>），按页面上的参数建好规则，发送后到抓包详情的「参数转换」里看明文。
    </p>
    <p>
      规则怎么配，见
      <a href="https://devpeek.ypgao.com/docs/param-transform/">参数转换文档</a>。
    </p>
    <h3>请求解密</h3>
    <p>
      密文在 POST 的 Body 里，一般是字段 <code>data</code>。复制页上的密钥，建一条加解密配置，再对这个地址的请求做参数转换。
    </p>
    <h3>响应解密</h3>
    <p>
      请求本身没有密文。服务端把密文放在响应里：常见是 JSON 字段 <code>data</code>，也有整段正文或嵌套字段。规则要配在响应上。
    </p>
    <p>
      可逆算法开启重新加密后，可以在调试 API 里改明文再发。MD5、SHA-256、HMAC 只能查看，不能从摘要改回去。
    </p>
  </section>
</template>
