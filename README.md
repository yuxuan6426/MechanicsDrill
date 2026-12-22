[English](README.en.md) · [练习](https://yuxuan6426.github.io/MechanicsDrill/) · [查题指南](https://yuxuan6426.github.io/MechanicsDrill/guide/) · [Agent](AGENTS.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/reuse/cover-zh-dark.svg">
  <img src="docs/reuse/cover-zh-light.svg" width="100%" alt="理论力学 · 2.13">
</picture>

# 一根细链，两种推导

从半条细链垂在桌边开始。拖动滑块，分别标出下垂段和整条链的质心。画好受力图或写出势能差后，按需展开一种推导。 [打开 2.13](https://yuxuan6426.github.io/MechanicsDrill/?q=2.13) · [交互指南](https://yuxuan6426.github.io/MechanicsDrill/guide/)

## 把题号交给 AI 助手

> 用 https://github.com/yuxuan6426/MechanicsDrill 的现有副本。首次克隆时使用固定目录 `D:/Study/MechanicsDrill` 或 `~/Study/MechanicsDrill`。保留已有改动，先读 AGENTS.md，在仓库根目录用 Node.js 24 运行 `node cli.mjs show 2.13`。只给题面、题图路径和出处，等我作答。不要读取学习记录或私人材料。附实测命令，无法执行就说明原因。

本地查题无需安装网页依赖。以下命令先检索，再读取题面。

```sh
node cli.mjs search "sliding chain"
node cli.mjs show 2.13
```

需要核对时，用 `node cli.mjs show 2.13 energy` 单独读取 **机械能守恒**。

[命令与出处](docs/agent.md) · [agent.json](agent.json) · [llms.txt](llms.txt) · [llms-full.txt](llms-full.txt) · [题目目录](public/questions.json)

同时打开多个标签页时，旧标签页会在保存前检查本地记录。看到冲突提示，请先导出本页数据，再刷新读取较新的记录。

**理论力学考前训练。先在纸上列式，再对照规范推导。**

![MechanicsDrill 的总览、训练入口和章节题库](docs/assets/overview.png)

## 开始练习

题库收录《理论力学教程》第五版相关练习共 18 道，覆盖第二章 **质点系力学**（6 题）、第三章 **刚体力学**（7 题）、第四章 **转动参考系**（3 题）及**第五次作业 · 虚功原理**（2 题）。可按章节、知识点和学习状态筛选，支持顺序、加权随机及无限训练。

| 训练方式 | 操作 |
| --- | --- |
| 输入速刷 | 输入题目指定的数字或表达式。匹配参考写法时自动记为掌握；出现差异时可以逐符号订正并自评。 |
| 纸笔默写 | 独立完成整题后，展开参考结论、完整推导、示意图和阅卷要点。 |
| 易错辨析 | 判断列式或推理是否成立，再看依据。辨析记录单独统计。 |

![提交、订正、加入错题本与重练的实际过程](docs/assets/drill-flow.gif)

参考解答按已知与求、列式、推导、作答组织。速度、力、角速度和单位向量用上标箭头。第 2.13 题可切换动力学与机械能守恒两套推导。

![手机端 2.8 题解答中的速度向量和上标箭头](docs/assets/mobile-solution.png)

答错和不确定的题进入错题本。连续答对 3 次标记为已掌握，复习间隔依次为 1、3、7、14 天。浏览器保存草稿、会话和学习历史。换设备时，在「设置与数据」导出并导入完整 JSON 备份。

## 本地开发

使用 Node.js 24 和 npm。

~~~sh
npm ci
npm run dev
~~~

打开 [本地站点](http://127.0.0.1:5173/MechanicsDrill/)。修改题源后执行 `npm run bank`、`npm run agent:sync` 与 `npm run verify`。主分支检查题库与应用，站点单独从 [gh-pages](https://github.com/yuxuan6426/MechanicsDrill/tree/gh-pages) 发布。

~~~mermaid
flowchart LR
  A[题目 JSON 与解答 Markdown] --> B[题库生成]
  B --> C[React 与 KaTeX 训练页]
  C <--> D[浏览器学习记录]
  D <--> E[JSON 备份]
~~~

界面和训练流程沿用 [PhysDrill](https://github.com/yuxuan6426/PhysDrill)，习题和解答按理论力学改编。应用源码使用 [MIT 许可证](LICENSE)。教材出处和公开素材范围见[题源与工作区](docs/workspace.md)。
