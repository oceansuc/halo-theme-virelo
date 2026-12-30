# Virelo

<p align="center">
  <img src="templates/assets/img/virelo-logo.svg" alt="Virelo" width="420">
</p>

<p align="center">
  一款面向 <a href="https://www.halo.run/">Halo</a> 的现代化博客主题。
</p>

<p align="center">
  <a href="https://github.com/oceansuc/halo-theme-virelo">项目仓库</a>
  ·
  <a href="https://github.com/oceansuc/halo-theme-virelo/issues">问题反馈</a>
</p>

Virelo 注重清晰的阅读体验、灵活的后台配置与桌面及移动设备适配，适合个人博客和内容展示网站。

## 功能特性

- 卡片式布局与响应式页面
- 浅色和深色显示模式
- 文章目录、相关文章与代码高亮
- 博主信息及站点展示配置
- 支持搜索、评论、友链、瞬间和图库等 Halo 插件扩展
- 自定义标签样式与独立页面模板

部分功能需要安装并配置对应的 Halo 插件。

## 环境要求

- Halo 2.22.2 或更高版本，具体要求以 [theme.yaml](theme.yaml) 为准
- 使用可选功能时，需要安装相应的 Halo 插件

## 安装

1. 从项目的 Releases 下载 Virelo 主题安装包；也可以按下方「开发与构建」说明自行构建。
2. 进入 Halo 后台「外观 → 主题」，使用主题安装入口上传安装包。
3. 启用 Virelo，进入主题设置，根据站点需求完成配置。

## 配置说明

- 首次安装或升级后，进入主题设置检查配置并保存。
- 搜索、评论、友链、瞬间和图库等扩展功能需要对应插件支持。
- 菜单图标可按配置要求填写图标字体及图标类名。
- 自定义标签的使用方法请查看[自定义标签文档](docs/docs/theme-style/custom-labels.md)。
- 切换主题或升级前，建议备份 Halo 数据及主题配置。

## 开发与构建

项目使用 pnpm 管理前端构建依赖，使用 Rolldown 编译主题脚本与样式，并通过 `@halo-dev/theme-package-cli` 生成 Halo 主题安装包。

```bash
pnpm install --frozen-lockfile
pnpm build
```

构建命令会先执行资源编译，再调用 `theme-package` 打包。当前 `theme.yaml` 版本为 `1.5.0`，默认生成的安装包为 `dist/theme-Virelo-1.5.0.zip`。ZIP 根目录应直接包含 `theme.yaml`、`settings.yaml`、`annotation-setting.yaml`、`LICENSE` 和 `templates/`。请上传该 ZIP 到 Halo；不要上传 GitHub 源码 ZIP，也不要将 Gradle JAR 当作主题安装包。

## 文档

文档源码位于 `docs/docs/`，使用 VitePress 构建。

## 许可

本仓库包含第三方开源代码及其适用的许可声明。使用、修改或再分发前，请阅读仓库中的 [LICENSE](LICENSE) 及相关许可文件，并遵守其适用条款。
