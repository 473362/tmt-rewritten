# TMT 重写版

![License](https://img.shields.io/badge/License-MIT-yellow.svg)
![Vue](https://img.shields.io/badge/Vue-3.5.28-42b883.svg)

这是 The Modding Tree (TMT) 的现代 Vue 3 重写版——一个灵活的<sub>很难上手的</sub>增量游戏构建框架。

这个项目是一个全新的实现，灵感来自 Acamaeda 的原版 The Modding Tree。它保留了核心概念（层级、升级、~~挑战~~等），同时采用<sub>很难的</sub>现代前端技术，提供更好的开发体验、更高的性能以及更大的灵活性。

---

## ✨ 功能

- 🧩 **基于组件的 UI** – 使用 Vue 3 单文件组件（`.vue`）构建你的游戏界面。不再需要基于字符串的 `tabFormat` DSL。<p style=color:red>但是我学不会Vue3，所以我需要基于字符串的 `tabFormat` DSL</p>
- ⚡ **响应式设计** – 利用 Vue 的细粒度响应式实现自动 UI 更新，仅在需要时刷新。
- 📦 **~~丰富的~~内置组件** – 预制组件包括升级、里程碑、~~挑战~~、~~可~~购~~买~~物~~品~~、~~进度条~~、~~网~~格等——可直接使用或扩展（即将推出）。~~<p style=color:red>我等不急了</p>~~
- 🔧 **简单的 JavaScript 配置** – 用纯 JavaScript 编写你的层级设计，同时完全访问 Vue 的 Composition API。<p style=color:red>我不会用Composition API</p>
- 🚀 **性能优化** – 对大型网格使用虚拟滚动、按需加载组件，减少不必要的重新渲染。
- 🌈 **可定制主题** – 使用 CSS 变量快速改变游戏的外观，或者编写自己的样式。

> 注意：这个项目没有复制原版 TMT 的任何代码。它是一个从零开始的重写，使用现代 Web 技术 ~~，同时保留了让 TMT 如此受欢迎的熟悉设计模式~~。
> <p style=color:red>如此受欢迎的熟悉设计模式在于做TMT要的东西很少</p>

---

## 🚀 快速开始

### 前置条件

- Node.js 18 及 npm/yarn/pnpm
- Vue 3 基础知识（推荐使用 Composition API）
<p style=color:red>要求还是太高了</p>


### 安装

```bash
# 克隆仓库（或使用你自己的模板）
git clone https://github.com/aquamarine/tmt-rewritten.git
cd tmt-rewritten

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

~~打开 [http://localhost:8080](http://localhost:8080) 查看你的游戏。~~

---

## 📖 文档

**目前没有文档。**
<p style=color:red>f**k<br>
忍不了了，我直接去写文档
</p>

---

## 🔄 从原版 TMT 迁移

现有 mod 的迁移指南正在规划中。
<p style=color:red>我不觉得现有 mod 很卡啊，有必要迁移吗？<br>
中心化吗？那直接序列化所有 mod ，最好需要基于字符串的 `tabFormat` DSL
</p>

---

## ~~🧪 示例游戏~~

~~查看 `example/` 目录（或初始演示）了解使用 TMT 重写版构建的完整功能增量游戏。~~

---

## 🤝 贡献

欢迎贡献！请在提交拉取请求前阅读我们的贡献指南。

- **报告 Bug** – 打开 issue，并提供清晰的描述和复现步骤。
- **提出功能建议** – 我们很想听到你的想法！打开一个功能请求 issue。
- **代码贡献** – Fork 仓库，创建分支，并提交 PR。

[长城看到我打不开issue]: #

---

## 📄 许可证

本项目使用 MIT 许可证授权。详情请参见 [LICENSE](LICENSE) 文件。

---

## 🙏 致谢

- Acamaeda – 感谢创建原版 The Modding Tree 并激发了本次重写。
- 优秀的 Vue.js 和 Vite 社区。
- 所有贡献者和测试人员。


---

祝你愉快地 modding! 🎮
