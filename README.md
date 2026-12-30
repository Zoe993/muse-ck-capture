# Muse Cookie 抓取（Surge · 叠号导入）

精准抓 `muse.ai` 与 `meta.com` 请求头里的完整 Cookie，用于粘贴到「叠号」的 Muse 账号导入框。仅存本机 `$persistentStore`，不联网、不外发、不改写请求。

## 远程订阅（固定链接，不含版本号）

Surge → 模块 → 安装新模块，粘贴：

```
https://raw.githubusercontent.com/Zoe993/muse-ck-capture/main/muse-ck.sgmodule
```

> 更新约定：以后更新只覆盖 `muse-ck.sgmodule` 与 `muse-ck.js`，订阅链接保持不变；版本号只写在模块 `#!desc` 说明里。

## 使用

1. 开启 MITM 并安装/信任 Surge CA 证书
2. 在浏览器/设备登录 [muse.ai](https://muse.ai) 与 `accountscenter.meta.com`，触发业务请求
3. 在 Surge 日志分别复制两行：
   - `[Muse] ck:完整值 @域名` → 对应 `.muse.ai` 的 Cookie
   - `[Meta] ck:完整值 @域名` → 对应 `.meta.com` 的 Cookie
4. 把两段上下拼接到叠号「+ 新增 Muse 账号 → 导入 Cookie」框，点击「创建并打开」

> 只导入 `muse.ai` 也能对话，但无法自动识别邮箱；两域一起导入才能自动识别真实邮箱、Meta 账户保持登录态。

## 说明

- 无 Cookie 的请求显示 `[Muse/Meta] ck（最近一次获取）:...`
- 通知 1 分钟内内容不变不重复
- 仅供本人账号自用，勿用于他人流量
