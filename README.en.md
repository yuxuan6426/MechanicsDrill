[简体中文](README.md) · [Practice](https://yuxuan6426.github.io/MechanicsDrill/) · [Study guide](https://yuxuan6426.github.io/MechanicsDrill/guide/?lang=en) · [Agent](AGENTS.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/reuse/cover-en-dark.svg">
  <img src="docs/reuse/cover-en-light.svg" width="100%" alt="Theoretical mechanics · 2.13">
</picture>

# One sliding chain, two derivations

Slide the chain over the edge. Compare the centre of mass of the hanging segment with that of the entire chain. Sketch the forces or write down the potential energy change before opening a derivation. [Open 2.13](https://yuxuan6426.github.io/MechanicsDrill/?q=2.13) · [Interactive guide](https://yuxuan6426.github.io/MechanicsDrill/guide/?lang=en)

## Ask an agent for a problem

> Use an existing checkout of https://github.com/yuxuan6426/MechanicsDrill or clone into a permanent `D:/Study/MechanicsDrill` or `~/Study/MechanicsDrill`. Preserve local changes. Read AGENTS.md and run `node cli.mjs show 2.13` at the root with Node.js 24. Show the problem, figure paths and source only. Wait for my attempt. Do not access study records or private files. Report the command and any error.

Lookup works offline without installing the app. Find the exercise, then request the prompt.

```sh
node cli.mjs search "sliding chain"
node cli.mjs show 2.13
```

When you are ready, run `node cli.mjs show 2.13 energy` to read just the **Energy**.

[Lookup and citations](docs/agent.en.md) · [agent.json](agent.json) · [llms.txt](llms.txt) · [llms-full.txt](llms-full.txt) · [Problem index](public/questions.json)

When another tab has saved a newer draft, export the unsaved data from the older tab before refreshing it. This keeps both versions available.

**A theoretical mechanics drill for written exams. Work out the equations on paper, then compare your derivation.**

![Overview of the training modes and chapter directory](docs/assets/overview.png)

## Practice

The bank includes 18 exercises adapted from the fifth edition of *Theoretical Mechanics* by Zhou Yanbai. Six cover systems of particles, seven cover rigid bodies, three cover rotating reference frames, and two apply virtual work in Assignment 5. Filter by chapter, topic, or study status and choose source order, weighted random order, or unlimited practice.

| Mode | How it works |
| --- | --- |
| Quick input | Enter the requested number or expression. A reference match is recorded automatically. Compare differences and assess equivalent forms yourself. |
| Written practice | Work on paper, then reveal the result, derivation, diagrams, and marking points. |
| Error spotting | Judge a statement or equation and review the explanation. This mode has separate statistics. |

![Actual flow from submission through correction, review, and retry](docs/assets/drill-flow.gif)

Solutions state the givens and objective, develop the equations, and report the result. Vectors use arrows above the symbols. Problem 2.13 offers a force-based derivation and an energy-conservation derivation.

![Mobile solution for problem 2.8 showing velocity vectors with arrows](docs/assets/mobile-solution.png)

Wrong and uncertain answers enter the review list. Three consecutive correct attempts mark an exercise mastered. Review intervals are 1, 3, 7, and 14 days. The browser saves drafts, sessions, and history. Use the settings page to export and restore a full JSON backup.

## Development

Use Node.js 24 and npm.

~~~sh
npm ci
npm run dev
~~~

Open the [local site](http://127.0.0.1:5173/MechanicsDrill/). After editing question or solution sources, run `npm run bank`, `npm run agent:sync` and `npm run verify`. CI checks the app. Publish it and the interactive guide from [gh-pages](https://github.com/yuxuan6426/MechanicsDrill/tree/gh-pages).

The interface and practice workflow are based on [PhysDrill](https://github.com/yuxuan6426/PhysDrill). The application code is available under the [MIT license](LICENSE). See the [workspace notes](docs/workspace.md) for the textbook reference and figure provenance.
