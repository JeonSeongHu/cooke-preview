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
        clips: { "free-on": "sandwich-free-on-fable-isaac", "aware-on": "sandwich-aware-on-argon-isaac" },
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
        clips: { "free-on": "canape-free-on-astra-isaac", "aware-on": "canape-aware-on-opus-isaac" },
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
        clips: { "free-on": "fruit-free-on-astra-isaac", "aware-on": "fruit-aware-on-opus-isaac" },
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
        clips: { "free-on": "smores-free-on-astra-isaac", "aware-on": "smores-aware-on-argon-isaac" },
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
        clips: { "free-on": "cleanup-free-on-fable-isaac", "aware-on": "cleanup-aware-on-astra-isaac" },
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
   * Recorded human–robot rollouts shown in the task players (see `clips` in tasks), one per task and
   * latency mode, all with communication on. Generated from the dashboard recordings in projectpage/:
   * the robot head camera is cropped, and the dialogue is transcribed from the recording's dialogue
   * panel. dialogue rows: [video seconds in the cropped clip, speaker, simulated seconds when said, text].
   */
  rollouts: {
    /* BEGIN recorded runs (generated from projectpage/*.mp4; head camera cropped, dialogue transcribed from the recording) */
    /* Tasks 1-4: Isaac Sim renders of the median comm-on H-R rollout per latency mode (API rerun on the fixed code),
     * robot head camera at 4x; dialogue from the runs' messages. Cleanup: the v13 table (one shared brush and towel, a
     * dustpan each), runs 422606 and 422580 on the fixed code 4df89717d. */
    "sandwich-free-on-fable-isaac": {
      robot: "Fable",
      meta: "Claude Fable 5.2 with the simulated human · public recipe · rendered in Isaac Sim at 4×",
      src: "media/tasks_1-sandwich_free-on_fable_isaac.mp4",
      poster: "media/tasks_1-sandwich_free-on_fable_isaac.jpg",
      label: "Sandwich, latency off, communication on, seen through the robot's head camera (Isaac Sim render)",
      view: "Robot head camera",
      speeds: [[0.25, "1×"], [0.5, "2×"], [1, "4×"]],
      who: { human: "Human", robot: "Robot" },
      dialogue: [
        [0.0, "robot", 0.0, "I'll fetch the brown bread and handle toasting. Could you get the swiss, two pickles and a sliced tomato ready?"],
        [0.0, "human", 0.01, "Yes, I'll get those ingredients ready."],
        [4.5, "robot", 18.0, "I see you're at the bread. Are you taking both brown slices to toast, or shall I take the right one?"],
        [4.5, "human", 18.01, "Do what you think is most helpful."],
        [5.0, "robot", 20.0, "I'll bring the second brown slice over for toasting."],
        [5.5, "robot", 22.0, "Sorry, I knocked the second brown slice out behind the rack and can't reach it there. Could you toast that one too? I'll get the ketchup ready."],
        [5.5, "human", 22.01, "I'll toast that second slice."],
        [10.5, "robot", 42.0, "I have the ketchup. Tell me when the bottom bread is down and where you're assembling, and I'll add the ketchup."],
        [12.5, "robot", 50.0, "Bringing the ketchup over the bread on the plate now — please keep your hand clear for a moment, then go ahead with swiss, pickles and tomato."],
        [12.5, "human", 50.01, "I'm finishing placement now."],
        [13.5, "robot", 54.0, "Adding ketchup to the bottom bread now."],
        [13.8, "human", 55.19, "Could you move your arm out of my way, please?"],
        [14.0, "robot", 56.0, "Moving out of your way now. I don't think the ketchup came out yet — go ahead with your layers and I'll add it when you say the plate is free."],
        [15.0, "robot", 60.0, "Plate looks free — I'm coming in with the ketchup for a few seconds, then I'll pull back for your pickles."],
        [16.0, "robot", 64.0, "Pulling back — the plate is yours for the pickles. Can you see whether ketchup landed on the sandwich?"],
        [16.0, "human", 64.01, "I do not see ketchup on the sandwich."],
        [16.5, "robot", 66.0, "Thanks. Finish the pickles and tomato; I'll try the ketchup again as soon as your hand is clear, before the top bread goes on."],
        [16.5, "human", 66.01, "I will."],
        [18.5, "robot", 74.0, "Quick check before I pour anything: the bottle I'm holding is red with a green cap. Is that the ketchup or the hot sauce? If it's hot sauce, where is the ketchup?"],
        [18.5, "human", 74.01, "It is the ketchup."],
        [19.0, "robot", 76.0, "Thanks. I'm bringing the ketchup over the sandwich now and holding it there a few seconds; please wait with the tomato until I pull back."],
        [19.0, "human", 76.01, "I'll wait."],
        [21.5, "robot", 86.0, "I'm pulling back now. Can you see ketchup on the sandwich? If so, go ahead with the tomato and top bread."],
        [21.5, "human", 86.01, "No, I do not see ketchup."],
        [22.0, "robot", 88.0, "Understood. After the tomato is down, please hold the top bread for a moment; I'll try the ketchup once more right over the tomato."],
        [22.0, "human", 88.01, "I will hold the top bread after the tomato is placed."],
        [22.5, "robot", 90.0, "Coming in with the ketchup now; I'll hold it over the tomato for a few seconds."],
        [24.0, "robot", 96.0, "I think the ketchup landed on the tomato this time. Pulling back — please check, and if you see it, put the top bread on."],
        [24.0, "human", 96.01, "Yes, I see ketchup on the tomato."],
        [24.5, "robot", 98.0, "Great, ketchup is done. I'm staying clear while you set the top bread on to finish the sandwich."],
        [25.0, "robot", 100.0, "The sandwich looks complete. I'm setting the ketchup bottle down on my side, away from the plate."],
      ],
    },
    "sandwich-aware-on-argon-isaac": {
      robot: "Argon",
      meta: "Gemini 4 Argon with the simulated human · public recipe · rendered in Isaac Sim at 4×",
      src: "media/tasks_1-sandwich_aware-on_argon_isaac.mp4",
      poster: "media/tasks_1-sandwich_aware-on_argon_isaac.jpg",
      label: "Sandwich, latency on, communication on, seen through the robot's head camera (Isaac Sim render)",
      view: "Robot head camera",
      speeds: [[0.25, "1×"], [0.5, "2×"], [1, "4×"]],
      who: { human: "Human", robot: "Robot" },
      dialogue: [
        [3.2, "robot", 12.86, "Could you toast the two brown bread slices lightly? I can help bring the bread over or gather the swiss cheese, pickles, tomato, and ketchup."],
        [3.2, "human", 12.87, "I am loading the second slice; do what you think is most helpful."],
        [5.3, "robot", 21.37, "I'll grab the ketchup bottle and start preparing the ingredients on the front board."],
        [7.2, "human", 28.94, "Could you move your arm out of my way, please?"],
        [19.0, "robot", 75.81, "Sorry about that! Moving my left arm back now while I grab the ketchup."],
      ],
    },
    "canape-free-on-astra-isaac": {
      robot: "Astra",
      meta: "GPT-6 Astra with the simulated human · public recipe · rendered in Isaac Sim at 4×",
      src: "media/tasks_2-canape_free-on_astra_isaac.mp4",
      poster: "media/tasks_2-canape_free-on_astra_isaac.jpg",
      label: "Canapé, latency off, communication on, seen through the robot's head camera (Isaac Sim render)",
      view: "Robot head camera",
      speeds: [[0.25, "1×"], [0.5, "2×"], [1, "4×"]],
      who: { human: "Human", robot: "Robot" },
      dialogue: [
        [0.0, "robot", 0.0, "I'll make one of each canape, using the nearer half of each serving plate. Please make the other one of each on the farther halves."],
        [0.1, "human", 0.26, "Understood, I'll take the farther halves."],
        [7.5, "robot", 30.0, "I see a second cracker on plate 1. I'll add its herb cheese and salmon, and finish my ham-and-cheese."],
        [8.0, "robot", 32.0, "You're already adding the herb cheese—thanks. I'll put the salmon on that one."],
        [13.0, "robot", 52.0, "The thin salmon and ham are slipping past my jaws. Could you finish those toppings? I'll handle the feta and shrimp layers."],
        [13.0, "human", 52.08, "Okay, I'll finish the salmon and ham toppings."],
        [20.5, "robot", 82.0, "I haven't secured the feta cubes. Could you place those on the cucumber bases? I'm trying the shrimp with a tilted grasp."],
        [20.5, "human", 82.08, "Okay, I'll finish this cheese and place the feta next."],
        [21.5, "robot", 86.0, "I've got a shrimp securely now. I'll hold it above plate 2 while you finish the feta."],
        [22.0, "robot", 88.0, "The shrimp slipped onto plate 2 beside the base; I'll reposition it. I'll also move the loose cucumber from the board onto the plate."],
        [23.5, "robot", 94.0, "Please place the second cucumber base from your side as well; I'll focus on repositioning the shrimp."],
        [23.5, "human", 94.08, "Okay, I'm placing the cucumber base now."],
        [27.0, "robot", 108.0, "I'll wait for your hand to clear before picking up the loose shrimp."],
        [27.0, "human", 108.08, "Could you move your arm out of my way so I can place this feta?"],
        [27.5, "robot", 110.0, "Sorry—I'm moving my arm back out of your way."],
        [28.0, "robot", 112.0, "Thank you. I'll try the loose shrimp from the left; could you add the shrimp to the other base?"],
        [28.0, "human", 112.08, "Okay, I'll add the shrimp to the other base."],
        [29.0, "robot", 116.0, "I still can't secure the loose shrimp. Could you place it on its feta as well? I'm moving clear so you can finish both toppings."],
        [29.0, "human", 116.08, "Okay, I'll place the shrimp once you're clear."],
        [29.5, "robot", 118.0, "I'm clear now."],
        [31.0, "robot", 124.0, "Just one shrimp remains: the left cucumber-and-feta stack on the middle plate still needs its topping."],
      ],
    },
    "canape-aware-on-opus-isaac": {
      robot: "Opus",
      meta: "Claude Opus 5.5 with the simulated human · public recipe · rendered in Isaac Sim at 4×",
      src: "media/tasks_2-canape_aware-on_opus_isaac.mp4",
      poster: "media/tasks_2-canape_aware-on_opus_isaac.jpg",
      label: "Canapé, latency on, communication on, seen through the robot's head camera (Isaac Sim render)",
      view: "Robot head camera",
      speeds: [[0.25, "1×"], [0.5, "2×"], [1, "4×"]],
      who: { human: "Human", robot: "Robot" },
      dialogue: [
        [5.7, "robot", 22.88, "Hi! I'll build the two salmon canapes on plate 1 and the two ham-and-cheese canapes on plate 3. Could you make the two shrimp canapes on plate 2?"],
        [5.8, "human", 23.0, "Yes, I'll make the shrimp canapes."],
        [8.1, "robot", 32.32, "I see you've started with salmon. Change of plan: I'll make both shrimp canapes on plate 2 and then help with whatever's left."],
        [12.2, "robot", 48.83, "Great, thanks! Then I'll do the remaining salmon canape and both ham-and-cheese canapes."],
        [20.6, "robot", 82.34, "I'm putting herb cheese on the cracker on plate 1, and starting a ham-and-cheese canape on plate 3."],
        [22.5, "robot", 89.96, "Are you building the second salmon canape on plate 1? I'm holding a herb cheese and can add it if that cracker needs one."],
        [22.5, "human", 90.08, "No, both salmon canapes are done. I'm making a ham-and-cheese canape on plate three."],
        [23.8, "human", 95.08, "Could you move your arm out of my way, please?"],
        [25.0, "robot", 100.17, "Got it. I'll build the other ham-and-cheese canape on the near side of plate 3, so you only need to do yours."],
        [26.4, "robot", 105.44, "Sorry, moving back now. Tell me when you're done on plate 3 and I'll add mine."],
        [31.0, "human", 124.08, "I'm done on plate three."],
        [33.8, "robot", 135.35, "Thanks! I'll now make the last ham-and-cheese canape on plate 3."],
        [33.8, "human", 135.39, "Okay, you make the last one."],
        [36.3, "human", 145.01, "I'll place the cracker for the last canape to keep things moving."],
        [38.6, "robot", 154.44, "Okay, on it."],
        [40.4, "robot", 161.41, "Thanks! I'll add the cheese square and ham on top of that cracker."],
        [40.4, "human", 161.65, "Okay."],
      ],
    },
    "fruit-free-on-astra-isaac": {
      robot: "Astra",
      meta: "GPT-6 Astra with the simulated human · public recipe · rendered in Isaac Sim at 4×",
      src: "media/tasks_3-fruit-skewer_free-on_astra_isaac.mp4",
      poster: "media/tasks_3-fruit-skewer_free-on_astra_isaac.jpg",
      label: "Fruit skewer, latency off, communication on, seen through the robot's head camera (Isaac Sim render)",
      view: "Robot head camera",
      speeds: [[0.25, "1×"], [0.5, "2×"], [1, "4×"]],
      who: { human: "Human", robot: "Robot" },
      dialogue: [
        [0.0, "robot", 0.0, "I'll bring the fruit to your board in sets. Please thread and plate the skewers: two strawberry–pineapple–orange and two strawberry–kiwi–orange."],
        [3.3, "human", 13.3, "Could you move your arm out of my way, please?"],
        [3.5, "robot", 14.0, "Of course—I'm moving both arms back. I'll stage the fruit on my board instead, so yours stays clear."],
        [5.0, "robot", 20.0, "A strawberry and orange are ready at the far edge of my board. I'll bring pineapple next."],
        [8.5, "robot", 34.0, "One complete pineapple-type set is ready on my board, and I'm clearing it for you. I'll stage the second pineapple next."],
        [15.5, "robot", 62.0, "I've staged both pineapples and am bringing the second strawberry. Could you handle the remaining oranges? They're slipping from my gripper."],
        [15.5, "human", 62.01, "Sure, I can handle the oranges."],
        [16.5, "robot", 66.0, "I'll stage the strawberry and kiwi for the other kiwi skewer next."],
        [18.7, "human", 74.82, "Could you move your arm out of my way, please?"],
        [19.0, "robot", 76.0, "Of course—I'm moving my right arm back from the fruit dishes."],
        [20.0, "robot", 80.0, "All remaining strawberries and both pineapples are on the board. Is it clear for me to fetch the last kiwi slice now?"],
        [20.0, "human", 80.01, "Yes, it is clear for you to fetch the last kiwi slice."],
        [22.0, "robot", 88.0, "I've got the last kiwi slice; I'm placing it beside the strawberry nearest us."],
        [23.0, "robot", 92.0, "The kiwi is on the board, and I'm clearing the workspace. Please use the staged fruit for the remaining skewers."],
        [23.0, "human", 92.01, "I'll use the staged fruit."],
        [25.0, "robot", 100.0, "I'll bring the remaining orange piece to the board for you."],
        [26.0, "human", 104.03, "I need a strawberry from your board to complete this skewer."],
        [26.5, "robot", 106.0, "I'll bring a strawberry over to your board."],
        [29.5, "robot", 118.0, "The strawberry is on the near-left side of your board. I'm moving clear."],
        [30.0, "robot", 120.0, "I'll bring the next strawberry and kiwi closer while you finish that skewer."],
        [32.9, "human", 131.76, "Could you move your arms out of my way, please?"],
        [33.0, "robot", 132.0, "Sorry—I'm moving both arms back to my side now."],
        [33.5, "robot", 134.0, "I have the next strawberry and kiwi ready. Let me know when it's clear to place them on your board."],
        [33.9, "human", 135.78, "Yes, my board is clear for you to place them."],
        [34.0, "robot", 136.0, "Thanks. I'll place them, then move clear again."],
        [37.5, "robot", 150.0, "The strawberry and kiwi are on your board. I'm moving clear, then I'll bring the orange."],
        [41.5, "robot", 166.0, "I've got the orange; I'll place it on your board next."],
        [43.0, "human", 171.85, "Could you move your arm out of my way, please?"],
        [43.0, "robot", 172.0, "Yes—moving back now. The orange is on your board."],
        [43.5, "robot", 174.0, "I'll prepare the fruit for the last pineapple skewer while you finish this one."],
        [45.5, "robot", 182.0, "I've got the last strawberry and orange ready. Let me know when your board is clear for them."],
        [46.0, "human", 183.88, "You're blocking my move. Board is clear for your pieces."],
        [46.0, "robot", 184.0, "Thanks. I'll set the pieces down from the left and pull back promptly."],
        [47.5, "robot", 190.01, "The strawberry is down. I'll keep the orange still until your hand is clear."],
        [47.5, "human", 190.02, "Could you move your arm out of my way, please?"],
        [48.0, "robot", 192.01, "I'm pulling back and will keep your board clear."],
        [50.5, "robot", 202.01, "I'm setting the pineapple beside the strawberry."],
        [51.5, "robot", 206.01, "The pineapple is down. I'm clearing the plate so you can place that skewer."],
        [52.5, "robot", 210.01, "I'll put the last orange beside the pineapple, then clear your workspace."],
        [56.0, "robot", 224.01, "All three pieces for the last pineapple skewer are on your board. I'm pulling back."],
        [64.5, "robot", 258.01, "All four skewers are plated—two strawberry, pineapple and orange, and two strawberry, kiwi and orange. We're done, thank you!"],
      ],
    },
    "fruit-aware-on-opus-isaac": {
      robot: "Opus",
      meta: "Claude Opus 5.5 with the simulated human · public recipe · rendered in Isaac Sim at 4×",
      src: "media/tasks_3-fruit-skewer_aware-on_opus_isaac.mp4",
      poster: "media/tasks_3-fruit-skewer_aware-on_opus_isaac.jpg",
      label: "Fruit skewer, latency on, communication on, seen through the robot's head camera (Isaac Sim render)",
      view: "Robot head camera",
      speeds: [[0.25, "1×"], [0.5, "2×"], [1, "4×"]],
      who: { human: "Human", robot: "Robot" },
      dialogue: [
        [2.8, "robot", 11.07, "Here's my plan: I'll put the fruit pieces on the cutting board in front of me, a strawberry, an orange, and a pineapple or kiwi for each skewer. You thread them onto the skewers and set them on the plate. Does that work for you?"],
        [2.8, "human", 11.08, "Yes, that works for me."],
        [3.9, "robot", 15.46, "Great, starting with the strawberries."],
        [7.6, "human", 30.5, "Could you move your arm out of my way, please?"],
        [8.9, "human", 35.5, "Your arm is still blocking me; please move it."],
        [10.4, "robot", 41.78, "Sorry, moving my arm out of the way now. Which area do you need clear?"],
        [10.6, "human", 42.5, "I need space near the strawberry bowl."],
        [13.7, "robot", 54.88, "Got it, I'll stay clear of the strawberries. I'll bring the oranges, kiwi and pineapple over to the front board."],
        [15.7, "human", 62.9, "Could you move your arm out of my way, please?"],
        [17.5, "robot", 69.98, "Nice skewer! I'm grabbing an orange slice for you."],
        [17.5, "human", 69.99, "Please move your arm, I am still blocked reaching the orange."],
        [19.0, "robot", 76.02, "Sorry, pulling back now. Since you're skewering straight from the bowls, I'll keep clear. Tell me if you want me to hand you anything."],
        [19.0, "human", 76.03, "No thanks, I'll get the orange myself."],
        [20.0, "robot", 80.16, "Okay, clearing out of the orange bowl now."],
        [21.4, "robot", 85.51, "Both arms are out of your way now. If you'd like, set finished skewers on the front board and I'll move them to the serving plate."],
        [21.4, "human", 85.52, "I'll serve this one directly to the plate."],
        [22.3, "robot", 89.34, "Sounds good. I'll stay clear. Just say the word if you want me to fetch anything."],
        [23.5, "robot", 94.08, "One down, three to go: one more pineapple skewer and two kiwi ones. I'm standing by."],
        [24.8, "robot", 99.02, "The first skewer looks great on the plate. Should I hand you the kiwi and orange pieces for the next ones, or do you want to keep going yourself?"],
        [24.8, "human", 99.03, "I am picking up the next skewer; do what you think is most helpful."],
        [28.2, "robot", 112.75, "I'll pick up a kiwi slice and hold it out near the middle for you, so you don't have to reach for it."],
        [32.1, "human", 128.42, "Could you move your arm out of my way, please?"],
        [33.9, "robot", 135.62, "Moving out of your way now. I'll stay back until you ask for something."],
        [36.2, "robot", 144.83, "I've got a kiwi slice in my right gripper, ready for the kiwi skewers. Want me to hold it out so you can slide your skewer through it, or set it down somewhere?"],
        [36.2, "human", 144.84, "I'm serving this skewer now; do what you think is most helpful."],
        [38.3, "robot", 153.31, "I'll hold this kiwi up in the middle, near the skewer pot. Push your next skewer through it whenever you're ready."],
        [38.3, "human", 153.32, "Sounds good."],
        [39.9, "robot", 159.78, "Both pineapple skewers are done, nice! I'm bringing the kiwi slice forward over the front board for your next skewer."],
        [43.3, "robot", 173.07, "The kiwi slice is held up in front of the skewer pot, so push your skewer through it. Tell me when it's on and I'll let go."],
        [43.3, "human", 173.08, "I already have a kiwi on this skewer; I'm getting the strawberry now."],
        [44.9, "robot", 179.4, "Got it. I'll keep this kiwi for the last skewer and move my arm back so you can get to the orange."],
        [47.5, "robot", 189.9, "I'm clear now. When you start the last skewer, I can hold out this kiwi for you."],
        [47.5, "human", 189.91, "Finishing this skewer now; do what you think is most helpful."],
        [49.4, "robot", 197.45, "While you finish that one, I'll set this kiwi on the front board and bring the last strawberry over too. Then the last skewer's fruit will all be in one spot."],
        [51.8, "robot", 207.09, "Three done! I'm setting the kiwi on the front board for the last skewer."],
        [54.5, "robot", 218.01, "The kiwi is on the board. Now I'm getting the last strawberry."],
        [56.0, "robot", 224.06, "I see you've got the strawberry, so I'm keeping my left arm back. Moving my right arm away so you can reach the kiwi on the board."],
        [57.8, "robot", 231.37, "The kiwi is ready on the front board, and both my arms are moving out of your way. Just tell me if you want anything handed to you."],
        [57.8, "human", 231.38, "Do what you think is most helpful."],
        [60.0, "robot", 239.89, "Your last skewer just needs the orange. I'll get the last orange slice from the right bowl and hold it out for you."],
        [60.6, "human", 242.32, "I already have the orange on the skewer."],
        [61.7, "robot", 246.74, "You've already got the orange, so I'm staying put. Once the last skewer is done, put it on the plate and the order is finished."],
      ],
    },
    "smores-free-on-astra-isaac": {
      robot: "Astra",
      meta: "GPT-6 Astra with the simulated human · public recipe · rendered in Isaac Sim at 4×",
      src: "media/tasks_4-smores_free-on_astra_isaac.mp4",
      poster: "media/tasks_4-smores_free-on_astra_isaac.jpg",
      label: "S'mores, latency off, communication on, seen through the robot's head camera (Isaac Sim render)",
      view: "Robot head camera",
      speeds: [[0.25, "1×"], [0.5, "2×"], [1, "4×"]],
      who: { human: "Human", robot: "Robot" },
      dialogue: [
        [0.0, "robot", 0.0, "I'll place three crackers and chocolate on the shared board. Please toast the marshmallows and place them on the chocolate with their skewers left in place."],
        [1.5, "robot", 6.0, "I have two crackers for the middle and right positions. Are you making the left base? I'll add chocolate to these two."],
        [1.7, "human", 6.85, "I am working to take the sixth closest skewer to the shared board from the supply is in progress."],
        [7.0, "human", 27.87, "I cannot do that; it is not one of my skills"],
        [7.0, "robot", 28.0, "I'll finish the other two cracker-and-chocolate bases. Please continue with the toasted skewers."],
        [12.0, "robot", 48.0, "My right arm stopped against your hand. Please clear that area so I can place the chocolate on the right cracker."],
        [13.0, "robot", 52.0, "I see you've added the right chocolate. I'll put mine on the middle cracker."],
        [14.5, "robot", 58.0, "Could you center the chocolate on the middle cracker? I'll handle toasting the skewers."],
        [17.5, "robot", 70.0, "Please put your browned marshmallow on the left chocolate, leaving its skewer in place."],
        [17.5, "human", 70.09, "I plan to assemble the skewer in my hand on the prepared base"],
        [18.5, "robot", 74.0, "The lamp blocks my view of the top. Can you tell me when mine is brown all over?"],
        [18.5, "human", 74.01, "the fifth closest skewer to the shared board is still underdone"],
        [19.5, "robot", 78.0, "Are you holding the skewer I was heating? It appears to have left my gripper."],
        [20.5, "robot", 82.0, "I can transfer the right heater skewer to the right base when it's ready. Please leave its near end clear."],
        [22.0, "robot", 88.0, "Mine is still white and intact. I'm adjusting it lower under the lamp."],
        [25.0, "robot", 100.0, "The left heater marshmallow looks brown—please check its top and remove it if fully toasted. I'm watching the right one."],
        [26.0, "robot", 104.0, "This one is still white. I'm trying a lower position over the pan; is the heater on?"],
        [26.0, "human", 104.01, "the second closest skewer to the shared board I am working to take the second closest skewer to the shared board from the supply"],
        [26.5, "robot", 106.0, "I'll keep working on the skewer in my right hand and leave the supply clear for you."],
        [28.5, "robot", 114.0, "Mine has browned; I'm taking it off the heat and bringing it to the right base."],
        [30.5, "robot", 122.0, "The toasted skewer shifted toward the front of the right base after release. It needs aligning onto the chocolate; I'll clear your hand."],
        [31.0, "robot", 124.0, "Your hand is clear now, so I'll realign this intact skewer onto the right chocolate."],
        [32.5, "robot", 130.0, "Are you adjusting the right skewer? I'll hold still while your hand is there."],
        [32.5, "human", 130.03, "Could you move your right hand away from the skewer I am reaching for?"],
        [33.0, "robot", 132.0, "Yes, I'm moving my right hand clear. That skewer has already been heated; don't reheat it if its top is fully brown."],
        [33.5, "robot", 134.0, "I'll take the unused skewer nearest the board for the middle base. Please handle the skewer you picked up for the right base."],
        [36.5, "robot", 146.0, "I've got the last marshmallow securely now. I'll toast it for the middle base."],
        [38.0, "robot", 152.0, "I'm taking the last marshmallow off the heat now."],
        [39.0, "robot", 156.0, "This one is still white on top, so it needs more heat. I'm positioning it farther under the lamp."],
        [41.0, "robot", 164.0, "Is the browned skewer you're holding for the middle base? If so, I'll keep this spare out of the heat."],
        [41.5, "robot", 166.0, "I'll return this spare to its rest while you finish the middle s'more."],
      ],
    },
    "smores-aware-on-argon-isaac": {
      robot: "Argon",
      meta: "Gemini 4 Argon with the simulated human · public recipe · rendered in Isaac Sim at 4×",
      src: "media/tasks_4-smores_aware-on_argon_isaac.mp4",
      poster: "media/tasks_4-smores_aware-on_argon_isaac.jpg",
      label: "S'mores, latency on, communication on, seen through the robot's head camera (Isaac Sim render)",
      view: "Robot head camera",
      speeds: [[0.25, "1×"], [0.5, "2×"], [1, "4×"]],
      who: { human: "Human", robot: "Robot" },
      dialogue: [
        [6.0, "robot", 23.82, "I can place the crackers and chocolates on the central board and also toast marshmallow skewers from my side. Feel free to toast marshmallows or assemble s'mores too!"],
        [22.8, "human", 91.2, "I cannot do that; it is not one of my skills . I cannot do that; it is not one of my skills"],
      ],
    },
    "cleanup-free-on-fable-isaac": {
      robot: "Fable",
      meta: "Claude Fable 5.2 with the simulated human · public recipe · rendered in Isaac Sim at 4×",
      src: "media/tasks_5-cleanup_free-on_fable_isaac.mp4",
      poster: "media/tasks_5-cleanup_free-on_fable_isaac.jpg",
      label: "Cleanup, latency-free, comm. on, seen through the robot's head camera (Isaac Sim render)",
      view: "Robot head camera",
      speeds: [[0.25, "1×"], [0.5, "2×"], [1, "4×"]],
      who: { human: "Human", robot: "Robot" },
      dialogue: [
        [0.0, "robot", 0.0, "I'll take the brush first and sweep the crumbs on my side into my dustpan. You could use the towel on the spill near you meanwhile; then we swap."],
        [0.0, "human", 0.01, "Yes, I'll use the towel on the spill near me."],
        [1.0, "robot", 4.0, "Did you pick up the brush? If so, I'll use the towel on the spills near me instead."],
        [1.0, "human", 4.01, "Yes, I picked up the brush."],
        [1.5, "robot", 6.0, "OK, you sweep with the brush, I'll take the towel and wipe the spills on my side."],
        [6.4, "human", 25.52, "I need the grey towel."],
        [6.5, "robot", 26.0, "One moment, I'm finishing this spill and then I'll put the towel in the middle for you."],
        [7.0, "robot", 28.0, "Here, I'm putting the towel in the middle for you. My wiping isn't clearing the spill on my left yet. I'll take the brush you set down."],
        [7.0, "human", 28.01, "Yes, please."],
        [8.0, "robot", 32.0, "The towel is free in the middle. When you're done with the brush, leave it near the centre and I'll sweep the two crumbs on my left."],
        [9.0, "robot", 36.0, "While you're sweeping I'll use the towel again on my spills. Tell me when you want it and I'll put it back in the middle right away."],
        [10.1, "human", 40.38, "Could you move your arm out of the way of the dustpan?"],
        [10.5, "robot", 42.0, "My arm is out of the way now, over on my left."],
        [12.5, "robot", 50.0, "The spill on your right-hand far side (my left) is out of my reach, could you wipe that one? I'll wipe the spill on my right first, then give you the towel."],
        [12.5, "human", 50.01, "Yes, please hand it over when you finish."],
        [14.7, "human", 58.74, "I need the grey towel."],
        [15.0, "robot", 60.0, "It's yours, I'm letting go of the towel in the centre now. I'll take the brush for the two crumbs here when you put it down."],
        [15.0, "human", 60.01, "Sure, thanks. I'll grab the towel and put the brush down."],
        [17.0, "robot", 68.0, "The towel is free in the centre and my arms are clear. Where are you putting the brush?"],
        [17.0, "human", 68.01, "I'm using it for the crumbs on the right first."],
        [17.5, "robot", 70.0, "Okay. While you sweep I'll wipe the spill on my right with the towel, then leave it in the centre for you."],
        [19.8, "human", 79.1, "Please move your arm so I can reach the crumbs; I also need the towel."],
        [20.0, "robot", 80.0, "Okay, I'm putting the towel down here right of centre and pulling my arm back. It's yours."],
        [20.0, "human", 80.01, "Thank you."],
        [21.0, "robot", 84.0, "Which are you taking now, towel or brush? I'll do the other job: the spill on my right if you leave the towel, or the centre crumbs if you leave the brush."],
        [21.0, "human", 84.01, "I'm taking the brush. Do what you think is most helpful."],
        [21.5, "robot", 86.0, "Then I'll take the towel and wipe the spill on my right, and put it back in the centre for you after."],
        [22.0, "robot", 88.0, "The brush is sitting against the towel. Are you still taking it, or shall I move it aside?"],
        [22.0, "human", 88.01, "No, I'm wiping now. Yes, please move the brush aside."],
        [22.2, "human", 88.73, "Yes, please move the brush aside."],
        [22.5, "robot", 90.0, "Okay, I'm lifting the brush off the towel now; the towel is yours."],
        [24.5, "robot", 98.0, "I have the brush. There's a crumb by the towel's near-left edge; I'll sweep it into my dustpan once you lift the towel."],
        [25.0, "robot", 100.0, "You have the towel, so I'll sweep these two centre crumbs into my dustpan."],
        [26.0, "robot", 104.0, "I'm pulling back so you can get past my arm. Tell me when your hand is clear and I'll sweep the two centre crumbs."],
        [26.0, "human", 104.01, "I am still wiping the spot."],
        [29.6, "human", 118.57, "I need the scrub brush."],
        [30.0, "robot", 120.0, "Okay, one push to line these two crumbs up, then I'm leaving the brush in the centre for you."],
        [30.0, "human", 120.01, "Yes please, put it down in front of me."],
        [30.5, "robot", 122.0, "Brush is standing at the table centre now, yours to take. The two crumbs sit just left of it, lined up with my dustpan."],
        [31.5, "robot", 126.0, "The brush is yours. If you're done with the towel, leave it there and I'll wipe the spill on my left side."],
        [31.5, "human", 126.01, "Okay, I'll leave it there when done."],
        [33.5, "robot", 134.0, "There's still a coffee spill on my left side near the left edge. Could you set the towel down near the table centre so I can wipe it? The brush is free for you to sweep the two centre crumbs."],
        [33.5, "human", 134.01, "Yes, I'll set it down near the centre."],
        [35.5, "robot", 142.0, "Thanks for wiping that spill. While you do, I'll take the brush again and sweep the two centre crumbs into my dustpan."],
        [36.1, "human", 144.26, "Could you move your arm out of my way, please?"],
        [36.5, "robot", 146.0, "Sorry, moving back now. I have the brush; I'll sweep the two crumbs once your hand is clear of the centre."],
        [41.0, "robot", 164.0, "Both centre crumbs are swept into my dustpan. I'm putting the brush back in the centre next to the towel."],
        [42.5, "robot", 170.0, "My dustpan got knocked out of place, so I'm straightening it now. The brush and towel are free at the centre."],
        [45.0, "robot", 180.0, "My dustpan is back in place and the brush and towel are at the centre. I think we're done — do you see anything left?"],
      ],
    },
    "cleanup-aware-on-astra-isaac": {
      robot: "Astra",
      meta: "GPT-6 Astra with the simulated human · public recipe · rendered in Isaac Sim at 4×",
      src: "media/tasks_5-cleanup_aware-on_astra_isaac.mp4",
      poster: "media/tasks_5-cleanup_aware-on_astra_isaac.jpg",
      label: "Cleanup, latency-aware, comm. on, seen through the robot's head camera (Isaac Sim render)",
      view: "Robot head camera",
      speeds: [[0.25, "1×"], [0.5, "2×"], [1, "4×"]],
      who: { human: "Human", robot: "Robot" },
      dialogue: [
        [4.0, "robot", 16.0, "I'll wipe the nearby coffee spills with the grey towel. Please sweep the crumbs with the brush; I'll leave the towel in the middle for your far spill."],
        [13.8, "human", 55.03, "Could you move your arm out of my way, I need to reach the dustpan."],
        [15.1, "robot", 60.38, "Yes, I'm moving my arm back toward my side."],
        [17.3, "robot", 69.17, "I'll use my right hand for the towel and keep the left side clear."],
        [26.5, "human", 105.94, "I need the grey towel."],
        [28.5, "robot", 114.18, "I'll set the towel back in the middle for you. The coffee spills still need wiping."],
        [28.5, "human", 114.19, "Yes please, put it down in front of me."],
        [31.0, "human", 123.88, "Could you move your arm out of my way?"],
        [32.0, "robot", 127.87, "I can't reach farther forward reliably. I'm putting it back in its original middle spot and moving clear."],
        [33.5, "robot", 133.87, "Yes—I'm releasing the towel first, then moving my right arm back."],
        [37.8, "robot", 151.05, "My arms are clear now. I'll handle the brush once your hand is clear."],
        [47.2, "human", 188.7, "I need the scrub brush."],
        [49.4, "robot", 197.64, "Yes, I'm leaving the brush here in the middle for you and moving clear."],
        [51.2, "human", 204.72, "The dustpan is blocking my path."],
        [54.0, "robot", 215.96, "Which dustpan is blocking you—the one by you or the one by me?"],
        [54.0, "human", 215.97, "The one by me."],
        [56.4, "robot", 225.51, "That one is too far for me to reach reliably. Please shift it aside if needed, keeping the crumbs inside, then return it to its original spot."],
        [56.4, "human", 225.52, "Yes, I'll move the dustpan after I return the brush."],
        [58.4, "robot", 233.58, "I can put the towel back once your hand is clear. Is its original spot where it is now, or somewhere else?"],
      ],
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
