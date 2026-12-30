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
- 较早版本可能因文章元数据表单使用随机资源名称而累积重复的 `AnnotationSetting`。当前版本已改为固定名称，后续重载会复用资源；历史重复项不会自动删除。如后台已有重复表单，请先备份，再在 Halo 的系统资源管理中核对并手动清理旧的 `annotation-setting-*` 资源，勿删除当前 `theme-Virelo-*-annotation-setting` 资源。

## 开发与构建

项目使用 pnpm 管理前端构建依赖，使用 Rolldown 编译主题脚本与样式，并通过 `@halo-dev/theme-package-cli` 生成 Halo 主题安装包。

```bash
pnpm install --frozen-lockfile
pnpm build
```

构建命令会先执行资源编译，再调用 `theme-package` 打包。当前 `theme.yaml` 版本为 `1.5.0`，默认生成的安装包为 `dist/theme-Virelo-1.5.0.zip`。ZIP 根目录应直接包含 `theme.yaml`、`settings.yaml`、`annotation-setting.yaml`、`LICENSE` 和 `templates/`。请上传该 ZIP 到 Halo；不要将 GitHub 源码 ZIP 当作主题安装包。

## 文档

文档源码位于 `docs/docs/`，使用 VitePress 构建。

## 来源与致谢

Virelo 是基于现有开源主题进行的二次修改，并非从零原创：

- [Halo Theme Joe3](https://github.com/jiewenhuang/halo-theme-joe3.0)：Virelo 直接改编的上游项目，维护者为 Jiewenhuang。
- [Halo Theme Joe2.0](https://github.com/qinhua/halo-theme-joe2.0)：Joe3 上游 README 说明其适配自该项目，作者为 Qinhua。
- [Typecho Themes Joe](https://github.com/HaoOuBa/Joe)：Joe2.0 项目说明其 Halo 移植源自该主题，原作者为 HaoOuBa。

感谢以上项目作者，以及 Halo、theme-starter 和上游致谢中列出的其他开源项目。

Virelo 的修改包括独立主题标识、品牌素材、模板与资源路径调整、部分代码修正、文档和构建流程整理。主题元数据中的 Oceansuc 表示 Virelo 当前维护者，不代表上述上游作品的原作者。

## 许可

本项目保留上游 Joe3 使用的 **Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International（CC BY-NC-SA 4.0）** 许可。再使用或分发时，请保留来源与作者归属、注明修改，并遵守署名、非商业使用和相同方式共享等条款。完整文本见 [LICENSE](LICENSE)。


