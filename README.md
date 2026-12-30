# Virelo

<p align="center">
  <img src="templates/assets/img/virelo-logo.svg" alt="Virelo" width="420">
</p>

<p align="center">
  A modern, responsive theme for <a href="https://www.halo.run/">Halo</a>.
</p>

<p align="center">
  <a href="https://github.com/oceansuc/halo-theme-virelo">Source</a>
  ·
  <a href="https://github.com/oceansuc/halo-theme-virelo/issues">Issues</a>
</p>

Virelo is an independently maintained Halo blog theme focused on a clean reading experience, flexible configuration, and responsive layouts. It is maintained by [Oceansuc](https://github.com/oceansuc).

> **Project status:** Virelo is a rebranded and independently maintained derivative of Halo Theme Joe3. It retains upstream components and compatibility identifiers; it is not a ground-up rewrite.

## Features

- Card-based layout and responsive design
- Light and dark appearance modes
- Article table of contents and related posts
- Syntax highlighting and code-copy support
- Search, comments, links, moments, and photo features through compatible Halo plugins
- Theme settings for layout, author information, and site presentation
- Custom label styles and page templates

Some features depend on compatible Halo plugins and must be configured separately.

## Requirements

- Halo 2.22.2 or later (see the version requirement in [theme.yaml](theme.yaml))
- Compatible Halo plugins for optional search, comments, links, moments, and photo features

## Installation

1. Download the source archive from the [Virelo repository](https://github.com/oceansuc/halo-theme-virelo) using **Code → Download ZIP**.
2. In the Halo Console, open **Appearance → Themes**.
3. Install the theme archive using Halo's theme installation interface.
4. Activate **Virelo** and open its settings to configure the theme.

If Halo does not accept the source archive directly, use the project's supported build/package workflow to create an installable theme archive before uploading.

## Configuration notes

- After the first installation or upgrade, open the theme settings and save the configuration once.
- Optional features such as search, comments, friend links, moments, and photo galleries require their corresponding plugins.
- Menu icons can be configured with iconfont-compatible font family and icon class values.
- Custom label styles are intended to be used in HTML content. See the existing [custom labels guide](docs/docs/theme-style/custom-labels.md).
- Back up your Halo theme settings before upgrading or switching theme versions.

## Development

The source is a Gradle-based Halo theme project. The Gradle project name is `halo-theme-virelo`. Build tasks and packaging depend on the project's Gradle configuration and the Halo theme starter conventions; consult the repository files before running a build.

## Documentation

Documentation source is in [docs/docs](docs/docs/). The VitePress site is configured with the base path `/halo-theme-virelo/`; a published documentation URL will be added once GitHub Pages or another hosting target is configured.

## Contributing

Issues and pull requests are welcome. Please include reproduction steps for bug reports and describe the Halo version, theme version, and relevant plugin versions when applicable.

## Credits and license

Virelo is derived from [Halo Theme Joe3](https://github.com/jiewenhuang/halo-theme-joe3.0), which was adapted from [Halo Theme Joe2.0](https://github.com/qinhua/halo-theme-joe2.0). The project also builds on the Halo theme ecosystem and related open-source projects. Their original authors and contributors retain their respective credits.

This repository retains the upstream **CC BY-NC-SA 4.0** license. Please read [LICENSE](LICENSE) before using, modifying, or redistributing the theme. Virelo branding does not remove or replace the original attribution and license obligations.
