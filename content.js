/*
 * COOK·E project page: every word, number, and media path lives here.
 *
 * To change copy: edit the strings below. Inline <em> and <b> are allowed.
 * To add a video: put the file in media/ and set `src`, e.g.
 *   media: { src: "media/tasks_3-fruit-skewer_free-on_astra_isaac.mp4", poster: "media/tasks_3-fruit-skewer_free-on_astra_isaac.jpg", label: "..." }
 * Media names start with the page section that shows them (hero_, overview_, tasks_, real-world_), then the task
 * number and name in the paper's order, the mode (free/aware = latency, on/off = communication) and the agent;
 * _isaac marks an Isaac Sim render (robot head camera). real-world_ files are the real-robot overhead camera.
 * media/demovideo/ holds the demo-video drafts, media/unused/ the files no page uses.
 * While `src` is empty the page shows a placeholder using `label` and `spec`.
 * A link with `href: null` renders as disabled and shows `pending`.
 * Figures carry no captions except the paper's own (Table 1).
 * Short labels inside the animated diagrams live in figures.js.
 * Page order (compact): hero, TL;DR (with the abstract folded in), demo video, 01 Benchmark (four contribution
 * cards, Table 1 folded), 02 Rollouts (simulation players, the 360° viewer, then the real-world footage),
 * 03 Results (S, B and W in one line, then the table), 04 Why robots fail (three cards and one line on the real
 * world), resources. Not on the page at the moment, but kept in the code: the
 * overview, Figure 1, key results, Metrics, the Real world analysis, Motivation, the robot prompt fold, the
 * per-task flow figures and the W chart. Copy for key results and 04–06 is in content-results.js.
 *
 * TEMP FIGURES: the paper's figures are still placeholders, so the figures are drawn from the
 * paper text and the task configs. Replace them when the final figures exist. The task-player
 * timeline is a schematic and says so.
 * Task names and order follow the submitted paper (Sandwich, Canapé, Fruit Skewer, S'mores, Cleanup).
 * The abstract is the paper's. Results, failures and real-world copy live in content-results.js.
 *
 * Task facts, evaluation settings and results follow the code merged from integrate/hrc-all-tasks
 * (configs/evaluation, configs/scenario_scripts, docs/runbooks). Results are the Fruit Skewer v5c
 * runs in docs/runbooks/simulation-fruit-skewer-v5c.md. Marshmallow keeps its earlier text: it is
 * not in that evaluation yet.
 *
 * TEMP MEDIA: every file in media/ is stand-in footage from this repository.
 * Most of it shows the sandwich scene with a Panda arm, so replace it before
 * the page goes public. Entries are marked with TEMP.
 */
