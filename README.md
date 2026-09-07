# DevPeek 功能测试 Demo

内部场景目录，当前只覆盖 **参数转换** 的各内置加密方式。左侧选算法，右侧发带密文字段的真实请求，对照 DevPeek 解密结果。

## 运行

```bash
pnpm install
pnpm dev
```

| 服务 | 默认地址 |
| --- | --- |
| 场景页 | http://127.0.0.1:5173 |
| API | http://127.0.0.1:4177 |

浏览器走 DevPeek 代理（默认 `8888`）。

## 案例

每种算法一页，请求体都是 `{"data":"<密文或摘要>"}`，对照明文默认 `hello-devpeek`。

| 场景 | 路由 | DevPeek 算法 |
| --- | --- | --- |
| Base64 | `#/transform/base64` | Base64 |
| AES-ECB | `#/transform/aes-ecb` | AES-ECB |
| AES-CBC | `#/transform/aes-cbc` | AES-CBC |
| AES-GCM | `#/transform/aes-gcm` | AES-GCM（Tag 拼接在密文末尾） |
| DES-CBC | `#/transform/des-cbc` | DES-CBC |
| 3DES-CBC | `#/transform/3des-cbc` | 3DES-CBC |
| RSA PKCS#1 | `#/transform/rsa-pkcs1` | RSA / PKCS#1 |
| RSA OAEP | `#/transform/rsa-oaep` | RSA / OAEP SHA-256 |
| MD5 | `#/transform/md5` | MD5（不可逆） |
| SHA-256 | `#/transform/sha256` | SHA-256（不可逆） |
| HMAC-SHA256 | `#/transform/hmac-sha256` | HMAC-SHA256（不可逆） |

密钥与主仓库 `tests/unit/conversion` 用例一致。RSA 演示密钥在 `src/lib/rsaDemoKeys.js`。

准备密文会先打 `POST /api/crypto/pack`，真正给参数转换看的是 `POST /api/transform/<id>`。

DES-CBC 在 OpenSSL 3 默认不可用。`pnpm dev` / `pnpm dev:api` 已加上 `--openssl-legacy-provider`，保证本仓库能发出密文。DevPeek 进程若未开 legacy，解密可能失败。

RSA PKCS#1 私钥解密在 Node 20+ 可能被禁用（CVE-2023-46809）；本页仍会发出密文，OAEP 页可完整往返。

## 加场景

`src/scenarios/<id>/` 增加 `meta.js` + `Page.vue`，并在 `server/lib/demoCrypto.mjs`、`src/lib/transformCases.js` 补同一套参数。
