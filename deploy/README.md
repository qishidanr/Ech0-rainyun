# deploy —— 雨云面板服部署包

这个目录是给「只有网页面板、没有公网 IP、没有 SSH」的游戏云实例用的部署附加物，配合本仓库的 Ech0 源码一起构成完整项目。

## 为什么它在一个 fork 里

本仓库是 [lin-snow/Ech0](https://github.com/lin-snow/Ech0) 的 fork（AGPL-3.0），源码只改了两处前端（登录态持久化、标签上限，见根 README）；`deploy/` 是新增的部署层，用来解决面板服的三个具体问题：

1. 面板启动命令只能写一行 → 把环境变量、隧道守护全塞进 `ech0-amd64`
2. 云服务商不允许入站端口 / NAT 会老化 → 用 Cloudflare Tunnel 主动外连
3. 小白不知道怎么配 → `使用说明.txt` 写了逐步操作

## 文件

| 文件 | 作用 |
| --- | --- |
| `ech0-amd64` | 启动脚本：设环境变量、必要时拉起 cloudflared、最后 `exec` 主程序 |
| `tunnel-token.txt` | 空文件，走 Cloudflare Tunnel 时把 token 粘进来（脚本自动读取并去掉 CRLF） |
| `使用说明.txt` | 面向新手的完整操作手册（NAT / Tunnel 两条路线、对象存储、备份升级回滚） |

## 用法

1. 用本仓库源码构建 linux 二进制（或用上游 Release 的官方二进制），命名 `ech0-bin`
2. 把 `ech0-bin`、`cloudflared`、`ech0-amd64`、`tunnel-token.txt` 传进实例的 `ech0/` 目录
3. 面板启动命令：

   ```bash
   sh -c 'cd ech0 && chmod +x ech0-amd64 && exec ./ech0-amd64 serve'
   ```

4. 首次访问注册的账号自动成为管理员（Owner）

## 许可

- 本目录（脚本与文档）：**MIT**，见 [LICENSE](LICENSE)
- 本仓库其余部分（Ech0 源码）：**AGPL-3.0**，见仓库根目录 `LICENSE`

注意：把 Ech0 的二进制分发给别人时（比如做成一键包），必须随附 AGPL-3.0 许可证并指明对应源码；如果分发的是改过的版本，还要公开改动物。用本 fork 的源码自己构建并发布，天然满足这一点。