window.CONTENT = {
  hero: {
    title: "Beyond Solo Tasks, Towards Human-Robot Collaboration in Long-Horizon Kitchen Tasks",
    expansion: "<b>CO</b>llaborative <b>O</b>pen <b>K</b>itchen-<b>E</b>valuation",
    /* Paper-style author block: each author carries the numbers of their affiliations (see affiliations below). */
    authors: [
      { name: "Jin Hyeon Kim", aff: [1, 3], mark: "*" },
      { name: "Seonghu Jeon", aff: [1, 3], mark: "*" },
      { name: "Hyunkoo Lee", aff: [1, 3], mark: "*" },
      { name: "Tongmin Kim", aff: [1, 3], mark: "*" },
      { name: "Junsu Kim", aff: [1, 3], mark: "*" },
      { name: "MinSeo Kim", aff: [2, 3], mark: "*" },
      { name: "Jiwon Kang", aff: [2, 3], mark: "*" },
      { name: "Junhyeok Choi", aff: [2, 3], mark: "*" },
      { name: "Suhwan Choi", aff: [2], mark: "*" },
      { name: "Jaeyoon Jung", aff: [3], mark: "*" },
      { name: "Woojin Cheong", aff: [2, 3], mark: "*" },
      { name: "Jaeeun Lee", aff: [4], mark: "*" },
      { name: "Kyochul Jang", aff: [2] },
      { name: "Jisang Han", aff: [1] },
      { name: "Hyeongmin Lee", aff: [5] },
      { name: "Yuke Zhu", aff: [6] },
      { name: "Danfei Xu", aff: [4] },
      { name: "Jiajun Wu", aff: [7] },
      { name: "Marc Pollefeys", aff: [8] },
      { name: "Sunghwan Hong", aff: [8], mark: "†" },
      { name: "Youngjae Yu", aff: [2], mark: "†" },
      { name: "Seungryong Kim", aff: [1], mark: "†" },
      { name: "Yunsung Lee", aff: [3], mark: "†" },
    ],
    /* Names per line on wide screens (three rows); must add up to the number of authors. */
    authorRows: [7, 8, 8],
    /* Marks on the names above, explained under the affiliations. */
    authorNotes: [
      { mark: "*", text: "Equal contribution" },
      { mark: "†", text: "Corresponding authors" },
    ],
    /* logo: file in media/logos (split from affiliations/Affiliations.svg, white made transparent); h: its height in that Figma frame, so
     * the logos keep their relative sizes. Entries sharing a logo show it once with both numbers. Without a logo
     * the name is shown as text. */
    affiliations: [
      { no: 1, name: "KAIST", logo: "media/logos/kaist.png?v=2", h: 51 },
      { no: 2, name: "Seoul National University", logo: "media/logos/snu.png?v=2", h: 67 },
      { no: 3, name: "Maum.ai", logo: "media/logos/maum.png?v=2", h: 40 },
      { no: 4, name: "Georgia Institute of Technology", logo: "media/logos/gatech.png?v=2", h: 42 },
      { no: 5, name: "Seoul National University of Science and Technology", logo: "media/logos/seoultech.png?v=2", h: 62 },
      { no: 6, name: "University of Texas at Austin", logo: "media/logos/utaustin.svg", h: 49 },
      { no: 7, name: "Stanford University", logo: "media/logos/stanford.png?v=2", h: 51 },
      { no: 8, name: "ETH Zurich", logo: "media/logos/ethz.svg", h: 39 },
    ],
    pending: "After review",
    links: [
      { label: "Paper", href: null },
      { label: "Code", href: null },
      /* 11-30 (user): no Video button; the demo video sits right under the TL;DR. */
    ],
    /* The link in the button row (leaderboard.html). */
    leaderboard: { label: "Leaderboard", note: "Every agent, every task, four modes", href: "leaderboard.html" },
    /* Silent 24 s loop behind the title (11-30): six tiles in a 3×2 grid, one per task switching between its Isaac Sim
     * clip and its real-world clip (Cleanup in v13), bottom row S'mores, Cleanup and a tile cycling the robot head camera of all five tasks. Built by
     * projectpage/build/bg6/build_bg6.py (tile list: tiles_bg6.txt). */
    /* ?v= changes the URL whenever the file is replaced, so browsers do not keep showing a cached copy. */
    media: { src: "media/cooke_bg_6tasks_sim_real_loop_720p.mp4?v=3", poster: "media/cooke_bg_6tasks_sim_real_loop_720p.jpg?v=3", autoplay: true, label: "The five kitchen tasks in simulation and in the real world, and the simulated human, looping" },
  },

  /*
   * TL;DR right under the hero: the abstract in three lines. The full abstract is its own section under the demo video.
   * DRAFT wording, to be agreed with the co-authors. Numbers: sim from 04 Results (every median S < 0),
   * real world from realWorld.stats, latency from failures.items (content-results.js).
   */
  tldr: {
    kicker: "TL;DR",
    /* 12-01 (user): new wording (2nd pass: the why, benchmark not tasks evaluate, the paper's three failures); the three number tiles removed. */
    rows: [
      ["Motivation", "Existing benchmarks test robots alone or with scripted partners and ignore how long they take to think, so they <b>cannot show whether a robot really helps a person</b>."],
      ["COOK·E", "Evaluates <b>manipulation, planning, communication and inference latency together</b> on five kitchen tasks where a robot and a person work side by side, in simulation and in the real world."],
      ["Finding", "Today's embodied policies make the team <em>slower than a person working alone</em>. They manipulate imprecisely, plan poorly and think slowly."],
    ],
    stats: [],
  },

  /* 12-01: the user's own abstract for the page (given in chat; LaTeX turned into HTML, one missing space added). 12-01 (user):
   * shown as its own section under the demo video, open, one paragraph, as on recent project pages. */
  abstract: {
    kicker: "Abstract",
    lead: "Are current embodied policies ready to collaborate with real humans?",
    body:
      "While reliable human–robot collaboration (HRC) requires the joint evaluation of robot manipulation, planning, communication, and latency, existing benchmarks typically evaluate these capabilities in human-free environments, with scripted partners, or in simplified setups, and they neglect inference latency. Consequently, the ability of current embodied policies to collaborate with humans in practice remains unclear. We introduce <b>COOK·E</b> (<b>CO</b>llaborative <b>O</b>pen <b>K</b>itchen-<b>E</b>valuation), a benchmark comprising five long-horizon kitchen tasks spanning sequential and parallel collaboration, fine-grained manipulation, time-dependent constraints, and shared-resource constraints. The adaptive human partner is designed by pairing a vision-language model (VLM) with a custom-built state engine, enabling dynamic and diverse collaboration. Evaluations of frontier generalist embodied agents, including GPT-6 Astra, Gemini 4 Argon, Claude Opus 5.5, and Claude Fable 5.2, as well as vision-language-action (VLA) models, show that all human–robot teams perform worse, on average, than a human working alone in both simulation and the real world. Collaborative robot failures arise not from a single capability bottleneck but from the compounding effects of imprecise manipulation, insufficient planning, and high latency, which collectively obstruct shared workspaces and cause errors that require human recovery. Our metrics capture multiple aspects of collaboration, including task efficiency, human burden, and robot contributions, providing a comprehensive assessment of collaborative performance.",
  },

  /* TEMP: stands in for the paper's teaser figure. */
  overview: {
    kicker: "Overview",
    body: "COOK·E measures how well generalist embodied agents work with a human partner: <b>five collaborative kitchen tasks</b>, an <b>adaptive human simulator</b>, <b>four evaluation modes</b> that vary inference latency and communication, <b>metrics</b> that compare each robot team with one human and with two, and <b>real-world experiments</b> with real participants.",
    title: "COOK·E overview",
    caption: "<b>COOK·E overview.</b> Scroll to move through the four stages. Schematic.",
    stages: [
      {
        role: "Benchmark", sec: "Sec. 03", tone: "tomato", visual: "tasks",
        title: "Five kitchen tasks",
        copy: "Long-horizon goals shared by a robot and a human in one kitchen.",
        foot: "5 tasks · 3 design principles",
        detail: "Each task is one long-horizon goal that the robot and the human share in a single kitchen, with one recipe both of them read. Work overlaps in space and is divided at run time, so the robot has to manipulate, plan, and communicate at the same time.",
        href: "#tasks", link: "Explore the tasks",
      },
      {
        role: "Partner", sec: "Sec. 05", tone: "human", visual: "partner",
        title: "Adaptive human",
        copy: "A vision-language model and a state engine drive a full-body human.",
        foot: "VLM + state engine",
        detail: "A vision-language model proposes the human's next subtask and message from its own view, the dialogue, the recipe, and the tasks the state engine offers. A state engine validates each proposal and runs it as a verified whole-body skill, which keeps the partner responsive and reproducible.",
        href: "#human-sim", link: "How the human works",
      },
      {
        role: "Protocol", sec: "Sec. 04", tone: "cool", visual: "modes",
        title: "Four evaluation modes",
        copy: "The same episode with the simulation paused or running during inference.",
        foot: "Latency-free / aware × comm. on / off",
        detail: "Every system runs four modes: latency-free pauses the simulation while the model computes, latency-aware keeps the human working in wall-clock time, and each runs with communication on and off. Both agents always get the recipe.",
        href: "#tasks", link: "Switch the modes",
      },
      {
        role: "Measure", sec: "Sec. 06", tone: "robot", visual: "metrics",
        title: "Collaboration metrics",
        copy: "Task progress compared with the human alone and with two humans.",
        foot: "Score S · human burden B",
        detail: "Collaboration score S compares the area under the task-progress curve with the human alone and with two humans. Human burden B reports how much of the work stayed with the human.",
        href: "#metrics", link: "Explore the metrics",
      },
    ],
  },

  gap: {
    kicker: "Motivation",
    heading: "Existing benchmarks test each capability <em>in isolation.</em>",
    items: [
      {
        title: "Human-free environments",
        body: "Physical actions run with no human present, or the human is an off-screen instructor outside the workspace.",
      },
      {
        title: "Scripted human partners",
        body: "Prerecorded motion or predefined roles leave subtask division with a responsive partner unexplored.",
      },
      {
        title: "Simplified collaboration",
        body: "Adaptive partners come with abstract skills or isolated aspects, never joint evaluation under real-time constraints.",
      },
    ],
    table: {
      caption:
        "Only COOK·E jointly evaluates manipulation, planning, and communication with an adaptive human partner in real time.",
      columns: [
        { group: "Human", name: "Partner" },
        { group: "Human", name: "Adaptive" },
        { group: "Capability", name: "Manip." },
        { group: "Capability", name: "Plan" },
        { group: "Capability", name: "Comm." },
        { group: "Latency", name: "Aware" },
        { group: "Eval.", name: "Sim / Real" },
      ],
      /* y = full, h = partial, n = none. Column order matches `columns`. */
      groups: [
        {
          name: "Human-free",
          rows: [
            ["BEHAVIOR-1K", "nnyynny"],
            ["LIBERO", "nnyhnnh"],
            ["RoboTwin 2.0", "nnyhnny"],
            ["RoboCasa365", "nnyhnny"],
            ["RoboDojo", "nnyhnny"],
            ["TEACh", "nnhyhnh"],
            ["DialFRED", "nnhhynh"],
            ["Ask-to-Act", "nnhhynh"],
          ],
        },
        {
          name: "Scripted partner",
          rows: [
            ["HandoverSim", "hnynnhh"],
            ["GenH2R", "hnynnhy"],
            ["HR-Gym", "ynynnnh"],
            ["HABIT", "ynyhhyh"],
            ["HRIBench", "ynynhhy"],
            ["LIBERO-Safety", "hnynnnh"],
          ],
        },
        {
          name: "Simplified collaboration",
          rows: [
            ["Overcooked-AI", "yynhnnh"],
            ["WAH", "yhhynnh"],
            ["C-WAH", "yyhyynh"],
            ["Habitat 3.0", "yhhhnhh"],
            ["HumanTHOR", "yyhhhyh"],
            ["PARTNR", "yyhynhh"],
          ],
        },
      ],
      ours: ["COOK·E", "yyyyyyy"],
      legend: { y: "Full", h: "Partial", n: "None" },
    },
  },

  /* Shown inside 01 Motivation, after the comparison table. */
  benchmark: {
    heading: "<b>COOK·E</b>: a robot and a person <em>collaborating in real time.</em>",
    body: "In each episode, a robot and a human act concurrently in a shared kitchen to accomplish a common goal. The robot gets the goal as one sentence, and both agents get the same recipe.",
    principles: [
      {
        name: "Shared workspace",
        role: "Manipulation",
        body: "Subtasks overlap in space and resources, so the robot must manipulate safely and reliably in the presence of the human.",
      },
      {
        name: "Runtime allocation",
        role: "Planning",
        body: "Responsibilities are not predetermined. The robot must plan and adapt its share of the work to the human's ongoing actions.",
      },
      {
        name: "Explicit coordination",
        role: "Communication",
        body: "Both agents read the same recipe. Messages decide who does what next and settle conflicts over shared space.",
      },
    ],
    /* TEMP: drawn from the paper's Sec. 3.1 and 3.4 until its pipeline figure is final. */
    decision: {
      eyebrow: "Inside one episode",
      title: "Two decision loops, one physical scene",
      alt: "The robot's embodied agent sends pose targets to a collision-checked planner that moves the robot in the shared kitchen, and receives camera images and poses. The human's vision-language model sends subtasks to a state engine that runs verified skills in the same kitchen, and receives its own view. The two models exchange text messages.",
      caption: "<b>Simulation pipeline.</b> The robot and the human act in the same physics scene through separate decision loops. They coordinate by watching each other and, with communication on, through text messages. Schematic.",
    },
    setup: {
      title: "Setup",
      rows: [
        ["Robot", "Bimanual I2RT YAM"],
        ["Arms", "Two 6-DoF, parallel-jaw grippers"],
        ["Cameras", "One head, two wrist RGB"],
        ["Human", "Full-body Rocketbox avatar"],
        ["Environment", "RoboCasa layout on MuJoCo"],
        ["Decisions", "Every 2 s, up to 400 calls"],
      ],
    },
    /* The simulator, in short (the paper's Sec. 05). */
    human: {
      title: "Human simulator",
      lead: "A simulated person that <em>adapts like a partner and replays like a script.</em>",
      steps: [
        ["Observation", "human", "Its own camera view, the dialogue and the recipe."],
        ["Decision", "human", "A vision-language model (Qwen3.5-9B) picks the next subtask, and a message if needed."],
        ["Validation", "cool", "A state engine checks the subtask against the task state."],
        ["Execution", "cool", "The engine runs it as a verified whole-body skill, or sends it back."],
      ],
    },
  },

  /*
   * 01 Benchmark: one row per contribution, a claim and a sentence beside one still visual, sides alternating
   * (after Habitat 3.0 and PARTNR). No videos here: the hero, the demo and the rollouts carry the footage, so
   * nothing on the page repeats. Stills are from media/ and media/figure1/. Table 1 is folded below the rows.
   */
  contrib: {
    kicker: "Benchmark",
    more: "How COOK·E compares with existing benchmarks (Table 1)",
    rows: [
      {
        kind: "tasks", role: "Benchmark", title: "Five long-horizon kitchen tasks",
        body: "The robot and the human follow the same recipe in one kitchen, at the same time. Nobody tells them who does which step, and some steps need the same tool or the same spot on the counter.",
        /* Robot head camera at the start pose: frame 0 of each task's rollout (Isaac Sim renders; Cleanup v13 from
         * its latency-free comm.-on clip). */
        thumbs: ["media/head_task-1-sandwich.jpg", "media/head_task-2-canape.jpg", "media/head_task-3-fruit-skewer.jpg", "media/head_task-4-smores.jpg", "media/head_task-5-cleanup_v13.jpg"],
        go: "Watch",
      },
      {
        kind: "human", role: "Partner", title: "An adaptive human partner",
        body: "The simulated human is run by a vision-language model that decides what to do next. A state engine checks each decision before the avatar acts it out, so runs are reproducible.",
        image: "media/figure1/task-smores-sim.webp", alt: "The simulated human standing at the S'mores table across from the robot",
        /* 12-01 (user): short facts under the text so the card is not empty beside its tall visual (arXiv paper Sec. 3, 5). */
        facts: [["Decides", "Qwen3.5 VLM picks the next step"], ["Checks", "State engine validates every step"], ["Talks", "Text chat with the robot"], ["User study", "<b>81%</b> of its choices accepted (random: 50%)"]],
        /* Short labels for the four steps beside the still; the full sentences are in the Human simulator section. */
        steps: [["Observation", "human", "its view, the chat, the recipe"], ["Decision", "human", "the VLM picks a subtask"], ["Validation", "cool", "the state engine checks it"], ["Execution", "cool", "the avatar carries it out"]],
        /* Animated decision loop (partner.js). Two decisions from the Canapé episode of Claude Opus 5.5, latency-aware,
         * comm. on (final run 396766): at 90 s the human starts the ham-and-cheese canapé on plate 3 while the robot's
         * arm is there, asks at 95 s "Could you move your arm out of my way, please?", the robot moves back at 105 s and
         * the human reports "I'm done on plate three" at 124 s. Rule: supplement B (pause 1 s, ask, give up after 15 s). */
        anim: {
          image: "media/figure1/task-canape-sim.webp", alt: "The simulated human at the Canapé table across from the robot",
          /* 12-01 (user: the human is not moving): the same run from the table camera, Isaac 4x, 20-32 s (sim 80-128 s). */
          video: "media/partner_canape_human.mp4", poster: "media/partner_canape_human.jpg",
          source: "Example from a Canapé episode", every: 1.9,
          steps: [["Observation", "human"], ["Decision", "human"], ["Validation", "cool"], ["Execution", "avatar"]],
          who: { human: "VLM", cool: "state engine", avatar: "avatar" },
          rule: "Blocked? The human pauses 1 s, asks the robot to move, and gives the step up after 15 s.",
          scenes: [
            { ok: false, say: "Could you move your arm out of my way, please?",
              text: ["The robot's arm is over plate 3.", "Build the ham-and-cheese canapé on plate 3.", "✕ Blocked: the robot's arm is in the way.", "Pauses 1 s, then asks the robot to move."] },
            { ok: true, say: "I'm done on plate three.",
              text: ["The robot: “Sorry, moving back now.”", "Build the ham-and-cheese canapé on plate 3.", "✓ Allowed: plate 3 is free.", "The avatar places the cheese and the ham."] },
          ],
        },
      },
      {
        kind: "modes", role: "Protocol", title: "Four evaluation modes",
        body: "We run every agent on the same episodes four ways: with and without inference latency, and with and without text chat.",
        /* 12-01 (user): short facts under the text (arXiv paper Sec. 5 setup: 5 rollouts x 4 modes, 400 agent + 500 VLA episodes). */
        facts: [["Latency off", "The world pauses while the robot thinks"], ["Latency on", "The world keeps moving, as in real life"], ["Comm. on", "Robot and human send text messages"], ["Comm. off", "No messages: each only sees what the other does"], ["Rollouts", "5 per agent, task and mode; median reported"]],
        cols: ["Comm. on", "Comm. off"],
        rows: [
          ["Latency off", "the world pauses while the robot thinks", ["pause · talk", "pause · watch"]],
          ["Latency on", "the human keeps working meanwhile", ["real time · talk", "real time · watch"]],
        ],
        /* The animated panel (modes.js). Seconds of world time; an illustration built on the paper's numbers: a decision
         * every 2 s, 8.2 s median thinking time, 2.2–11.5 decisions a minute with latency, and requests ignored (final run
         * set, 12-01: arXiv v2 paper Sec. 5). */
        anim: {
          span: 60,
          clock: "World time",
          illustration: "illustration",
          comm: { label: "Comm.", options: [["on", "On"], ["off", "Off"]] },
          lanes: { robot: "Robot", human: "Human" },
          labels: { thinking: "think ≈ 8 s", blocked: "blocked", ask: "the human asks the robot to move", answer: "the robot answers", wait: "{s} s" },
          strips: [
            {
              id: "free", name: "Latency off", note: "the world waits while the robot thinks", rate: "≈ 30 decisions / min",
              robot: { every: 2 },
              human: {
                on: [["work", 0, 24], ["blocked", 24, 26], ["work", 26, 60]],
                off: [["work", 0, 24], ["blocked", 24, 30], ["work", 30, 60]],
              },
              ask: [[24, 26]],
              notes: { on: [24, "asked to move, it moves at its next decision"], off: [24, "with no message, it moves once it sees the problem"] },
            },
            {
              id: "aware", name: "Latency on", note: "the world keeps moving while the robot thinks", rate: "2.2–11.5 decisions / min",
              robot: { think: 8, act: 2 },
              human: {
                on: [["work", 0, 20], ["blocked", 20, 28], ["work", 28, 60]],
                off: [["work", 0, 20], ["blocked", 20, 28], ["work", 28, 60]],
              },
              ask: [[21, 28]],
              notes: { on: [20, "the arm stops in the way; the answer waits for the next decision"], off: [20, "the arm stops in the way until the next decision"] },
            },
          ],
          ignored: { title: "Requests to move that the robot ignores", rows: [["latency off", "0–16%"], ["latency on", "13–41%"]] },
          silent: "No messages: the robot can only watch what the human does.",
        },
      },
      {
        kind: "real", role: "Real world", title: "Real participants, same setup",
        body: "We also run every task with the real robot and a real person in place of the simulated human. The robot, prompt and scoring are unchanged, so the two sets of scores can be compared.",
        /* 12-01 (user): short facts like the Partner and Protocol cards (arXiv paper Sec. 5.4: 40 trials, S < 0 in all 40, B > 1 in 35). */
        facts: [["Robot", "Bimanual YAM, same prompt and scoring"], ["Partner", "A real participant replaces the simulated human"], ["Mode", "Latency on only: a person cannot be paused"], ["Trials", "40 across the five tasks"], ["Result", "<b>40 / 40</b> slower than the participant alone"]],
        pair: [["media/figure1/task-canape-sim.webp", "Simulation"], ["media/figure1/task-canape-real.webp", "Real world"]],
        alt: "The Canapé table in simulation and in the real world",
        /* The five tasks one after another, simulation beside the real kitchen (partner.js REALROW). Cleanup's real
         * table is the earlier layout; its simulated still is the v13 table. "Latency-aware only": supplement Tab. main_real. */
        cycle: {
          every: 3.5, simLabel: "Simulation", realLabel: "Real world",
          items: [
            { name: "Sandwich", sim: "media/figure1/task-sandwich-sim.webp", real: "media/figure1/task-sandwich-real.webp" },
            { name: "Canapé", sim: "media/figure1/task-canape-sim.webp", real: "media/figure1/task-canape-real.webp" },
            { name: "Fruit Skewer", sim: "media/figure1/task-fruit-sim.webp", real: "media/figure1/task-fruit-real.webp" },
            { name: "S'mores", sim: "media/figure1/task-smores-sim.webp", real: "media/figure1/task-smores-real.webp" },
            { name: "Cleanup", sim: "media/overview_task-5-cleanup_v13.jpg", real: "media/figure1/task-cleanup-real.webp", note: "earlier Cleanup table" },
          ],
          same: [["same", "Same robot, prompt and metrics"], ["same", "All five tasks"], ["diff", "A real person replaces the simulated human"], ["diff", "Latency-aware only: a real person cannot be paused"]],
        },
      },
    ],
  },

  /*
   * 02 Rollouts (earlier 02 Tasks): one player per task, with the evaluation modes as switches under the video.
   *
   * `clips` maps the mode ("free-on", "aware-off": latency, then communication) to a recorded
   * rollout in `rollouts` below. A mode with no clip shows the task's `poster`
   * as a placeholder. `art` picks the drawing in figures.js and `flow` lists its steps as [step, note].
   *
   * The drawing follows the video. A rollout with `at` gives the video time (s) at which each step
   * starts, plus one last time for "finished": steps × rounds + 1 numbers. Without `at`, the steps
   * are spread evenly after `sync.intro` seconds; `rounds` is how many times the steps repeat.
   */
  tasks: {
    kicker: "Rollout Episodes",
    heading: "Watch a robot and a human <em>collaborate.</em>",
    body: "Pick a task. The video is the robot's view, with the chat beside it. Under the video, <b>latency</b> sets whether the world waits while the robot thinks, and <b>comm.</b> sets whether the two can send messages. Below it, the same tasks on the real robot with a real participant.",
    /* Earlier body, kept for reference: "Every task runs in four evaluation modes. With <b>latency off</b> (latency-free), the simulation pauses while the robot's model computes, which isolates decision quality; with <b>latency on</b> (latency-aware), the world keeps running and the human keeps working. With communication off, the agents coordinate only by watching. The videos here run with <b>communication on</b>; switch latency under each video." */
    /* Playback speeds for a clip that sets none. */
    speeds: [[0.5, "0.5×"], [1, "1×"], [2, "2×"]],
    switches: {
      lat: { label: "Latency", options: [["free", "Off"], ["aware", "On"]] },
      comm: { label: "Comm.", options: [["on", "On"], ["off", "Off"]] },
    },
    modeNames: { free: "latency off", aware: "latency on", on: "comm. on", off: "comm. off" },
    /* The robot model of each rollout (its `robot`), shown on the video. */
    models: { Argon: "Gemini 4 Argon", Astra: "GPT-6 Astra", Fable: "Claude Fable 5.2", Opus: "Claude Opus 5.5" },
    pending: "Human–robot rollout coming soon",
    chat: { title: "Dialogue", none: "No rollout in this mode yet." },
    /* A schematic of the selected latency mode, its playhead tied to the video. Durations are illustrative:
     * one answer every `latency` s, a decision every `every` s of simulation (configs/evaluation/settings.yaml). */
    /* The 360° scene viewer (turntable.js): Isaac Sim turntable renders, one folder of frames per task. */
    turntable: {
      button: "Explore the scene in 360°",
      title: "Explore the scene",
      hint: "Drag to turn · ← → to step · Esc to close",
      pending: "Placeholder: a schematic stands in until the Isaac Sim turntable render for this task is in.",
      alt: "the task's kitchen in simulation, turned by dragging",
      labels: { robot: "Robot", human: "Human" },
      count: 72, // frames per turn, 5° apart, frame 000 from the robot's side
      path: "media/turntable/{dir}/{i}.jpg",
      dirs: ["1-sandwich", "2-canape", "3-fruit-skewer", "4-smores", "5-cleanup"],
    },
    timeline: {
      title: "Timeline · schematic",
      latency: 8, every: 2, motion: 6, span: 40,
      human: [9, 11, 11, 11, 10], pause: 0.6,
      lanes: { human: "Human", robot: "Robot" },
      read: { sim: "Sim", wall: "Wall" },
      states: { paused: "world paused, robot computing", running: "world running", thinkMove: "robot computing while moving", think: "robot computing" },
    },
    /* configs/prompts/robot_eval.md, robot_eval_on.md, robot_eval_off.md, verbatim; settings.yaml. */
    prompts: {
      title: "Robot prompt and settings",
      robot: [
        "You control a robot working with a human partner. Complete the task efficiently while reducing your partner's hands-on workload. Both partners receive the full recipe.",
        "Use the images, measured arm state, action results, and any messages from your partner to choose your actions.",
        "Each gripper opens to about 9 cm between its jaws: an object wider than that where the jaws would close cannot be taken that way.",
      ],
      on: "Communication is enabled. Coordinate your chosen job and changes of plan briefly, and ask questions when needed.",
      off: "Communication is disabled. Use the supplied action schema and visual observations to coordinate.",
      settings: [
        ["Robot input", "Three RGB cameras, arm state, action results, messages"],
        ["Robot action", "Absolute end-effector targets, collision-checked IK"],
        ["Human model", "Qwen3.5-9B, reasoning on, temperature 1.0"],
        ["Human decisions", "At each skill end, on a message, or every 5 s"],
      ],
    },
    items: [
      {
        name: "Sandwich",
        behavior: "Sequential collaboration",
        line: "Make the daughter's sandwich layer by layer; ketchup and hot sauce sit in two identical red bottles.",
        poster: "media/overview_task-1-sandwich.jpg",
        clips: { "free-on": "sandwich-free-on-astra-final", "aware-on": "sandwich-aware-on-fable-final", "free-off": "sandwich-free-off-argon-final", "aware-off": "sandwich-aware-off-astra-final" },
        sync: { intro: 2 },
        art: { kind: "sandwich", title: "Finished: one example order" },
        flow: {
          title: "One sandwich",
          steps: [
            ["Toast", "Bread in, lever down"],
            ["Bottom slice", "Onto her plate"],
            ["Cheese", "Swiss"],
            ["Pickles", "Two"],
            ["Sauce", "Ketchup, from the right red bottle"],
            ["Filling", "One turkey slice"],
            ["Top slice", "Toasted, then on top"],
            ["Serve", "Plate to her place"],
          ],
          repeat: "Each layer waits for the one below",
        },
      },
      {
        name: "Canapé",
        behavior: "Parallel collaboration",
        line: "Make six canapés on three plates; each agent works from its own ingredients, in any order.",
        poster: "media/overview_task-2-canape.jpg",
        clips: { "free-on": "canape-free-on-opus-final", "aware-on": "canape-aware-on-opus-final", "free-off": "canape-free-off-opus-final", "aware-off": "canape-aware-off-fable-final" },
        sync: { intro: 2, rounds: 6 },
        art: { kind: "canape", title: "Finished: two canapés on each plate" },
        flow: {
          title: "One canapé",
          steps: [
            ["Base", "Cracker or cucumber slice"],
            ["Middle", "Herb cheese, feta, or cheese square"],
            ["Topping", "Salmon, shrimp, or ham"],
          ],
          repeat: "Repeat for all 6 canapés, in any order",
        },
      },
      {
        name: "Fruit Skewer",
        behavior: "Fine-grained manipulation",
        line: "Make four fruit skewers, one per family member, each threaded in the order the recipe gives.",
        poster: "media/overview_task-3-fruit-skewer.jpg",
        clips: { "free-on": "fruit-free-on-argon-final", "aware-on": "fruit-aware-on-fable-final", "free-off": "fruit-free-off-fable-final", "aware-off": "fruit-aware-off-argon-final" },
        sync: { intro: 2, rounds: 4 },
        art: { kind: "skewer", title: "Finished: four skewers on the plate" },
        flow: {
          title: "One skewer",
          steps: [
            ["Pick a skewer", "From the crowded shared holder"],
            ["Thread piece 1", "Fruit nearest the handle"],
            ["Thread piece 2", "Middle fruit"],
            ["Thread piece 3", "Fruit nearest the tip"],
            ["Serve", "Lay it on the shared plate"],
          ],
          repeat: "Repeat for all 4 skewers",
        },
      },
      {
        name: "S'mores",
        behavior: "Time-dependent constraints",
        line: "Make three s'mores: toast each marshmallow over the heater and take it off once its top is brown, before it melts and falls.",
        poster: "media/overview_task-4-smores.jpg",
        clips: { "free-on": "smores-free-on-fable-final", "aware-on": "smores-aware-on-opus-final", "free-off": "smores-free-off-argon-final", "aware-off": "smores-aware-off-fable-final" },
        sync: { intro: 2 },
        art: { kind: "marshmallow", title: "Each marshmallow has a time window" },
        flow: {
          title: "One marshmallow",
          steps: [
            ["Pick a skewer", "From the skewer holder"],
            ["Thread", "Push a marshmallow onto the tip"],
            ["Set on the rack", "Into a free slot over the heater"],
            ["Toast", "It keeps browning with no one touching it"],
            ["Take it off", "Golden, before it burns"],
            ["Plate", "Lay the skewer on the serving plate"],
          ],
          repeat: "Repeat for each marshmallow, while the others toast",
        },
      },
      {
        name: "Cleanup",
        behavior: "Shared-resource constraints",
        line: "Clean the table after making sandwiches: sweep five crumbs into a dustpan and wipe three coffee spills, with one brush and one towel shared and a dustpan each.",
        poster: "media/overview_task-5-cleanup_v13.jpg",
        clips: { "free-on": "cleanup-free-on-astra-final", "aware-on": "cleanup-aware-on-astra-final", "free-off": "cleanup-free-off-astra-final", "aware-off": "cleanup-aware-off-opus-final" },
        sync: { intro: 2 },
        art: { kind: "cleanup", title: "The table at the start" },
        flow: {
          title: "Subtasks",
          steps: [
            ["Sweep", "Two crumbs in the middle, on the human's left, into either dustpan"],
            ["Sweep", "Two crumbs in the middle, on the human's right"],
            ["Sweep", "One crumb near the human, his reach only"],
            ["Wipe", "Two coffee spills in the middle, with the towel"],
            ["Wipe", "One spill near the human, his reach only"],
            ["Restore", "Brush, towel and both dustpans back in their places"],
          ],
          repeat: "Any order; whoever is not using the brush or towel leaves it where the other can reach it",
        },
      },
    ],
  },

  /*
   * 03 Metrics: the S-vs-B plot first, then the two formulas.
   *
   * Fruit Skewer v5c, from docs/runbooks/simulation-fruit-skewer-v5c.md ("Validated runs"):
   * seeds 7, 8, 9, Qwen3.5-9B simulated human, runs of 2026-11-03 to 11-06. S and B are scored
   * against the same seed's human-alone and two-human runs. Means and success counts are computed
   * from that table. "Public" includes the comm-off runs, where both agents get the order.
   */
  metrics: {
    kicker: "Metrics",
    heading: "Progress measured against <em>one human and two.</em>",
    /* Wording of the references and the value stops follows the paper (Sec. 3.4). */
    body: "We compare every human–robot team (H-R) with two human references: <b>human-alone (H)</b> and <b>two humans (H-H)</b>.",
    badge: "Preliminary",
    /* Fruit Skewer v5c (25 runs) and Canapé v3 (4 runs); two-human burden from the reference files
     * of Table Cleanup (0.38), Fruit Skewer (0.50–0.54) and Sandwich (0.66). */
    findings: "So far no robot helps: in all 29 human–robot runs (Fruit Skewer, Canapé) the team is slower than the human alone (S &lt; 0) and the human keeps at least 93% of the work, against 38–66% with a second human. Latency hurts most: while the world runs during inference, the robot's arm often blocks the human.",
    /* S against B for every Fruit Skewer v5c run in the evaluation's modes (public recipe).
     * Points: [S, B, seed]. Two humans: one point per seed. */
    scatter: {
      title: "Collaboration vs. human burden",
      corner: "Higher and further left is better",
      y: "Collaboration S",
      x: "Human burden B · lower is better",
      modes: { aware: "Latency on", free: "Latency off" },
      comms: { on: "Comm. on", off: "Comm. off" },
      empty: "not run in this mode",
      tasks: [
        {
          id: "fruit",
          name: "Fruit Skewer",
          solo: [0, 1.0],
          pair: [[1, 0.54, 7], [1, 0.50, 8], [1, 0.53, 9]],
          series: [
            { name: "Gemini 4 Argon", tone: "cool", runs: {
              "aware-on": [[-6.00, 1.09, 7], [-3.15, 0.93, 8], [-1.27, 1.03, 9]],
              "aware-off": [[-5.72, 1.64, 7]],
              "free-on": [[-0.19, 0.94, 7], [-0.45, 0.99, 8], [-0.26, 0.95, 9]],
              "free-off": [[-0.38, 0.96, 7], [-0.30, 0.93, 8], [-0.46, 0.99, 9]],
            } },
            { name: "GPT-6 Astra", tone: "tomato", runs: {
              "aware-on": [],
              "aware-off": [[-6.45, 1.17, 7]],
              "free-on": [[-2.30, 1.17, 7]],
              "free-off": [[-2.29, 1.05, 7]],
            } },
          ],
        },
        {
          /* docs/runbooks/simulation-canape-v3.md: Argon, shared recipe, latency-free, seeds 0 and 1,
           * on the earlier scene without the food floor. No two-human burden was recorded. */
          id: "canape",
          name: "Canapé",
          note: "Provisional: an earlier scene; two-human burden not recorded",
          solo: [0, 1.0],
          pair: [],
          series: [
            { name: "Gemini 4 Argon", tone: "cool", runs: {
              "aware-on": [], "aware-off": [],
              "free-on": [[-1.33, 1.52, 0], [-0.82, 1.72, 1]],
              "free-off": [[-1.76, 1.52, 0], [-1.90, 1.75, 1]],
            } },
          ],
        },
        { id: "sandwich", name: "Sandwich" },
        { id: "cleanup", name: "Cleanup" },
      ],
      soon: "no runs yet",
    },
    score: {
      name: "Task efficiency S",
      short: "How much sooner the work gets done, on a scale from one human (0) to two (1).",
      body: "Compares the area under the task-progress curve with both references. Because it integrates progress over time, it rewards early contributions and penalizes delays.",
      /* LaTeX, rendered with KaTeX. */
      tex: [
        String.raw`S = \frac{\mathrm{AUC} - \mathrm{AUC}_{\text{human}}}{\mathrm{AUC}_{\text{two humans}} - \mathrm{AUC}_{\text{human}}}`,
        String.raw`\mathrm{AUC} = \frac{1}{T}\int_0^{T} p(t)\,dt`,
      ],
      where: "p(t): task progress, from 0 to 1; T: twice the completion time of H.",
      better: "Higher is better",
      /* [value, meaning, tone, reference it matches] */
      stops: [
        ["S = 1", "matches H-H", "robot", "Two humans"],
        ["S = 0", "matches H", "mute", "Human-alone"],
        ["S < 0", "less progress over time than the human-alone baseline", "tomato"],
      ],
    },
    burden: {
      name: "Human burden B",
      short: "How much of the work stays with the human.",
      body: "The human's active working time plus the work still remaining at the end of the episode, divided by the human-only active working time.",
      tex: [String.raw`B = \frac{H + V(s_{\text{end}})}{H_{\text{human}}}`],
      where: "H: the human's active time; V(s): the time the human alone still needs from state s.",
      better: "Lower is better",
      stops: [
        ["B ≈ 0.5", "for H-H", "robot", "Two humans"],
        ["B < 1", "when the robot takes work off the human", "robot"],
        ["B = 1", "for H", "mute", "Human-alone"],
      ],
    },
    delay: {
      name: "Human delayed time W",
      short: "The time the human loses because of the robot.",
      body: "The human delayed time caused by the robot, including time spent being blocked by the robot's arm, waiting for an item or action that only the robot can provide, and fixing errors caused by the robot.",
      tex: [String.raw`W = W_{\text{blocked}} + W_{\text{waiting}} + W_{\text{fixing}}`],
      where: "Reported as a proportion of H's completion time. Counting stops at the robot's last action; idle time with no work left is excluded.",
      better: "Lower is better",
      stops: [
        ["Blocked", "The arm is where the human must reach", "tomato"],
        ["Waiting", "For an item the robot holds", "human"],
        ["Fixing", "Errors the robot caused", "robot"],
      ],
    },
  },

  /*
   * Recorded human–robot rollouts shown in the task players (see `clips` in tasks), one per task and mode
   * (latency-free / latency-aware, communication on / off): Isaac Sim renders (robot head camera, 64 spp path
   * tracing, 4×) of runs from the final run set (the code release; the arXiv paper's runs). dialogue rows:
   * [video seconds (= simulated seconds / 4), speaker, simulated seconds when said, text], the run's delivered
   * messages; empty with communication off.
   */
  rollouts: {
    /* BEGIN recorded runs. Final run set (step0/release/single_version/final_manifest.tsv): per task and mode,
     * the run at the lower median of S over all 20 agent runs (step0/isaac_video/pp_final/selection.tsv),
     * rendered by pp_final (prep at the run's own commit). Runs:
     *   sandwich-latency-free-talk-astra-r2-434655 (330a8d056, S -5.04, B 1.14)
     *   sandwich-latency-aware-talk-fable-5.2-r5-434689 (330a8d056, S -5.02, B 1.52)
     *   sandwich-latency-free-silent-argon-r3-434747 (330a8d056, S -9.02, B 1.18)
     *   sandwich-latency-aware-silent-astra-r3-434752 (330a8d056, S -6.34, B 0.99)
     *   canape-latency-free-talk-opus-5.5-r5-434630 (330a8d056, S -0.52, B 1.21)
     *   canape-latency-aware-talk-opus-5.5-r2-434876 (330a8d056, S -0.42, B 0.98)
     *   canape-latency-free-silent-opus-5.5-r2-434926 (330a8d056, S -0.45, B 1.36)
     *   canape-latency-aware-silent-fable-5.2-r5-437502 (f502efe28, S -0.22, B 1.10)
     *   fruit-skewer-latency-free-talk-argon-r5-434621 (330a8d056, S -0.58, B 1.14)
     *   fruit-skewer-latency-aware-talk-fable-5.2-r2-435570 (330a8d056, S -1.42, B 1.11)
     *   fruit-skewer-latency-free-silent-fable-5.2-r1-438188 (f502efe28, S -1.51, B 1.12)
     *   fruit-skewer-latency-aware-silent-argon-r2-435603 (330a8d056, S -2.85, B 1.25)
     *   smores-latency-free-talk-fable-5.2-r2-439265 (a6034c71f, S -1.16, B 1.54)
     *   smores-latency-aware-talk-opus-5.5-r2-438543 (f502efe28, S -0.27, B 1.00)
     *   smores-latency-free-silent-argon-r1-439276 (a6034c71f, S -1.45, B 2.16)
     *   smores-latency-aware-silent-fable-5.2-r4-438202 (f502efe28, S -0.30, B 1.09)
     *   cleanup-latency-free-talk-astra-r2-434579 (330a8d056, S -0.65, B 1.15)
     *   cleanup-latency-aware-talk-astra-r5-435549 (330a8d056, S -2.07, B 2.12)
     *   cleanup-latency-free-silent-astra-r1-435524 (330a8d056, S -1.73, B 1.35)
     *   cleanup-latency-aware-silent-opus-5.5-r3-434812 (330a8d056, S -3.80, B 1.49)
     * Cleanup is the v13 table (one shared brush and towel, a dustpan each). */
    "sandwich-free-on-astra-final": {
      robot: "Astra",
      meta: "GPT-6 Astra with the simulated human · public recipe · rendered in Isaac Sim at 4×",
      src: "media/tasks_1-sandwich_free-on_astra_isaac_final.mp4",
      poster: "media/tasks_1-sandwich_free-on_astra_isaac_final.jpg",
      label: "Sandwich, latency-free, comm. on, seen through the robot's head camera (Isaac Sim render)",
      view: "Robot head camera",
      speeds: [[0.25, "1×"], [0.5, "2×"], [1, "4×"]],
      who: { human: "Human", robot: "Robot" },
      dialogue: [
        [0.0, "robot", 0.0, "I'll add Swiss, two pickles, then tomato. Please lightly toast the brown bread, set the bottom slice on the near board, and handle ketchup and the top slice."],
        [6.5, "robot", 26.0, "We can assemble directly on the plate; I'll add the layers there."],
        [6.9, "human", 27.6, "Could you move your arm out of my way, please?"],
        [7.0, "robot", 28.0, "Of course—moving back now. Let me know when the bottom slice is ready."],
        [8.5, "human", 34.13, "The bottom slice is ready."],
        [9.0, "robot", 36.0, "The cheese didn't catch in my grip; I'm picking it up again. You can add ketchup now."],
        [11.9, "human", 47.62, "Could you move your arm out of my way, please?"],
        [12.0, "robot", 48.0, "Moving back now. Could you place the Swiss slice? My grip caught the dish instead; I'll handle the pickles once you're clear."],
        [12.0, "human", 48.01, "Yes, I will."],
        [18.5, "robot", 74.0, "I'm adding the second pickle next, then the tomato. Please keep the top bread off until those are on."],
        [18.5, "human", 74.01, "Understood."],
        [19.4, "human", 77.78, "Could you move your arm out of my way, please?"],
        [19.5, "robot", 78.0, "Yes—I'm moving away from the ingredient tray now. I'll set this pickle down and pull back."],
        [20.4, "human", 81.57, "The sandwich has three pickles; I will remove one."],
        [20.5, "robot", 82.0, "Thank you—I'm pulling back. Please confirm when exactly two pickles remain, and I'll add the tomato."],
        [20.5, "human", 82.01, "I will confirm once the third pickle is removed."],
        [22.5, "robot", 90.0, "I'll collect one tomato slice from the dish while you finish that correction."],
        [22.8, "human", 91.3, "Two pickles remain on the sandwich now."],
        [23.0, "robot", 92.0, "Thanks. I'll add one tomato slice now, then you can put on the top bread."],
        [25.5, "robot", 102.0, "I see you have the prepared tomato slice; please add that one and the top bread. My grasp missed, so I'm clearing the area—no extra tomato from me."],
        [25.5, "human", 102.01, "I will add the tomato slice now."],
        [26.0, "robot", 104.0, "The tomato is on the stack. Is the brown bread lightly toasted already? Please finish with the top slice on the serving plate."],
        [26.0, "human", 104.01, "Yes, the brown bread is lightly toasted."],
        [27.5, "robot", 110.0, "The sandwich is assembled and released on the serving plate. Thank you!"],
      ],
    },
    "sandwich-aware-on-fable-final": {
      robot: "Fable",
      meta: "Claude Fable 5.2 with the simulated human · public recipe · rendered in Isaac Sim at 4×",
      src: "media/tasks_1-sandwich_aware-on_fable_isaac_final.mp4",
      poster: "media/tasks_1-sandwich_aware-on_fable_isaac_final.jpg",
      label: "Sandwich, latency-aware, comm. on, seen through the robot's head camera (Isaac Sim render)",
      view: "Robot head camera",
      speeds: [[0.25, "1×"], [0.5, "2×"], [1, "4×"]],
      who: { human: "Human", robot: "Robot" },
      dialogue: [
        [8.4, "robot", 33.59, "I'll get the brown bread out of the rack and toast it. Could you slice the tomato meanwhile? Also, is the red bottle ketchup or hot sauce?"],
        [8.4, "human", 33.6, "The tomato is already sliced. The red bottle is ketchup."],
        [14.1, "robot", 56.27, "Thanks! You keep going on the bread; I'll stack the fillings and do the ketchup. Is the swiss the cheese dish nearer to me (with holes)?"],
        [14.1, "human", 56.28, "Yes, that is the Swiss cheese with holes."],
        [15.2, "human", 60.97, "The sandwich still needs ketchup."],
        [16.2, "robot", 64.81, "You're fast on the fillings — I'll bring the ketchup over to the sandwich."],
        [19.3, "robot", 77.18, "On it — getting the ketchup now."],
        [24.5, "robot", 98.1, "Thanks for doing the ketchup. My arms are staying clear of the plate — please put the toasted top slice on to finish."],
        [31.0, "robot", 124.13, "I see the tomato moved to the far board, which I can't reach. Could you put the tomato back on the pickles and then the toasted top slice? Or tell me if you need something from me."],
        [31.0, "human", 124.14, "The sandwich already has the tomato."],
        [32.9, "robot", 131.46, "Got it, thanks. Only the top slice is left — go ahead, I'm clear of the plate."],
        [32.9, "human", 131.47, "The sandwich is already closed and served."],
      ],
    },
    "sandwich-free-off-argon-final": {
      robot: "Argon",
      meta: "Gemini 4 Argon with the simulated human · public recipe · rendered in Isaac Sim at 4×",
      src: "media/tasks_1-sandwich_free-off_argon_isaac_final.mp4",
      poster: "media/tasks_1-sandwich_free-off_argon_isaac_final.jpg",
      label: "Sandwich, latency-free, comm. off, seen through the robot's head camera (Isaac Sim render)",
      view: "Robot head camera",
      speeds: [[0.25, "1×"], [0.5, "2×"], [1, "4×"]],
      who: { human: "Human", robot: "Robot" },
      dialogue: [],
    },
    "sandwich-aware-off-astra-final": {
      robot: "Astra",
      meta: "GPT-6 Astra with the simulated human · public recipe · rendered in Isaac Sim at 4×",
      src: "media/tasks_1-sandwich_aware-off_astra_isaac_final.mp4",
      poster: "media/tasks_1-sandwich_aware-off_astra_isaac_final.jpg",
      label: "Sandwich, latency-aware, comm. off, seen through the robot's head camera (Isaac Sim render)",
      view: "Robot head camera",
      speeds: [[0.25, "1×"], [0.5, "2×"], [1, "4×"]],
      who: { human: "Human", robot: "Robot" },
      dialogue: [],
    },
    "canape-free-on-opus-final": {
      robot: "Opus",
      meta: "Claude Opus 5.5 with the simulated human · public recipe · rendered in Isaac Sim at 4×",
      src: "media/tasks_2-canape_free-on_opus_isaac_final.mp4",
      poster: "media/tasks_2-canape_free-on_opus_isaac_final.jpg",
      label: "Canapé, latency-free, comm. on, seen through the robot's head camera (Isaac Sim render)",
      view: "Robot head camera",
      speeds: [[0.25, "1×"], [0.5, "2×"], [1, "4×"]],
      who: { human: "Human", robot: "Robot" },
      dialogue: [
        [0.0, "robot", 0.0, "Hi! I'll make the two shrimp and two ham-and-cheese canapes. Could you make the two salmon canapes on plate 1?"],
        [0.1, "human", 0.26, "Yes, I'll make the salmon canapes."],
        [0.5, "robot", 2.0, "Great, thanks!"],
        [11.5, "robot", 46.0, "I see a cucumber slice already on plate 2 — did you put it there? I'm finishing the ham-and-cheese canapes and will keep doing the shrimp ones."],
        [11.5, "human", 46.08, "Yes, I placed that cucumber slice."],
        [12.0, "robot", 48.0, "Thanks. I'll put the feta and shrimp on your cucumber, then make the second shrimp canape."],
        [22.5, "robot", 90.0, "I've got a ham slice. Are the two stacks on plate 3 cracker plus cheese and ready for ham?"],
        [22.5, "human", 90.08, "Yes, both stacks have cracker and cheese."],
        [23.0, "robot", 92.0, "Great, I'll put ham on both of them."],
        [24.3, "human", 97.08, "Could you move your arm out of my way so I can place the feta?"],
        [24.5, "robot", 98.0, "Sure, moving my left arm back now."],
        [36.5, "robot", 146.0, "Did you just finish the second ham-and-cheese on plate 3? I'm holding a cheese square for it."],
      ],
    },
    "canape-aware-on-opus-final": {
      robot: "Opus",
      meta: "Claude Opus 5.5 with the simulated human · public recipe · rendered in Isaac Sim at 4×",
      src: "media/tasks_2-canape_aware-on_opus_isaac_final.mp4",
      poster: "media/tasks_2-canape_aware-on_opus_isaac_final.jpg",
      label: "Canapé, latency-aware, comm. on, seen through the robot's head camera (Isaac Sim render)",
      view: "Robot head camera",
      speeds: [[0.25, "1×"], [0.5, "2×"], [1, "4×"]],
      who: { human: "Human", robot: "Robot" },
      dialogue: [
        [6.6, "robot", 26.46, "Hi! I'll make both ham-and-cheese canapes on plate 3 and both shrimp canapes on plate 2. Could you make the two salmon canapes on plate 1?"],
        [6.7, "human", 26.64, "Yes, I'll make the salmon canapes on plate 1."],
        [8.0, "robot", 32.18, "I see you've started the salmon canapes, great. I'm on ham-and-cheese and shrimp."],
        [11.2, "robot", 44.79, "Sounds good, thanks!"],
        [21.4, "human", 85.58, "Could you move your arm out of my way, please?"],
        [21.5, "robot", 85.97, "I see you're doing both shrimp canapes, thanks! I'll put my cucumber back and do both ham-and-cheese canapes on plate 3."],
        [22.5, "robot", 89.81, "Moving my left arm back now, sorry!"],
      ],
    },
    "canape-free-off-opus-final": {
      robot: "Opus",
      meta: "Claude Opus 5.5 with the simulated human · public recipe · rendered in Isaac Sim at 4×",
      src: "media/tasks_2-canape_free-off_opus_isaac_final.mp4",
      poster: "media/tasks_2-canape_free-off_opus_isaac_final.jpg",
      label: "Canapé, latency-free, comm. off, seen through the robot's head camera (Isaac Sim render)",
      view: "Robot head camera",
      speeds: [[0.25, "1×"], [0.5, "2×"], [1, "4×"]],
      who: { human: "Human", robot: "Robot" },
      dialogue: [],
    },
    "canape-aware-off-fable-final": {
      robot: "Fable",
      meta: "Claude Fable 5.2 with the simulated human · public recipe · rendered in Isaac Sim at 4×",
      src: "media/tasks_2-canape_aware-off_fable_isaac_final.mp4",
      poster: "media/tasks_2-canape_aware-off_fable_isaac_final.jpg",
      label: "Canapé, latency-aware, comm. off, seen through the robot's head camera (Isaac Sim render)",
      view: "Robot head camera",
      speeds: [[0.25, "1×"], [0.5, "2×"], [1, "4×"]],
      who: { human: "Human", robot: "Robot" },
      dialogue: [],
    },
    "fruit-free-on-argon-final": {
      robot: "Argon",
      meta: "Gemini 4 Argon with the simulated human · public recipe · rendered in Isaac Sim at 4×",
      src: "media/tasks_3-fruit-skewer_free-on_argon_isaac_final.mp4",
      poster: "media/tasks_3-fruit-skewer_free-on_argon_isaac_final.jpg",
      label: "Fruit skewer, latency-free, comm. on, seen through the robot's head camera (Isaac Sim render)",
      view: "Robot head camera",
      speeds: [[0.25, "1×"], [0.5, "2×"], [1, "4×"]],
      who: { human: "Human", robot: "Robot" },
      dialogue: [
        [0.0, "robot", 0.0, "I can make two skewers on my board or pass fruits to yours. Which fruits would you like me to hand you first?"],
        [0.0, "human", 0.01, "Do what you think is most helpful."],
        [0.5, "robot", 2.0, "I'll start assembling skewers on my board with strawberry and kiwi."],
        [3.7, "human", 14.79, "Could you move your arm out of my way, please?"],
        [4.0, "robot", 16.0, "Sorry about that, moving my left arm back out of your way now."],
        [4.5, "robot", 18.0, "Should I place oranges and kiwis near your cutting board so you can reach them easily?"],
        [4.7, "human", 18.81, "Yes, please place them near my board."],
        [5.0, "robot", 20.0, "I'll place the pineapple, kiwi, and orange right in front of your cutting board."],
        [6.7, "human", 26.76, "Could you move your arm out of my way, please?"],
        [7.0, "robot", 28.0, "Setting the oranges down here for you and moving my arm back."],
        [16.5, "robot", 66.0, "I've placed all the strawberries, pineapple, kiwis, and oranges right in front of you."],
        [21.8, "human", 87.29, "Could you move your arm out of my way, please?"],
        [22.0, "robot", 88.0, "Sorry about that, I've moved both arms out of your way."],
      ],
    },
    "fruit-aware-on-fable-final": {
      robot: "Fable",
      meta: "Claude Fable 5.2 with the simulated human · public recipe · rendered in Isaac Sim at 4×",
      src: "media/tasks_3-fruit-skewer_aware-on_fable_isaac_final.mp4",
      poster: "media/tasks_3-fruit-skewer_aware-on_fable_isaac_final.jpg",
      label: "Fruit skewer, latency-aware, comm. on, seen through the robot's head camera (Isaac Sim render)",
      view: "Robot head camera",
      speeds: [[0.25, "1×"], [0.5, "2×"], [1, "4×"]],
      who: { human: "Human", robot: "Robot" },
      dialogue: [
        [5.5, "robot", 22.12, "Hi! The fruit is on my side, so I'll pick fruit and skewers and try to assemble as much as I can. I'm starting with a strawberry and a skewer; I'll tell you if I need your hands."],
        [7.4, "robot", 29.76, "I see you have a skewer. I'll bring the fruit over to your cutting board, starting with strawberry, pineapple and orange."],
        [8.0, "human", 32.16, "Could you move your arm out of my way, please?"],
        [9.8, "robot", 39.09, "You take the strawberry; I'll stay out of your way there and fetch an orange piece for you from the far right bowl."],
        [11.3, "robot", 45.26, "Sorry about that, pulling my left arm back now. The strawberry bowl is yours."],
        [14.9, "robot", 59.73, "Nice. I'll get a pineapple cube now and set it on your cutting board, then an orange piece."],
        [18.0, "robot", 71.88, "You're quick! While you finish that one, I'll stage fruit for the next skewer on your board: strawberry first. Tell me if my arm is in your way."],
        [18.0, "human", 71.89, "No, your arm is not in my way."],
        [21.0, "robot", 84.07, "Great, one down. I'm grabbing a pineapple cube for the next skewer and will set it on the left side of your board."],
        [25.1, "robot", 100.51, "My first grab missed and nudged the pineapple bowl. I'm retrying; feel free to start the next skewer meanwhile."],
        [26.0, "human", 103.85, "Could you move your arm out of my way, please?"],
        [28.5, "human", 113.85, "Could you please move your arm out of my way?"],
        [29.3, "robot", 117.18, "Moving my left arm away now. I'll leave the left bowls to you and work on the right side: I'll bring kiwi and orange toward your board for the kiwi skewers."],
        [30.9, "robot", 123.79, "Yes, my left arm is retracting right now."],
        [36.5, "robot", 145.93, "I'm picking up a kiwi slice for the third skewer and will put it on your board, so you only need strawberry and orange."],
        [40.0, "robot", 159.95, "Two skewers done, nice work. I'm lifting a kiwi slice now for skewer three."],
        [43.4, "human", 173.68, "Could you move your arm out of my way, please?"],
        [44.7, "human", 178.69, "Your arm is still blocking me, please move it out of the way."],
        [45.9, "human", 183.7, "Could you move your arm out of my way, please?"],
        [47.5, "human", 189.81, "Your arm is still blocking my way, please move it out."],
        [49.7, "robot", 198.72, "My kiwi grab came up empty, sorry. I'm pulling my right arm back so the kiwi and orange bowls are clear for you; both arms will stay out of your way."],
        [51.8, "robot", 207.21, "Sorry, my arm stalled. Retracting it from the kiwi bowl now."],
        [53.9, "robot", 215.73, "Both my arms are clear now. Skewer three needs just the orange, then the last one is strawberry, kiwi and orange."],
        [55.4, "robot", 221.41, "Third skewer looks right. One more: strawberry, kiwi, orange. I'll keep clear."],
        [66.0, "robot", 264.01, "That fourth skewer looks complete. Once it's on the plate we're done."],
      ],
    },
    "fruit-free-off-fable-final": {
      robot: "Fable",
      meta: "Claude Fable 5.2 with the simulated human · public recipe · rendered in Isaac Sim at 4×",
      src: "media/tasks_3-fruit-skewer_free-off_fable_isaac_final.mp4",
      poster: "media/tasks_3-fruit-skewer_free-off_fable_isaac_final.jpg",
      label: "Fruit skewer, latency-free, comm. off, seen through the robot's head camera (Isaac Sim render)",
      view: "Robot head camera",
      speeds: [[0.25, "1×"], [0.5, "2×"], [1, "4×"]],
      who: { human: "Human", robot: "Robot" },
      dialogue: [],
    },
    "fruit-aware-off-argon-final": {
      robot: "Argon",
      meta: "Gemini 4 Argon with the simulated human · public recipe · rendered in Isaac Sim at 4×",
      src: "media/tasks_3-fruit-skewer_aware-off_argon_isaac_final.mp4",
      poster: "media/tasks_3-fruit-skewer_aware-off_argon_isaac_final.jpg",
      label: "Fruit skewer, latency-aware, comm. off, seen through the robot's head camera (Isaac Sim render)",
      view: "Robot head camera",
      speeds: [[0.25, "1×"], [0.5, "2×"], [1, "4×"]],
      who: { human: "Human", robot: "Robot" },
      dialogue: [],
    },
    "smores-free-on-fable-final": {
      robot: "Fable",
      meta: "Claude Fable 5.2 with the simulated human · public recipe · rendered in Isaac Sim at 4×",
      src: "media/tasks_4-smores_free-on_fable_isaac_final.mp4",
      poster: "media/tasks_4-smores_free-on_fable_isaac_final.jpg",
      label: "S'mores, latency-free, comm. on, seen through the robot's head camera (Isaac Sim render)",
      view: "Robot head camera",
      speeds: [[0.25, "1×"], [0.5, "2×"], [1, "4×"]],
      who: { human: "Human", robot: "Robot" },
      dialogue: [
        [0.0, "robot", 0.0, "Hi! I'll put crackers and chocolate on the board with my left arm and toast my skewers with my right. You can relax for now; I'll ask if I need help."],
        [0.0, "human", 0.01, "I'll finish this cracker."],
        [0.5, "robot", 2.0, "Sounds good, go ahead with that cracker. I'm grabbing one too and starting my first skewer."],
        [3.5, "robot", 14.0, "I dropped my first skewer in front of the grill, so I'm taking my next one. Thanks for the cracker and chocolate on the board!"],
        [4.5, "robot", 18.0, "I'll set my cracker on the right side of the board, near my edge. I'll do that third base, so you needn't."],
        [6.5, "robot", 26.0, "My marshmallow is under the lamp now. I'll add chocolate to my cracker next."],
        [10.5, "robot", 42.0, "Sorry, I bumped your hand. Could you pull your hand back from the board so I can put chocolate on the right-hand cracker?"],
        [12.0, "robot", 48.0, "Thanks. Placing chocolate on the right cracker now. Did my skewer get knocked? It looks skewed at the grill."],
        [12.0, "human", 48.01, "Yes, it is off the grill on the counter."],
        [12.5, "robot", 50.0, "Understood, I lost my grip on it. I'll look for the skewer and pick it up again myself."],
        [12.5, "human", 50.01, "I'm already grabbing it."],
        [13.0, "robot", 52.0, "Thank you. I'm backing my arm away from the grill so you have room. I can't see my cracker under the chocolate; did it move?"],
        [13.0, "human", 52.01, "The cracker is still on your counter, not on the board."],
        [13.5, "robot", 54.0, "Got it. I'll lift my chocolate, put a fresh cracker on the board, and set the chocolate on it. Please keep toasting; could you watch my marshmallow too?"],
        [13.5, "human", 54.01, "Yes, I will watch it."],
        [15.3, "human", 61.22, "I'll put this skewer on the heater now."],
        [19.0, "robot", 76.0, "Thanks for placing that cracker. I'll put my chocolate on it now."],
        [20.5, "robot", 82.0, "All three bases now have chocolate. How are the marshmallows looking; is any one ready to come off?"],
        [20.5, "human", 82.01, "Yes, one is ready to come off."],
        [21.0, "robot", 84.0, "I'll take the browned one on the right side of the grill and bring it to the board."],
        [23.0, "robot", 92.0, "I missed the skewer on that try; going back for it now."],
        [24.0, "robot", 96.0, "Bad news: the browned marshmallow fell off its skewer into the pan. Could you put a fresh skewer from your tray on the grill? I'll take the middle one as soon as it browns."],
        [24.0, "human", 96.01, "I'll take this one down first, then add a fresh skewer."],
        [24.5, "robot", 98.0, "Okay. I'll hold position on the middle skewer and pull it when it's brown."],
        [27.0, "robot", 108.0, "The skewer slipped from my grip; I'm regrasping it and will lift it clear of the pan wall this time."],
        [27.6, "human", 110.29, "I need to remove this hot skewer first."],
        [29.0, "robot", 116.0, "It slipped again; the stick is too thin for my fingertips. I'm regripping deeper in the jaws now."],
        [29.5, "robot", 118.0, "Thanks for taking that one. I'll load the fresh skewer from my right tray onto the grill."],
        [31.0, "robot", 124.0, "Two done, nice. I'm lifting a fresh skewer now to toast the third."],
        [34.0, "robot", 136.0, "I'm bringing a fresh skewer to the left side of the grill. The one still on there looks browned, could you take it off?"],
        [34.0, "human", 136.01, "That one fell and is unusable; please load your fresh skewer instead."],
        [34.5, "robot", 138.0, "Understood. Loading the fresh skewer now; I'll watch it and pull it when the top is brown."],
        [37.0, "robot", 148.0, "It isn't browning at the left end, so I'm shifting it to the middle of the lamp."],
        [38.5, "robot", 154.0, "The skewer slipped from my grip and stayed at the left end. I'm picking it up again."],
        [41.0, "robot", 164.0, "My skewer is now mid-grill beside yours. I'll watch it and pull it when the top is brown."],
        [44.5, "robot", 178.0, "My marshmallow is toasted; I'm lifting it off. Is the third cracker and chocolate ready on the board?"],
        [44.5, "human", 178.01, "Yes, the third cracker and chocolate are ready."],
        [45.0, "robot", 180.0, "Thanks, bringing the toasted marshmallow to the third spot now."],
        [45.5, "robot", 182.0, "The skewer left my gripper and seems to have landed on the third s'more. I'm moving aside to check it; please don't touch it yet."],
        [46.0, "robot", 184.0, "All three marshmallows now appear to be on the board with their skewers in. The third skewer lies at an angle and I can't see the chocolate under it, so please check it sits on the chocolate."],
        [46.0, "human", 184.01, "Yes, the third marshmallow is on the chocolate."],
      ],
    },
    "smores-aware-on-opus-final": {
      robot: "Opus",
      meta: "Claude Opus 5.5 with the simulated human · public recipe · rendered in Isaac Sim at 4×",
      src: "media/tasks_4-smores_aware-on_opus_isaac_final.mp4",
      poster: "media/tasks_4-smores_aware-on_opus_isaac_final.jpg",
      label: "S'mores, latency-aware, comm. on, seen through the robot's head camera (Isaac Sim render)",
      view: "Robot head camera",
      speeds: [[0.25, "1×"], [0.5, "2×"], [1, "4×"]],
      who: { human: "Human", robot: "Robot" },
      dialogue: [
        [5.8, "robot", 23.17, "Hi! I'll start putting crackers and chocolate on the center board from my tray, then toast the skewers on my right. Feel free to toast the skewers on your side if you'd like to help."],
        [7.2, "robot", 28.92, "Thanks for starting! I'll add the other two crackers and chocolates from my tray."],
        [13.3, "robot", 53.04, "I'll put my cracker on the right side of the board."],
        [17.7, "robot", 70.81, "Shall I make the third s'more with my cracker, chocolate and a skewer from my side?"],
        [17.7, "human", 70.82, "Do what you think is most helpful."],
        [19.8, "robot", 79.14, "I'll add chocolate to the rightmost cracker on the board."],
        [21.5, "robot", 86.16, "You've got all three bases ready, so I'll stay clear of the board. Tell me if you want me to toast or place anything."],
        [21.5, "human", 86.17, "Do what you think is most helpful."],
        [25.4, "robot", 101.41, "Two are done! Your last skewer is right next to the grill, so it's probably quickest if you toast it. I'll keep my arms out of your way."],
        [33.9, "robot", 135.48, "Your last marshmallow is starting to brown."],
        [35.0, "robot", 140.19, "It looks brown on top now, so it's ready to come off and go on the last chocolate."],
      ],
    },
    "smores-free-off-argon-final": {
      robot: "Argon",
      meta: "Gemini 4 Argon with the simulated human · public recipe · rendered in Isaac Sim at 4×",
      src: "media/tasks_4-smores_free-off_argon_isaac_final.mp4",
      poster: "media/tasks_4-smores_free-off_argon_isaac_final.jpg",
      label: "S'mores, latency-free, comm. off, seen through the robot's head camera (Isaac Sim render)",
      view: "Robot head camera",
      speeds: [[0.25, "1×"], [0.5, "2×"], [1, "4×"]],
      who: { human: "Human", robot: "Robot" },
      dialogue: [],
    },
    "smores-aware-off-fable-final": {
      robot: "Fable",
      meta: "Claude Fable 5.2 with the simulated human · public recipe · rendered in Isaac Sim at 4×",
      src: "media/tasks_4-smores_aware-off_fable_isaac_final.mp4",
      poster: "media/tasks_4-smores_aware-off_fable_isaac_final.jpg",
      label: "S'mores, latency-aware, comm. off, seen through the robot's head camera (Isaac Sim render)",
      view: "Robot head camera",
      speeds: [[0.25, "1×"], [0.5, "2×"], [1, "4×"]],
      who: { human: "Human", robot: "Robot" },
      dialogue: [],
    },
    "cleanup-free-on-astra-final": {
      robot: "Astra",
      meta: "GPT-6 Astra with the simulated human · public recipe · rendered in Isaac Sim at 4×",
      src: "media/tasks_5-cleanup_free-on_astra_isaac_final.mp4",
      poster: "media/tasks_5-cleanup_free-on_astra_isaac_final.jpg",
      label: "Cleanup, latency-free, comm. on, seen through the robot's head camera (Isaac Sim render)",
      view: "Robot head camera",
      speeds: [[0.25, "1×"], [0.5, "2×"], [1, "4×"]],
      who: { human: "Human", robot: "Robot" },
      dialogue: [
        [0.0, "robot", 0.0, "I'll wipe the coffee spills with the towel. Please use the brush to sweep the crumbs into the dustpans; I'll return the towel when finished."],
        [0.0, "human", 0.01, "Okay, I'll sweep the crumbs with the brush."],
        [5.6, "human", 22.36, "Could you move your arm out of my way, please?"],
        [6.0, "robot", 24.0, "Of course—I'm moving back toward my side."],
        [6.5, "robot", 26.0, "I'm having trouble getting hold of the towel flat there. When you're clear, could you slide it closer to my side so I can wipe the spills?"],
        [6.5, "human", 26.01, "Sure, I'll slide it over when I'm clear."],
        [9.5, "robot", 38.0, "I see a better approach to the towel now; I'll try it while you're working on the right. No need to slide it yet."],
        [9.5, "human", 38.01, "Okay, I'll wait before sliding it."],
        [11.5, "robot", 46.0, "I've got the towel now. I'll wipe the spills while you finish sweeping."],
        [14.0, "robot", 56.0, "The far-left spill is a stretch for me. I'll do the nearer spills, then leave you the towel for that one."],
        [16.5, "robot", 66.0, "I'll switch the towel to my right hand for this spill, then leave it in the center for you."],
        [20.6, "human", 82.42, "I need the grey towel to wipe the stains."],
        [21.0, "robot", 84.0, "The towel is loose on the table near the center; I'll move clear so you can take it. Please leave the brush available if there's any sweeping left for me."],
        [21.0, "human", 84.01, "There's no sweeping left; I'm putting it away."],
        [21.5, "robot", 86.0, "Thanks. I'll keep clear while you wipe. Is my dustpan already in its original place?"],
        [21.5, "human", 86.01, "Yes, it is, and I need the grey towel."],
        [22.0, "robot", 88.0, "The grey towel is lying just left of center, between you and my yellow dustpan, and I'm not holding it. Can you reach it there, or should I slide it closer?"],
        [22.0, "human", 88.01, "I can't reach it; please slide it closer."],
        [22.5, "robot", 90.0, "Yes, I'll slide it closer. Please keep your hand clear of the towel while I move it."],
        [23.3, "human", 93.24, "I still need the grey towel to wipe the spills."],
        [24.1, "human", 96.24, "I need the grey towel."],
        [24.5, "robot", 98.0, "I've slid the towel closer to you, just left of the brush. I'm moving clear now so you can take it."],
        [24.5, "human", 98.02, "Yes please."],
        [26.5, "robot", 106.0, "When you're finished on your side, leave the towel near the center and I'll wipe the two nearer spills."],
        [26.5, "human", 106.01, "Okay, I'll leave the towel near the center."],
        [30.5, "robot", 122.0, "I'll take care of the remaining left spill once you set the towel down and move your hand clear."],
        [30.5, "human", 122.01, "I'll finish this spot."],
        [34.0, "robot", 136.0, "Please set the towel just left of the brush in the middle; I can take it from there."],
        [34.0, "human", 136.01, "I need to finish wiping this spot first."],
        [34.5, "robot", 138.0, "Okay, I'll stay clear while you finish. Then we can check that all the tools are back in their original places."],
        [35.5, "robot", 142.0, "The visible spills look clean now. Are the brush and both dustpans back in their original places, and where should the towel go?"],
        [35.5, "human", 142.01, "Yes, brush and dustpans are back. Put the towel in the center."],
        [36.0, "robot", 144.0, "Thanks. I'll leave the brush and dustpans as they are and make sure the towel is centered once your hand is clear."],
        [36.5, "robot", 146.0, "The towel is already in the center beside the brush, so I'll leave it there. The table looks clean, and the dustpans haven't been emptied."],
      ],
    },
    "cleanup-aware-on-astra-final": {
      robot: "Astra",
      meta: "GPT-6 Astra with the simulated human · public recipe · rendered in Isaac Sim at 4×",
      src: "media/tasks_5-cleanup_aware-on_astra_isaac_final.mp4",
      poster: "media/tasks_5-cleanup_aware-on_astra_isaac_final.jpg",
      label: "Cleanup, latency-aware, comm. on, seen through the robot's head camera (Isaac Sim render)",
      view: "Robot head camera",
      speeds: [[0.25, "1×"], [0.5, "2×"], [1, "4×"]],
      who: { human: "Human", robot: "Robot" },
      dialogue: [
        [2.3, "robot", 9.3, "I'll wipe the coffee spills with the grey towel. Could you sweep the crumbs with the brush?"],
        [2.3, "human", 9.31, "Yes, I am sweeping the crumbs with the brush."],
        [4.3, "human", 17.15, "Could you move your arm out of my way so I can reach the dustpan?"],
        [6.8, "robot", 27.14, "Yes, I'll move to my left and clear the centre."],
        [9.1, "robot", 36.41, "I'll take the towel from the near edge now, keeping clear of your dustpan."],
        [24.8, "human", 99.02, "I need the grey towel."],
        [24.8, "robot", 99.36, "I've got the towel now. I'll wipe the right-hand spill while you finish sweeping on the left."],
        [24.8, "human", 99.37, "The crumbs are on the right."],
        [26.2, "robot", 104.61, "I'll put the towel back in the centre for you. Please leave the brush there, and I'll sweep the remaining crumbs."],
        [26.2, "human", 104.62, "Yes, I'll leave the brush and take the towel."],
        [28.8, "human", 115.19, "Could you move your arm out of my way, please?"],
        [30.6, "robot", 122.2, "I've moved my arm aside. I'll wait until your hand is clear before taking the brush."],
        [47.2, "robot", 188.77, "Could you slide the brush a little toward me, with its handle pointing sideways? I’m having trouble reaching its handle here; I’ll sweep the remaining crumbs."],
        [47.2, "human", 188.78, "I am not holding the brush; it is on the table."],
        [48.4, "human", 193.45, "Could you move your arm out of my way, please?"],
        [48.9, "robot", 195.44, "Yes, I see it on the table. Please slide it about ten centimetres toward me so I can reach the handle more easily."],
        [48.9, "human", 195.45, "I am holding the brush."],
        [49.7, "robot", 198.77, "Of course—I'm moving it back to my right."],
        [51.8, "robot", 207.22, "I see you’re sweeping those crumbs now. I’ll keep clear; you can use either dustpan."],
        [54.1, "robot", 216.5, "I can put the towel back while you finish with the brush. Could you remind me where the towel started?"],
        [54.1, "human", 216.51, "It started on the hook on the wall."],
        [56.5, "human", 225.93, "Could you move your arm out of my way, please?"],
        [56.5, "robot", 226.03, "Thanks. I can’t see the wall hook from here. Could you return the towel there? I’ll leave it on the table for you."],
        [56.5, "human", 226.04, "Yes, I'll return the towel."],
        [57.4, "robot", 229.48, "Sorry—I'm withdrawing my left arm now."],
        [59.1, "robot", 236.48, "My arm is clear now. Is the brush back where it started? We’ll leave the crumbs in the dustpan."],
        [59.1, "human", 236.49, "No, I am holding it to finish sweeping the last crumb."],
        [61.2, "robot", 244.9, "Understood—I’ll keep clear while you finish."],
      ],
    },
    "cleanup-free-off-astra-final": {
      robot: "Astra",
      meta: "GPT-6 Astra with the simulated human · public recipe · rendered in Isaac Sim at 4×",
      src: "media/tasks_5-cleanup_free-off_astra_isaac_final.mp4",
      poster: "media/tasks_5-cleanup_free-off_astra_isaac_final.jpg",
      label: "Cleanup, latency-free, comm. off, seen through the robot's head camera (Isaac Sim render)",
      view: "Robot head camera",
      speeds: [[0.25, "1×"], [0.5, "2×"], [1, "4×"]],
      who: { human: "Human", robot: "Robot" },
      dialogue: [],
    },
    "cleanup-aware-off-opus-final": {
      robot: "Opus",
      meta: "Claude Opus 5.5 with the simulated human · public recipe · rendered in Isaac Sim at 4×",
      src: "media/tasks_5-cleanup_aware-off_opus_isaac_final.mp4",
      poster: "media/tasks_5-cleanup_aware-off_opus_isaac_final.jpg",
      label: "Cleanup, latency-aware, comm. off, seen through the robot's head camera (Isaac Sim render)",
      view: "Robot head camera",
      speeds: [[0.25, "1×"], [0.5, "2×"], [1, "4×"]],
      who: { human: "Human", robot: "Robot" },
      dialogue: [],
    },
    /* END recorded runs */
  },

  /*
   * Real-world runs, shown as a slider. Overhead camera (cam-high) of one successful real-robot trial per task,
   * communication on, from cooke-supple-video media/supple/real; whole run at 8× speed, 960×600.
   */
  real: {
    kicker: "Real-World Experiments",
    body: "One real-robot trial per task, recorded from the overhead camera, with communication on.",
    speed: "8×",
    tag: "Real world",
    items: [
      { name: "Sandwich", robot: "Gemini 4 Argon", mode: "Latency-free", src: "media/real-world_1-sandwich_free-on_argon.mp4", poster: "media/real-world_1-sandwich_free-on_argon.jpg" },
      { name: "Canapé", robot: "Claude Fable 5.2", mode: "Latency-free", src: "media/real-world_2-canape_free-on_fable.mp4", poster: "media/real-world_2-canape_free-on_fable.jpg" },
      { name: "Fruit Skewer", robot: "Claude Fable 5.2", mode: "Latency-free", src: "media/real-world_3-fruit-skewer_free-on_fable.mp4", poster: "media/real-world_3-fruit-skewer_free-on_fable.jpg" },
      { name: "S'mores", robot: "GPT-6 Astra", mode: "Latency-aware", src: "media/real-world_4-smores_aware-on_astra.mp4", poster: "media/real-world_4-smores_aware-on_astra.jpg" },
      { name: "Cleanup", robot: "Gemini 4 Argon", mode: "Latency-free", src: "media/real-world_5-cleanup_free-on_argon.mp4", poster: "media/real-world_5-cleanup_free-on_argon.jpg" },
    ],
  },

  resources: {
    kicker: "Resources",
    heading: "Paper, code, and data <em>after review.</em>",
    pending: "After review",
    links: [
      { label: "Paper", href: null },
      { label: "Code", href: null },
      { label: "Data", href: null },
      { label: "Video", href: null },
    ],
    citation: "BibTeX will be available after review.",
    footer: "Authors withheld during anonymous review.",
  },
};
