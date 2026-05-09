# Vibe Frontend Deploy Skill

公开版 skill，用来帮助非技术同事把前端工具接入团队共享的 React/Vite monorepo，并准备好 MR/PR 交付。

## 适合什么场景

- 你做了一个前端小工具，想挂到团队统一入口。
- 你要迭代一个已经在 monorepo 里的工具。
- 你不想自己处理 Git 分支、路由、构建和 MR 说明。

## 怎么安装

如果你的 IDE 或 agent 工具支持从 GitHub 安装 skill，直接提供这个公开仓库链接即可。

如果需要手动安装，把 `vibe-frontend-deploy/` 文件夹复制到你的工具所要求的 skills 目录。

安装公开 GitHub skill 不需要 GitHub 权限。只有在执行公司仓库的拉取、推送、MR、部署交接时，才需要你本机已经具备对应公司网络和仓库权限。

## 怎么使用

安装后，可以这样对 IDE 说：

```text
用 $vibe-frontend-deploy 把这个前端工具接入我们的共享 monorepo，路径用 /my_tool。
```

或者：

```text
用 $vibe-frontend-deploy 迭代 monorepo 里已有的这个工具，改完帮我验证并准备 MR。
```

## 它会做什么

- 读取目标 monorepo 的 `AGENTS.md`、README、package 和路由配置。
- 识别 Vite base path、应用目录、已有路由和验证命令。
- 按目标仓库规则开发或接入前端工具。
- 创建/使用功能分支，准备提交和 MR/PR 说明。
- 明确告诉你哪些验证已通过，哪些部署动作还需要有权限的人处理。

## 安全边界

- 这个公开仓库不包含任何公司内网链接、内部仓库地址、部署平台地址或密钥。
- skill 不会默认直接发布生产环境。
- skill 不会默认提交到 `main` 或 `master`。
- skill 不会默认修改生产配置或密钥文件。

## 本仓库维护

```bash
npm test
node /path/to/skill-creator/scripts/quick_validate.py vibe-frontend-deploy
```

`npm test` 会验证只读检查脚本和公开脱敏要求。
