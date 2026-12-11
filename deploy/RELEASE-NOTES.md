# 部署包

雨云游戏云面板服（无公网 IP / 无 SSH）一键部署包。

## 内容

```
ech0/
├── ech0-bin          由本仓库源码构建的 Ech0（linux amd64）
├── cloudflared       Cloudflare Tunnel 客户端（linux amd64）
├── ech0-amd64        启动脚本：环境变量 + 隧道常驻 + token 读取
├── tunnel-token.txt  空文件，走 Tunnel 时把 token 粘进去
└── 使用说明.txt       完整操作手册
```

## 用法

1. 解压，把 `ech0/` 里的四个文件传进实例根目录的 `ech0/` 文件夹
2. 面板 → 实例设置 → 启动命令，整行替换：

   ```bash
   sh -c 'cd ech0 && chmod +x ech0-amd64 && exec ./ech0-amd64 serve'
   ```

3. 启动实例，控制台出现 `Port: 8080` 即成功
4. 配外网访问：NAT 端口映射（TCP 8080 → 10000 以上），或按说明书 B 路线建 Cloudflare Tunnel
5. 打开站点注册，**第一个账号自动成为管理员（Owner）**

## 说明

- 包里没有任何账号、密钥、数据库、日志或图片，首次启动即全新站点
- ech0-bin 由本仓库源码构建，含一处前端改动：标签上限 3 → 999；登录态保持上游设计（access token 只在内存，靠 HttpOnly refresh cookie 续期）
- Ech0 为 AGPL-3.0，源码即本仓库；cloudflared 为 Apache-2.0
- 隧道默认走 HTTP/2（脚本里 `TUNNEL_PROTOCOL="http2"`）：QUIC/UDP 被限速时不会再反复 timeout，想切回 QUIC 改这一个变量即可
- `deploy/` 下的启动脚本与文档为 MIT
