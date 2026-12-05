# DevPeek 功能测试 Demo

场景目录，覆盖 **参数转换** 的请求解密与响应解密。左侧选场景，右侧发真实流量，对照 DevPeek 解密结果。

仓库里是两个服务：

| 目录 | 部署 |
| --- | --- |
| `pages/` | Vite 场景页，构建后由 Worker 挂到 `/playground` |
| `worker/` | Cloudflare Worker。页面、`/api` 与 `/ws/echo` |

密钥和字段表在 `pages/src/lib/`，Worker 直接引用，避免两套参数。

## 运行

```bash
pnpm install
pnpm dev
```

| 服务 | 默认地址 |
| --- | --- |
| 场景页 | http://127.0.0.1:5173 ，并用局域网 IP 打开 |
| Worker | http://127.0.0.1:8787 |

页面把 `/api`、`/ws` 代理到 Worker，浏览器只看见页面这一源。用局域网 IP 打开，请求才会走出本机回环，DevPeek 系统代理（默认 `8888`）才能抓到。

## 发布

对外只有 `https://devpeek.ypgao.com/playground`。推送到 `master` 后，Cloudflare 先 `pnpm --dir pages build`，再 `pnpm --dir worker run deploy`。这里必须写 `run`，否则 pnpm 会把它当成自己的 `deploy` 命令。

页面和接口都在这个路径下：`/playground/api/*`、`/playground/ws/*` 进 Worker 逻辑，其余 `/playground/*` 是场景页。主站其它路径不动。本地开发仍是 `http://127.0.0.1:5173` 和 `/api`。

场景使用普通路径，例如线上 `https://devpeek.ypgao.com/playground/transform/aes-cbc`。旧书签里的 `#/transform/aes-cbc` 打开后会落到同一路径。目录在 `/playground/sitemap.xml`。

## 案例

### 请求解密

每种算法一页，请求体都是 `{"data":"<密文或摘要>"}`，对照明文默认 `hello-devpeek`。

| 场景 | 路由 | DevPeek 算法 |
| --- | --- | --- |
| Base64 | `/transform/base64` | Base64 |
| AES-ECB | `/transform/aes-ecb` | AES-ECB |
| AES-CBC | `/transform/aes-cbc` | AES-CBC |
| AES 多参数 Form | `/transform/aes-form-multi` | AES-ECB 双密钥，请求/响应各 4 个 urlencoded 字段 |
| AES-GCM | `/transform/aes-gcm` | AES-GCM（Tag 拼接在密文末尾） |
| DES-CBC | `/transform/des-cbc` | DES-CBC |
| 3DES-CBC | `/transform/3des-cbc` | 3DES-CBC |
| RSA PKCS#1 | `/transform/rsa-pkcs1` | RSA / PKCS#1 |
| RSA OAEP | `/transform/rsa-oaep` | RSA / OAEP SHA-256 |
| MD5 | `/transform/md5` | MD5（不可逆） |
| SHA-256 | `/transform/sha256` | SHA-256（不可逆） |
| HMAC-SHA256 | `/transform/hmac-sha256` | HMAC-SHA256（不可逆） |

密钥与主仓库 `tests/unit/conversion` 用例一致。RSA 演示密钥在 `pages/src/lib/rsaDemoKeys.js`。

准备密文会先打 `POST /api/crypto/pack`，真正给参数转换看的是 `POST /api/transform/<id>`。多参数 Form 页走 `POST /api/crypto/pack-form-multi` 与 `POST /api/transform/aes-form-multi`。

### 响应解密

GET，请求无密文。可逆算法一页，回包 `{"data":"<密文>"}`。形状页用 AES-GCM 测落点。

| 场景 | 路由 | 测什么 |
| --- | --- | --- |
| Base64 … RSA OAEP | `/response/<id>` | 响应 JSON 字段 `data` |
| 整段密文 | `/response/whole` | 响应整段正文（text/plain） |
| 嵌套字段 | `/response/nested` | `result.data` |
| 整段 JSON | `/response/json` | 整段加密后的 JSON 对象，解密后应能展开 |
| 数组路径 | `/response/array` | `list[0].data`，当前不支持（预期失败） |
| octet-stream | `/response/octet` | `Content-Type: application/octet-stream`，当前跳过 |

真正给响应转换看的是 `GET /api/response/<id>` 或 `GET /api/response-shape/<shape>`。

DES-CBC、3DES 走 Worker 里的 `node:crypto`（`nodejs_compat`）。DevPeek 进程若未开 legacy provider，解密可能失败。

RSA PKCS#1 私钥解密在 Node 20+ 可能被禁用（CVE-2023-46809）；本页仍会发出密文，OAEP 页可完整往返。

## 加场景

`pages/src/scenarios/<id>/` 增加 `meta.js` + `Page.vue`，并在 `worker/src/demoCrypto.mjs`、`pages/src/lib/transformCases.js` 补同一套参数。响应形状页走 `worker/src/http.mjs` 的 `/api/response-shape/`。
