# DevPeek 功能测试 Demo

内部场景目录，覆盖 **参数转换** 的请求解密与响应解密。左侧选场景，右侧发真实流量，对照 DevPeek 解密结果。

## 运行

```bash
pnpm install
pnpm dev
```

| 服务 | 默认地址 |
| --- | --- |
| 场景页 | http://127.0.0.1:5173 |
| API | http://172.20.3.82:4177 |

浏览器走 DevPeek 代理（默认 `8888`）。

## 案例

### 请求解密

每种算法一页，请求体都是 `{"data":"<密文或摘要>"}`，对照明文默认 `hello-devpeek`。

| 场景 | 路由 | DevPeek 算法 |
| --- | --- | --- |
| Base64 | `#/transform/base64` | Base64 |
| AES-ECB | `#/transform/aes-ecb` | AES-ECB |
| AES-CBC | `#/transform/aes-cbc` | AES-CBC |
| AES 多参数 Form | `#/transform/aes-form-multi` | AES-ECB 双密钥，请求/响应各 4 个 urlencoded 字段 |
| AES-GCM | `#/transform/aes-gcm` | AES-GCM（Tag 拼接在密文末尾） |
| DES-CBC | `#/transform/des-cbc` | DES-CBC |
| 3DES-CBC | `#/transform/3des-cbc` | 3DES-CBC |
| RSA PKCS#1 | `#/transform/rsa-pkcs1` | RSA / PKCS#1 |
| RSA OAEP | `#/transform/rsa-oaep` | RSA / OAEP SHA-256 |
| MD5 | `#/transform/md5` | MD5（不可逆） |
| SHA-256 | `#/transform/sha256` | SHA-256（不可逆） |
| HMAC-SHA256 | `#/transform/hmac-sha256` | HMAC-SHA256（不可逆） |

密钥与主仓库 `tests/unit/conversion` 用例一致。RSA 演示密钥在 `src/lib/rsaDemoKeys.js`。

准备密文会先打 `POST /api/crypto/pack`，真正给参数转换看的是 `POST /api/transform/<id>`。多参数 Form 页走 `POST /api/crypto/pack-form-multi` 与 `POST /api/transform/aes-form-multi`。

### 响应解密

GET，请求无密文。可逆算法一页，回包 `{"data":"<密文>"}`。形状页用 AES-GCM 测落点。

| 场景 | 路由 | 测什么 |
| --- | --- | --- |
| Base64 … RSA OAEP | `#/response/<id>` | 响应 JSON 字段 `data` |
| 整段密文 | `#/response/whole` | 响应整段正文（text/plain） |
| 嵌套字段 | `#/response/nested` | `result.data` |
| 整段 JSON | `#/response/json` | 整段加密后的 JSON 对象，解密后应能展开 |
| 数组路径 | `#/response/array` | `list[0].data`，当前不支持（预期失败） |
| octet-stream | `#/response/octet` | `Content-Type: application/octet-stream`，当前跳过 |

真正给响应转换看的是 `GET /api/response/<id>` 或 `GET /api/response-shape/<shape>`。

DES-CBC 在 OpenSSL 3 默认不可用。`pnpm dev` / `pnpm dev:api` 已加上 `--openssl-legacy-provider`，保证本仓库能发出密文。DevPeek 进程若未开 legacy，解密可能失败。

RSA PKCS#1 私钥解密在 Node 20+ 可能被禁用（CVE-2023-46809）；本页仍会发出密文，OAEP 页可完整往返。

## 加场景

`src/scenarios/<id>/` 增加 `meta.js` + `Page.vue`，并在 `server/lib/demoCrypto.mjs`、`src/lib/transformCases.js` 补同一套参数。响应形状页走 `server/routes/http.mjs` 的 `/api/response-shape/`。
