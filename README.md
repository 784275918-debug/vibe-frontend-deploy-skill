# Vibe Frontend Deploy Skill

公开版 skill，用来帮助非技术同事把前端工具接入团队共享的 React/Vite monorepo，并准备好 MR/PR 交付。

## 适合什么场景

- 你做了一个前端小工具，想挂到团队统一入口。
- 你要迭代一个已经在 monorepo 里的工具。
- 你不想自己处理 Git 分支、路由、构建和 MR 说明。

## 两步使用

第一步：把这个公开 GitHub 链接交给 Trae、Codex 或你的 IDE 工具，让它安装这个 skill。

```text
安装这个 skill：https://github.com/784275918-debug/vibe-frontend-deploy-skill
```

第二步：安装完成后，直接让它帮你部署。

```text
用 $vibe-frontend-deploy 帮我部署这个前端应用。
```

如果是改已有应用，也可以说：

```text
用 $vibe-frontend-deploy 帮我迭代并部署这个已有应用。
```

你不需要提前知道 Git、分支、路由或部署路径。skill 会先读取目标仓库规则，再决定怎么接入；如果确实缺少必要信息，它会用普通话问你。

安装公开 GitHub skill 不需要 GitHub 权限。只有在执行公司仓库的拉取、推送、MR、部署交接时，才需要你本机已经具备对应公司网络和仓库权限。

## 它会做什么

- 读取目标 monorepo 的 `AGENTS.md`、README、package 和路由配置。
- 识别应用目录、已有入口、页面访问位置和验证命令。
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
