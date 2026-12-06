# Ech0 · 雨云游戏云面板服部署包

把 [Ech0](https://github.com/lin-snow/Ech0)（自托管个人动态 / 朋友圈）塞进「只有网页面板、没有公网 IP、没有 SSH」的游戏云实例里跑起来。

本仓库是上游 Ech0 的 fork（AGPL-3.0）。发布包里的 `ech0-bin` 就是**上游官方 v6.0.0 原版二进制**，一个字节没改；仓库里额外放了面板服部署层（`deploy/`），以及两处可选的前端改动（只在你自行构建时生效）。

## 下载

👉 **[Releases](https://github.com/qishidanr/Ech0-rainyun/releases)** → 最新一个 `ech0-rainyun.zip`（约 58MB）

包里就是可以直接上传的东西：

```text
ech0/
├── ech0-bin          上游官方 Ech0 v6.0.0（linux amd64，未修改）
├── cloudflared       Cloudflare Tunnel 客户端（走 Tunnel 才用）
├── ech0-amd64        启动脚本（环境变量 + 隧道守护 + token 读取）
├── tunnel-token.txt  空文件，走 Tunnel 时把 token 粘进来
└── 使用说明.txt       逐步操作手册
```

包里没有任何账号、密钥、数据库、日志和图片，第一次启动就是全新站点。

## 快速开始

1. 面板文件管理里在实例根目录新建 `ech0`，把上面四个文件传进去（大文件用 SFTP）
2. 面板 → 实例设置 → 启动命令，整行替换为：

   ```bash
   sh -c 'cd ech0 && chmod +x ech0-amd64 && exec ./ech0-amd64 serve'
   ```

3. 启动实例，控制台出现 `Port: 8080` 即成功
4. 让外网访问，二选一：
   - **A** 网络与 NAT 端口映射：TCP 8080 → 10000 以上端口
   - **B** 建 Cloudflare Tunnel，token 粘进 `ech0/tunnel-token.txt`，Public Hostname 指向 `HTTP://localhost:8080`
5. 打开站点注册，**第一个注册的账号自动成为管理员（Owner）**

完整图文教程见博客《在雨云游戏云面板服部署 Ech0 教程》，离线版在包内 `使用说明.txt`。

## 与上游的差异

源码里只有两处前端改动，其余与上游完全一致。**注意：发布包里的 `ech0-bin` 用的是上游官方原版，这两处改动不会随包生效**——要用就得自己从本仓库源码构建。

**1. 登录态持久化** — `web/src/stores/auth.ts`

access token 原本只存在内存里，刷新页面就丢；这里落到 `localStorage`（键名 `ech0_access_token`），刷新后自动恢复，配合 refresh cookie 静默续期。

**2. 标签数量上限** — `web/src/views/home/modules/TheEditor/TheEditorButtons.vue`

`MAX_TAGS` 从 `3` 改成 `999`，工具提示不再显示 `x/3`。

部署层相关文件全部在 `deploy/`：启动脚本、使用说明、RELEASE-NOTES、出包 workflow。

## 自己出包

打一个 `bundle-v*` tag 即可，GitHub Actions 会下载上游官方 v6.0.0 二进制、配上 `deploy/` 里的文件，拼成 `ech0-rainyun.zip` 并发布 Release：

```bash
git tag bundle-v1.0.1 && git push origin bundle-v1.0.1
```

想让自己那两处改动进包，就把 workflow 里「取上游官方 Ech0 二进制」那一步换回 `docker build -f docker/build.Dockerfile` 从源码构建（提交 `d36abf9` 就是这么做的）。

## 许可

- 仓库主体（Ech0 源码及本仓库的两处改动）：**AGPL-3.0**，见 [LICENSE](LICENSE)，版权归上游作者 lin-snow 及贡献者
- `deploy/` 目录（启动脚本与文档）：**MIT**，见 [deploy/LICENSE](deploy/LICENSE)

AGPL 是 fork 继承来的，不能改。你把打包好的二进制再分发出去时，请保留许可证并指回本仓库源码。
