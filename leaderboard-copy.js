/*
 * Copy for the leaderboard page (leaderboard.html, leaderboard.js). Numbers come from leaderboard-board.js; task
 * names and one-line descriptions from content.js. Metric wording follows the paper (Sec. 3.4).
 * Every number quoted here is checked by projectpage/build/check_page_numbers_final.py (final run set, arXiv v2 paper).
 */
window.BOARD_COPY = {
  title: "COOK·E Leaderboard",
  sub: "Generalist embodied policies as partners of a simulated human, on five long-horizon kitchen tasks.",
  stats: { tasks: "Tasks", models: "Models evaluated", modes: "Evaluation modes", runs: "Scored runs" },
  updated: "Updated",
  buttons: [
    { label: "Submit your model", href: "#submit", primary: true },
    { label: "Project page", href: "index.html" },
  ],

  tracks: [["all", "All"], ["agents", "Generalist agents"], ["vla", "VLA policies"]],
  modeLabel: "Mode",
  modeNames: {
    "avg": "Average of the four modes",
    "free-off": "Latency-free · comm. off",
    "free-on": "Latency-free · comm. on",
    "aware-off": "Latency-aware · comm. off",
    "aware-on": "Latency-aware · comm. on",
  },
  defaultMode: "avg", // 12-02 (user): the average of the four modes by default (was aware-off)
  taskLabel: "Task columns",
  metrics: [["S", "S"], ["B", "B"], ["W", "W"], ["C", "C"]],
  rankLabel: "Rank by",
  // 12-02 (user): one table, ranked by P by default; a click on a metric head re-ranks it (the heading follows).
  // 12-02 (user): the combined score is named "Collaboration score" with no letter (the key stays "P" in code).
  ranks: [["P", "Ranked by collaboration score"], ["S", "Ranked by S · team efficiency"], ["C", "Ranked by C · robot contribution"], ["B", "Ranked by B · human burden"], ["W", "Ranked by W · human delayed time"]],
  showLabel: "Show",
  hat: { // 12-02 (user): a chef after an illustration the user shared, in the COOK·E style (replaces the chef's hat)
    title: "The kitchen brigade",
    sub: (n, mode) => `${n} models on the chef's apron in rank order by team efficiency S (${mode}), best first. Click a model to watch its episodes.`,
    alt: "A chef in a tall toque with a small robot mouse on top; the models sit on the apron in rank order by team efficiency S.",
  },
  showTasks: "+ Per task", hideTasks: "− Per task", // 12-02 (user): per-task columns behind a toggle
  cols: { n: "#", model: "Model", type: "Type", org: "Organization", open: "Open", pooled: "Five tasks", tasks: "Per task", team: "Team", human: "Human", robot: "Robot" },
  heads: { P: ["Collaboration score", "↑", ""], S: ["S", "↑", "Team efficiency"], B: ["B", "↓", "Human burden"], W: ["W", "↓", "Human delayed time"], C: ["C", "↑", "Robot contribution"] },
  sortHint: "Sort by this column",
  showBW: "+ B, W", hideBW: "− B, W", // 12-01 (user): human burden B and delayed time W behind a toggle
  refs: { title: "References", h: "Human alone (H)", hh: "Two humans (H-H)", tag: "Reference", note: "The two-human reference is shown in place, without a rank.", byDef: "by definition" },
  noContributionHint: "Collaboration score 0: the robot finished no task unit (C = 0%)",
  pending: "Rollouts still running",
  notRun: "Not evaluated in this mode",
  pendingTask: "pending",
  notes: [
    "Medians over every scored run of the final release (400 agent and 500 VLA runs, the runs in the paper). “Five tasks” pools all five tasks. A shaded cell means the robot helped (S > 0% and B < 100%), as in the paper's Fig. 5.",
    "The table ranks by the collaboration score; click a metric's head to rank by that metric instead (ties are ordered by S). The two-human reference sits where its value puts it and takes no rank. “+ Per task” adds a column per task with the metric the table is ranked by. Within a task and mode, the gap between agents is smaller than one agent's spread over its own five rollouts, so the order is not a ranking.",
    "“Average of the four modes” is the mean of each cell over the four modes (over the two comm.-off modes for a VLA alone). A VLA policy alone has no message channel, so it runs with communication off only. “Open”: the policy's weights are public.",
  ],

  sections: [
    {
      id: "scope", title: "Benchmark scope",
      body: "Each episode puts one robot and one simulated human in a shared kitchen with a common goal. Five long-horizon tasks span sequential and parallel collaboration, fine-grained manipulation, time-dependent constraints and shared-resource constraints.",
      tasks: true,
    },
    {
      id: "modes", title: "Four evaluation modes",
      items: [
        ["Latency-free", "The world pauses while the robot thinks, then runs for 2 s: a decision every 2 s."],
        ["Latency-aware", "The human keeps working while the robot thinks, as in real time."],
        ["Communication on", "The partners exchange text messages: intentions, requests and announced subtasks."],
        ["Communication off", "No message channel; the robot infers the human's intent from what it sees."],
      ],
    },
    {
      id: "metrics", title: "How we evaluate",
      items: [
        ["Collaboration score ↑", "The robot contribution C times a team-efficiency factor 2<sup>S</sup>, with S and C as fractions: Collaboration score = 100 · 2<sup>S</sup> · C. A score of 100 matches H-H, a robot as helpful as a human partner, and the score is 0 when the robot finishes no task unit. It doubles with every gain in S worth one more human. In the average of the four modes, it is computed from the averaged S and C. A score above 100 means the robot helped more than a human partner."],
        ["S · Team efficiency ↑", "Task efficiency in the paper. The area under the task-progress curve, placed between the two references and shown in percent: S = 0% matches H, S = 100% matches H-H, and S below 0% indicates less progress over time than the human-alone baseline."],
        ["B · Human burden ↓", "The human's active time plus any unfinished work, divided by the active time of H (for H-H, the first human only), in percent: B = 100% for H, below 100% when the robot takes work off the human, and about 50% for H-H on average across the tasks."],
        ["C · Robot contribution ↑", "The robot's share of the finished task units (layers, pieces, sweeps) under the per-task credit rules: 0% means the human did everything."],
        ["W · Human delayed time ↓", "Time the human spends blocked by the robot's arm, waiting for an item only the robot can provide, and fixing the robot's errors, as a share of H's completion time."],
        ["Runs", "Five rollouts per task and mode for every policy. A run ends at twice the human-alone time and keeps its partial progress."],
      ],
    },
    {
      id: "submit", title: "How to submit",
      body: "The simulator, the simulated human and the evaluation scripts will be released with the paper, together with the instructions to evaluate a new policy and add it here.",
      tag: "At release",
    },
  ],
};
