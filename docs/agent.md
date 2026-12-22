# 离线查题与引用

[English](agent.en.md) · [AGENTS.md](../AGENTS.md) · [JSON](../agent.json)

周衍柏《理论力学教程》第五版。第 2.13 题来自教材第 114 页。第五次作业的 5.1 与 5.2 对应教材 3.1、3.4，需要改用虚功原理。引用时保留这两套编号。

命令只查仓库中的公开题库。力和速度是向量，速率是标量。核对时保留原来的参考系、方向、单位与符号约定。题干与解答保留中文。

## 选择读取范围

使用 Node.js 24，在本地仓库根目录运行。除最后一行外，以下示例不输出解答。

```sh
node cli.mjs list
node cli.mjs search "sliding chain"
node cli.mjs show 2.13
node cli.mjs show 3.30
node cli.mjs show 2.13 energy
```

保留字符串题号。按 `question.methods` 选择一种适用的解法。 solution 规范解答 / Solution · dynamics 动力学 / Dynamics · energy 机械能守恒 / Energy

默认仅有 `question.prompt`, `question.source`, `question.origin`, `figures[].file`，不含 `answer`。 最后一条的出处为 [`sources/solutions/2.13-energy.md`](../sources/solutions/2.13-energy.md)。

成功时退出码为 0，标准输出为 JSON。搜索允许空结果。未知题号 `9.99` 在标准错误返回 `NOT_FOUND`，退出码 2。题库或文件异常时退出码 1。

[无解答目录](../public/questions.json) · [JSON Schema](../public/questions.schema.json) · [课程说明](../docs/workspace.md)

## 维护

先修改题源和英文检索名，再重建。原有题号和浏览器存储键应保持稳定。

```sh
npm ci
npm run bank
npm run agent:sync
npm run verify
```

代码采用 MIT 许可。教材内容保留原有权利，公开题图为自绘示意。
