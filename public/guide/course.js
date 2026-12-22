window.COURSE = {
  name: "MechanicsDrill",
  home: "https://yuxuan6426.github.io/MechanicsDrill/",
  repo: "https://github.com/yuxuan6426/MechanicsDrill",
  runtime: "Node.js 24",
  first: "2.13",
  drill: true,
  docs: [
    "https://github.com/yuxuan6426/MechanicsDrill/blob/main/docs/agent.md",
    "https://github.com/yuxuan6426/MechanicsDrill/blob/main/docs/agent.en.md",
  ],
  maintain:
    "https://github.com/yuxuan6426/MechanicsDrill/blob/main/docs/workspace.md",
  title: ["一根细链，两种推导", "One sliding chain, two derivations"],
  kicker: ["理论力学　/　题源与复习", "Theoretical mechanics  /  Study guide"],
  lead: [
    "从半条链垂在桌边开始，画出质量分布，自己列式。按题号调出课堂题面，写完后只看需要的那一种解法。",
    "Start with half the chain hanging over the edge. Sketch the mass distribution, write your equations and open just one derivation when ready.",
  ],
  heading: ["先取题面，再选解法", "Find a problem, then choose a method"],
  search: [
    "可以输入题号、中文知识点或英文题名。题号保留末尾的零，3.10 与 3.1 分别对应圆盘和均质棒。",
    "Search by ID, Chinese topic or English title. Keep trailing zeros. The disc in 3.10 and the rod in 3.1 are different exercises.",
  ],
  placeholder: [
    "例如 2.13、虚功、转动惯量",
    "Try 2.13, virtual work or rolling",
  ],
  sourceTitle: [
    "作业题号和教材题号如何对应",
    "Match assignments to textbook sources",
  ],
  source: [
    "周衍柏《理论力学教程》第五版。第 2.13 题来自教材第 114 页。第五次作业的 5.1 与 5.2 对应教材 3.1、3.4，需要改用虚功原理。引用时保留这两套编号。",
    "The source is the fifth edition of Zhou Yanbai’s Theoretical Mechanics. Problem 2.13 is on page 114. Assignment problems 5.1 and 5.2 revisit textbook problems 3.1 and 3.4 using virtual work. Cite both IDs.",
  ],
  rights: [
    "代码采用 MIT 许可。教材内容保留原有权利，公开题图为自绘示意。",
    "MIT for code. Textbook rights are retained. Public diagrams are original drawings.",
  ],
  limits: [
    "命令只查仓库中的公开题库。力和速度是向量，速率是标量。核对时保留原来的参考系、方向、单位与符号约定。题干与解答保留中文。",
    "Commands read the public bank offline. Distinguish velocity from speed. Preserve reference frames, directions, units and sign conventions. The problems and solutions are in Chinese.",
  ],
  assets: [
    ["agent.json", "../agent.json"],
    ["llms.txt", "../llms.txt"],
    ["llms-full.txt", "../llms-full.txt"],
    ["questions.json", "../questions.json"],
    ["questions.schema.json", "../questions.schema.json"],
    [
      "AGENTS.md",
      "https://github.com/yuxuan6426/MechanicsDrill/blob/main/AGENTS.md",
    ],
  ],
  guard: [
    "不要读取学习记录或私人材料。",
    "Do not access study records or private files.",
  ],
  views: {
    question: ["仅题面", "Problem only"],
    solution: ["规范解答", "Solution"],
    dynamics: ["动力学", "Dynamics"],
    energy: ["机械能守恒", "Energy"],
  },
};
function demo(el, c, t, pair, add) {
  const value = el.querySelector("input")?.value || "50";
  el.replaceChildren();
  add(el, "div", "2.13　/　x ÷ l", "caption");
  add(el, "h3", t("把细链拖到桌边", "Slide the chain over the edge"));
  const scene = add(el, "div", "");
  scene.innerHTML =
    '<svg viewBox="0 0 400 205" role="img" aria-label="' +
    t("光滑桌边的一段均匀细链", "A uniform chain crossing a smooth edge") +
    '"><path d="M16 38H263V195" stroke="currentColor" stroke-width="2" fill="none"/><path d="M315 32H352M334 32V192" fill="none" stroke="currentColor" stroke-dasharray="4 5"/><path class="chain" stroke="var(--mark)" stroke-width="8" stroke-dasharray="3 5" fill="none"/><path class="end" stroke="var(--mark)" stroke-width="2"/><circle class="tail" r="5" fill="var(--mark)"/><text x="35" y="82" fill="currentColor">l − x</text><text x="371" y="106" fill="currentColor">x</text><text x="36" y="175" fill="currentColor">x₀ = l / 2</text></svg>';
  const row = add(el, "div", "", "line");
  const label = add(row, "label", t("下垂长度", "Hanging length"));
  label.htmlFor = "length";
  const out = add(row, "output", "");
  const range = add(el, "input", "");
  range.type = "range";
  range.id = "length";
  range.min = "50";
  range.max = "100";
  range.value = value;
  function draw() {
    const length = Number(range.value) * 1.6;
    const x = 271 - (160 - length),
      y = 32 + length;
    scene.querySelector(".chain").setAttribute("d", "M" + x + " 31 H271 V" + y);
    scene.querySelector(".tail").setAttribute("cx", x);
    scene.querySelector(".tail").setAttribute("cy", 31);
    scene.querySelector(".end").setAttribute("d", "M311 " + y + " H353");
    out.textContent = "x = " + (length / 160).toFixed(2) + " l";
  }
  range.oninput = draw;
  draw();
  add(
    el,
    "p",
    t(
      "总长不变。下垂部分的重心在哪里？先画受力图，再选动力学或能量法核对。",
      "The length is fixed. Where is the centre of mass of the hanging segment? Draw the forces before comparing the two methods.",
    ),
  );
}
