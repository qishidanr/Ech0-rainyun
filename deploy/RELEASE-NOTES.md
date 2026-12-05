# 部署包 bundle-v1.0.0

雨云游戏云面板服（无公网 IP / 无 SSH）一键部署包。

## 内容

```
ech0/
├── ech0-bin          官方 Ech0 v6.0.0（linux amd64，未修改）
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
- Ech0 为 AGPL-3.0（源码见 [lin-snow/Ech0](https://github.com/lin-snow/Ech0)，本仓库 `v6.0.0` 源码一致）
- cloudflared 为 Apache-2.0
- `deploy/` 下的启动脚本与文档为 MIT
