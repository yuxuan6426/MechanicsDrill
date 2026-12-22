# Offline lookup and citations

[简体中文](agent.md) · [AGENTS.md](../AGENTS.md) · [JSON](../agent.json)

The source is the fifth edition of Zhou Yanbai’s Theoretical Mechanics. Problem 2.13 is on page 114. Assignment problems 5.1 and 5.2 revisit textbook problems 3.1 and 3.4 using virtual work. Cite both IDs.

Commands read the public bank offline. Distinguish velocity from speed. Preserve reference frames, directions, units and sign conventions. The problems and solutions are in Chinese.

## Choose what to retrieve

Run at the repository root with Node.js 24. Only the final example requests an answer.

```sh
node cli.mjs list
node cli.mjs search "sliding chain"
node cli.mjs show 2.13
node cli.mjs show 3.30
node cli.mjs show 2.13 energy
```

Keep IDs as strings. Use `question.methods` to pick an available method. solution 规范解答 / Solution · dynamics 动力学 / Dynamics · energy 机械能守恒 / Energy

Default response fields include `question.prompt`, `question.source`, `question.origin`, `figures[].file` and exclude `answer`. The final example cites [`sources/solutions/2.13-energy.md`](../sources/solutions/2.13-energy.md).

On exit 0 read JSON stdout. An empty search result is valid. Unknown IDs such as `9.99` return `NOT_FOUND` on stderr and exit 2. Missing data or files give exit 1.

[Metadata index](../public/questions.json) · [JSON Schema](../public/questions.schema.json) · [Course notes](../docs/workspace.md)

## Maintenance

Edit the sources and English search names before regenerating. Preserve IDs and the browser storage key.

```sh
npm ci
npm run bank
npm run agent:sync
npm run verify
```

MIT for code. Textbook rights are retained. Public diagrams are original drawings.
