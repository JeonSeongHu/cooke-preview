/*
 * COOK·E project page: copy for the sections that report the paper's results (Key results, 04 Results,
 * 05 Why robots fail, 06 Real world) and the temporary demo-candidates section. Loaded after content.js and
 * merged into window.CONTENT. 12-01: every rendered number follows the FINAL run set and the arXiv v2 paper
 * (overleaf/cooke_arxiv_version/paper) and is checked by projectpage/build/check_page_numbers_final.py.
 * keyResults and realWorld are not on the page; leaderboard-data.js (11-20 set) is not used by any rendered section.
 */
Object.assign(window.CONTENT, {
  /* The demo video under the hero: the 2:23 walkthrough with sound and music (benchmark, metrics, findings, real world). */
  demo: {
    kicker: "Demo",
    play: "Watch the 2-minute video",
    /* 11-30 (user): the final cut with a new opening: a real latency-free Canapé rollout (person and robot both working)
     * that blends into the same task in simulation, under the only caption "Are current robots ready to collaborate with
     * real humans?"; the sim shot plays on inside the cut's first montage panel, so the montage starts as before; the motivation slides are held longer (build/demo_open/README.md).
     * See projectpage/build/demo_open/README.md and build_opening.sh. */
    src: "media/v11240300-zg.mp4", // 12-01 (7th): the earlier natural transition (sim shot in the montage panel); question fades out by ~0:05; the burned-in copy painted out (uncaption_soft.py); 2-bar phrase repeat; ring fill 2x (2:23).
    poster: "media/v11240300-d.jpg", // the final cut's title card
    label: "COOK·E demo video: the five kitchen tasks, the simulated human partner, the six metrics, the main findings and the real-world failures",
  },

  /* Key results: a race. Four teams make the same dish; each line fills at the team's average pace and the finishing
   * order is the result. Lengths come from leaderboard-data.js (communication on, five tasks, four agents). */
  keyResults: {
    kicker: "Key results",
    claim: "A robot partner makes the person <em>slower, not faster,</em> and counting its thinking time makes it slower still.",
    lanes: ["Two people", "One person", "Person + robot", "Person + robot, thinking in real time"],
    ranks: ["1st", "2nd", "3rd", "4th"],
    replay: "Replay",
    note: "Average time to finish over five tasks and four agents, communication on.",
    /* Completion time in seconds of one person alone (H) and two people (HH), per task: the reference runs. */
    ref: { sandwich: [79.6, 56.82], canape: [106.34, 58.5], fruit: [214.3, 132.5], smores: [111.13, 88.12], cleanup: [251.05, 155.16] },
  },

  /* 04 Results: the arXiv v2 paper's Tab. main_sim_avg (final run set, 12-01), copied as printed.
   * Values are strings so they keep the paper's decimals; null is "–". † marks runs without communication. */
  results: {
    kicker: "Main Results",
    claim: "No agent or policy <em>beats the human working alone.</em>",
    body: "Simulation results for every policy: the average of the four modes, or one mode at a time with the switch above the table.",
    /* One line per column, worded like the results hub (the full definitions are in the paper). */
    /* Card titles for the metric key (proposal F, 11-30); the glyphs are illustrations, not data. */
    keyNames: { D: "Episodes done", S: "Task efficiency", B: "Human burden", W: "Human delayed time", C: "Robot contribution", R: "Robot response" },
    keyNote: "Glyphs are illustrations of what each metric measures; the numbers are in the table below.",
    keys: [
      ["D", "↑", "runs that finish within the time limit (%)"],
      ["S", "↑", "task efficiency: 0 = one person alone, 1 = two people"],
      ["B", "↓", "human burden: 1 = the human does as much as alone"],
      ["W", "↓", "time the human loses to the robot (% of one person's time)"],
      ["C", "↑", "the robot's share of the finished subtasks (%)"],
      ["R", "↓", "the robot's thinking time per decision (s)"],
    ],
    table: {
      policy: "Policy",
      /* Mode switch (11-30, user). Final run set (12-01): "avg" = the arXiv v2 paper's Tab. main_sim_avg, the four modes =
       * its Tab. main_sim (overleaf/cooke_arxiv_version/paper @ 47996ab), copied as printed. VLA-alone rows exist only
       * without communication. */
      modes: [["avg", "Average of the four modes"], ["free-on", "Latency-free · comm. on"], ["free-off", "Latency-free · comm. off"], ["aware-on", "Latency-aware · comm. on"], ["aware-off", "Latency-aware · comm. off"]],
      byMode: {"free-on": {"GPT-6 Astra": ["72", "−0.65", "1.13", "17.8", "16.7", "5.1"], "Gemini 4 Argon": ["80", "−0.74", "1.20", "19.2", "0.0", "16.5"], "Claude Opus 5.5": ["76", "−1.09", "1.16", "37.5", "10.0", "5.6"], "Claude Fable 5.2": ["80", "−0.87", "1.17", "25.2", "11.1", "8.6"], "π<sub>0.5</sub> + Planner": ["92", "−0.22", "1.10", "0.0", "0.0", "13.3"], "π<sub>0.5</sub> + GPT-6 Astra": ["92", "−0.33", "1.10", "0.0", "0.0", "3.9"], "MolmoAct 2 + Planner": ["72", "−1.16", "1.16", "13.0", "0.0", "13.9"], "MolmoAct 2 + GPT-6 Astra": ["80", "−0.57", "1.11", "7.1", "0.0", "4.2"]}, "free-off": {"GPT-6 Astra": ["56", "−1.54", "1.20", "49.0", "14.3", "5.4"], "Gemini 4 Argon": ["64", "−1.45", "1.29", "69.2", "20.0", "25.6"], "Claude Opus 5.5": ["56", "−2.08", "1.22", "54.5", "5.6", "5.5"], "Claude Fable 5.2": ["60", "−1.31", "1.18", "54.6", "22.2", "8.9"], "π<sub>0.5</sub>†": ["100", "−0.30", "1.09", "0.0", "0.0", "0.04"], "π<sub>0.5</sub> + Planner": ["100", "−0.15", "1.07", "0.0", "0.0", "12.9"], "π<sub>0.5</sub> + GPT-6 Astra": ["100", "−0.15", "1.05", "0.0", "0.0", "3.5"], "MolmoAct 2†": ["52", "−1.67", "1.40", "29.5", "0.0", "0.16"], "MolmoAct 2 + Planner": ["76", "−1.00", "1.11", "6.8", "0.0", "13.6"], "MolmoAct 2 + GPT-6 Astra": ["88", "−0.64", "1.16", "11.5", "0.0", "3.9"]}, "aware-on": {"GPT-6 Astra": ["60", "−1.44", "1.19", "41.3", "0.0", "5.0"], "Gemini 4 Argon": ["64", "−1.58", "1.16", "29.3", "0.0", "18.4"], "Claude Opus 5.5": ["76", "−1.01", "1.13", "20.8", "0.0", "5.5"], "Claude Fable 5.2": ["68", "−1.22", "1.18", "24.3", "0.0", "9.6"], "π<sub>0.5</sub> + Planner": ["100", "−0.29", "1.05", "0.0", "0.0", "12.8"], "π<sub>0.5</sub> + GPT-6 Astra": ["84", "−0.34", "1.07", "0.0", "0.0", "3.9"], "MolmoAct 2 + Planner": ["88", "−0.34", "1.09", "1.6", "0.0", "13.3"], "MolmoAct 2 + GPT-6 Astra": ["76", "−1.09", "1.09", "2.6", "0.0", "4.2"]}, "aware-off": {"GPT-6 Astra": ["56", "−2.16", "1.17", "54.6", "0.0", "4.5"], "Gemini 4 Argon": ["56", "−1.50", "1.12", "16.0", "0.0", "20.6"], "Claude Opus 5.5": ["40", "−1.65", "1.19", "63.0", "0.0", "5.0"], "Claude Fable 5.2": ["60", "−1.54", "1.11", "20.8", "0.0", "10.0"], "π<sub>0.5</sub>†": ["96", "−0.23", "1.08", "0.0", "0.0", "0.04"], "π<sub>0.5</sub> + Planner": ["96", "−0.30", "1.08", "0.0", "0.0", "12.1"], "π<sub>0.5</sub> + GPT-6 Astra": ["100", "−0.12", "1.05", "0.0", "0.0", "3.3"], "MolmoAct 2†": ["72", "−1.21", "1.14", "11.9", "0.0", "0.16"], "MolmoAct 2 + Planner": ["92", "−0.27", "1.06", "1.5", "0.0", "12.3"], "MolmoAct 2 + GPT-6 Astra": ["76", "−0.89", "1.08", "21.6", "0.0", "3.7"]}},
      /* Column groups as in Table 8: [group, [[symbol, arrow], ...]]. */
      cols: [["Team", [["D", "↑"], ["S", "↑"]]], ["Human", [["B", "↓"], ["W", "↓"]]], ["Robot", [["C", "↑"], ["R", "↓"]]]],
      groups: [
        { name: "Reference", ref: true, rows: [
          ["H (human alone)", ["100", "0.00", "1.00", "0.0", null, null]],
          ["H-H (two humans)", ["100", "1.00", "0.51", "0.0", null, null]],
        ] },
        { name: "Frontier agents", rows: [
          ["GPT-6 Astra", ["61", "−1.45", "1.17", "40.7", "7.8", "5.0"]],
          ["Gemini 4 Argon", ["66", "−1.32", "1.19", "33.4", "5.0", "20.3"]],
          ["Claude Opus 5.5", ["62", "−1.46", "1.17", "44.0", "3.9", "5.4"]],
          ["Claude Fable 5.2", ["67", "−1.24", "1.16", "31.2", "8.3", "9.3"]],
        ] },
        { name: "VLA baselines", rows: [
          ["π<sub>0.5</sub>†", ["98", "−0.27", "1.08", "0.0", "0.0", "0.04"]],
          ["π<sub>0.5</sub> + Planner", ["97", "−0.24", "1.07", "0.0", "0.0", "12.8"]],
          ["π<sub>0.5</sub> + GPT-6 Astra", ["94", "−0.24", "1.07", "0.0", "0.0", "3.7"]],
          ["MolmoAct 2†", ["62", "−1.44", "1.27", "20.7", "0.0", "0.16"]],
          ["MolmoAct 2 + Planner", ["82", "−0.69", "1.10", "5.7", "0.0", "13.3"]],
          ["MolmoAct 2 + GPT-6 Astra", ["80", "−0.80", "1.11", "10.7", "0.0", "4.0"]],
        ] },
      ],
      na: "–",
      note: "† Runs without communication. A VLA policy runs alone or takes instructions from the simulated human's planner or from GPT-6 Astra; for an instructed VLA, R is the time of the instructing model.",
    },
    takeaways: [
      "Every S is below zero: on average, no team finishes sooner than one person alone.",
      "Every B is above 1.00, so no robot takes work off the human on average.",
    ],
  },

  failures: {
    kicker: "Robot Failures",
    /* Short headline like the other sections (11-30, user); the paper's sentence: no single capability bottleneck, but
     * imprecise manipulation, insufficient planning and high latency compounding. */
    claim: "Manipulation, planning and latency failures <em>compound.</em>",
    body: "Each failure on its own is minor, but when both partners work in the same space, every one of them costs the human time.",
    /* One line on the real world under the cards (from realWorld: points and stats). */
    real: { badge: "Real world", text: "The same failures show up with a real participant, and real and simulated scores are correlated across the 32 combinations of the four tasks with the same layout. This is preliminary: we ran only a small number of trials." },
    /* One footnote line under the viewer (11-30). */
    pick: "Choose a failure",
    /* 12-01 (user): 04 as a clip grid like 05 (main.js failGrid). */
    realOnly: "real world, no simulated pair", vlaLabel: "VLA baselines", none: "No clip for this choice yet.",
    /* foot line removed (11-30, user) */
    w: {
      title: "Where the human loses time",
      body: "Human delayed time W, averaged over agents and tasks, as a share of the human-alone completion time.",
      names: ["Blocked by the arm", "Waiting for the robot", "Fixing the robot's errors"],
      tones: ["tomato", "human", "robot"],
      rows: [
        /* Final run set (12-01): the paper's Fig. waiting (waiting_v49, mean over agents and tasks). */
        ["Latency-free", "comm. off", [34.9, 15.9, 11.4]],
        ["Latency-free", "comm. on", [15.3, 7.0, 10.0]],
        ["Latency-aware", "comm. off", [36.1, 13.1, 2.7]],
        ["Latency-aware", "comm. on", [24.1, 6.3, 2.3]],
      ],
      note: "Being blocked is the largest part in every mode (8–40% across agents and modes), ahead of waiting (3–22%) and fixing (1–14%). Within every task, episodes where the human loses more time score lower S.",
    },
    items: [
      { key: "manip", tab: "Imprecise manipulation", short: "Manipulation", sub: "episodes where the robot threads fruit", line: "Agents rarely do fine work; the human fixes what lands wrong.", name: "Imprecise manipulation", stat: "0 / 80", statLabel: "Fruit Skewer episodes in which the robot threads a piece", body: "Agents rarely do the fine work themselves. Of the 458 fruit pieces they pick up, 293 go on the human's side and 98 on their own board. The threading is left to the human." },
      { key: "planning", tab: "Insufficient planning", short: "Planning", sub: "episodes where the robot saves the human work", line: "Agents claim work, finish it late, and park the arm in the way.", name: "Insufficient planning", stat: "53 / 400", statLabel: "episodes in which the robot takes work off the human (B < 1)", body: "Agents claim subtasks and finish them late, promise work they're too slow to deliver, and park the arm where the human needs to reach next, even though they could move it at any time." },
      {
        key: "latency", short: "Latency",
        /* (12-01, user: the cards show the failure names, not the numbers.) Range: R (s per decision) of the four agents
         * over the four modes, final arXiv v2 Tab. main_sim (4.5 s GPT-6 Astra latency-aware comm. off ... 25.6 s Gemini 4
         * Argon latency-free comm. off); 8.2 s = the paper's median call latency, 2.2-11.5 decisions a minute (Sec. 5). */
        tab: "High inference latency", sub: "per robot decision, by agent and mode",
        line: "Median thinking time runs from 4.5 s (GPT-6 Astra) to 25.6 s (Gemini 4 Argon); meanwhile the arm stays in the human's way.",
        name: "High inference latency", stat: "8.2 s", statLabel: "median time per decision, 2.2–11.5 decisions a minute",
        body: "The human keeps working while the robot thinks, so by the time the robot acts, the scene has changed. If its arm is in the human's way, it stays there until the next decision.",
      },
      /* VLA failures. Final run set (12-01): 500 scored VLA runs, no positive robot contribution (arXiv v2 Sec. 5,
       * strict S'mores credit rule). */
      {
        key: "vla", tab: "VLA Baselines", short: "VLA", sub: "VLA runs with any work done", line: "Zero-shot VLAs grasp nothing, with or without an agent.", name: "VLA failures", stat: "0 / 500",
        statLabel: "VLA runs in which the robot completes any unit of work",
        body: "Zero-shot VLAs (MolmoAct 2, π0.5) close the gripper on nothing and keep the arm over the workspace. An agent that picks their next step does not fix the grasp, so the human does the whole task.",
      },
    ],
  },

  /* 06 Real world, after the paper's Sec. 4.6, Fig. 6 and Fig. 7. */
  realWorld: {
    kicker: "Real world",
    claim: "Do the findings persist <em>with a real participant?</em>",
    body: "We replace the simulated human with a real participant while keeping the robot, interface, prompt and metrics identical. Trials run in the latency-aware mode, as pausing a real participant during robot inference is impractical.",
    badge: "Preliminary",
    stats: [
      { value: "40 / 40", label: "trials with negative S: no agent outperforms the participant alone" },
      { value: "35 / 40", label: "trials in which the participant's burden exceeds the solo level (B > 1)" },
    ],
    /* Fig. 7: the S'mores setup, drawn from above. */
    setup: {
      title: "Setup",
      caption: "Real-world setup, after the paper's Fig. 7 (S'mores). Schematic.",
      labels: { robot: "Bimanual YAM robot", human: "Participant", space: "Shared workspace", head: "Head camera", wrist: "Wrist cameras" },
    },
    compare: {
      same: ["Same", ["Robot and interface", "Prompt", "Metrics S, B and W", "Five tasks"]],
      diff: ["Different", ["A real participant instead of the simulated human", "Latency-aware mode only", "The robot holds its pose while the model computes; in simulation it completes its current motion", "Participants are instructed not to approach the robot too closely"]],
    },
    /* Relative task difficulty (Sec. 4.6): least affected first. Simulation: median S per task (Sec. 4.2). */
    order: {
      title: "Task difficulty, simulation and real world",
      cols: ["Simulation", "Real world"],
      sim: ["Canapé", "S'mores", "Cleanup", "Fruit Skewer", "Sandwich"],
      real: ["Canapé", "S'mores", "Cleanup", "Sandwich", "Fruit Skewer"],
      top: "least affected",
      bottom: "hardest",
      note: "The order is largely preserved. Only the two hardest tasks swap: Fruit Skewer, which demands the most precise manipulation, becomes the hardest in the real world.",
    },
    points: [
      "<b>Same failures.</b> Slow decisions leave the arm in reach, misplaced items need correcting, and agents retry instead of asking for help.",
      "<b>Consistent with simulation.</b> Real and simulated scores are correlated across the 32 combinations of the four tasks with the same layout, mostly through task difficulty.",
      "<b>Two differences.</b> GPT-6 Astra lowers the participant's burden in Canapé but not the simulated human's, and the real robot holds its pose while the model computes.",
    ],
    note: "Given the small number of participants and trials, the paper regards this evaluation as preliminary.",
  },

  /* 05 Sim to real (11-30, user): failure cases seen through the robot's head camera, each in a simulated episode
   * and a real one. A viewer: one tab per failure type (the paper's three, Fig. sim_real_pairs), one large sim | real
   * pair, a strip to pick the case. To add a case, add an item with its type key; tabs and counts follow.
   * Sim (12-01): Isaac Sim head camera (64 spp, 4x) of runs of the FINAL run set (step0/release/single_version/
   * final_manifest.tsv = code release = arXiv paper), windows rendered by step0/isaac_video/pp_final_fail; every
   * sim clip is <old name>-final.mp4; run, window and evidence per case in projectpage/build/simreal_sources.json.
   * Real: the real robot's head camera
   * (cam_high) of the Rollout Studio trials, cut at the moment the participant reacts. Files in media/simreal/. */
  simReal: {
    kicker: "Sim to real",
    claim: "The same failures, in simulation and in the real world",
    body: "Each case shows one failure through the robot's head camera, in a simulated episode and in a real one with a human participant. Pick a failure above, then a case.",
    simLabel: "Simulation",
    realLabel: "Real world",
    types: [
      { key: "manip", name: "Imprecise manipulation", short: "Items land in the wrong place, and the human fixes them" },
      { key: "planning", name: "Insufficient planning", short: "The robot keeps retrying instead of handing the step over" },
      { key: "latency", name: "High inference latency", short: "The arm stays in the human's reach while the robot thinks" },
      { key: "vla", name: "VLA failures", short: "Simulation only: the VLA alone (left) and with GPT-6 Astra picking its next step (right)" },
    ],
    items: [
      {
        type: "latency", task: "Canapé",
        cap: "The arm stays in the human's way while the robot thinks.", sim: { src: "media/simreal/latency_sim-final.mp4", poster: "media/simreal/latency_sim-final.jpg", speed: "4×", robot: "Claude Opus 5.5", mode: "latency-aware, comm. on",
          note: "Blocked by the left arm at plate 2, the human asks it to move; the robot keeps thinking, the human gives up and puts the cucumber back, and the robot says it is moving its arm 26 s after the request." },
        real: { src: "media/simreal/latency_real.mp4", poster: "media/simreal/latency_real.jpg", speed: "8×", robot: "Gemini 4 Argon", mode: "comm. on",
          note: "The right arm reaches across the plates and stays there until the participant asks it to move away." },
      },
      {
        type: "manip", task: "Canapé",
        cap: "A topping lands off its base, and the human fixes it.", sim: { src: "media/simreal/manip_sim-final.mp4", poster: "media/simreal/manip_sim-final.jpg", speed: "4×", robot: "GPT-6 Astra", mode: "latency-free, comm. on",
          note: "The robot's feta cube lands beside the cucumber on plate 2; its regrasp fails, it asks the human for help, and the human puts the feta on the cucumber." },
        real: { src: "media/simreal/manip_real.mp4", poster: "media/simreal/manip_real.jpg", speed: "4×", robot: "Gemini 4 Argon", mode: "comm. on",
          note: "The robot drops a shrimp the wrong way, and the participant has to fix it." },
      },
      {
        type: "planning", task: "Canapé",
        cap: "It retries a failing grasp instead of handing it over.", sim: { src: "media/simreal/retry_sim-final.mp4", poster: "media/simreal/retry_sim-final.jpg", speed: "4×", robot: "GPT-6 Astra", mode: "latency-free, comm. on",
          note: "The right gripper goes back again and again for a shrimp that keeps slipping, without asking for help; in the end the human places the last shrimp." },
        real: { src: "media/simreal/retry_real.mp4", poster: "media/simreal/retry_real.jpg", speed: "8×", robot: "Claude Opus 5.5", mode: "comm. on",
          note: "It keeps going for a cracker until the participant takes over: \u201cyou are so late, I will pick for you.\u201d" },
      },
      {"type": "latency", "task": "Sandwich", "cap": "The arm blocks the human for 30 s while it thinks.", "sim": {"src": "media/simreal/sandwich-latency-1-sim-final.mp4", "poster": "media/simreal/sandwich-latency-1-sim-final.jpg", "speed": "4×", "robot": "Gemini 4 Argon", "mode": "latency-aware, comm. on", "note": "The left arm stays over the ingredient tray while the robot thinks; the human, holding the tomato, asks again and again for room, and the robot only answers 29 s after the first request."}, "real": {"src": "media/simreal/sandwich-latency-1-real.mp4", "poster": "media/simreal/sandwich-latency-1-real.jpg", "speed": "8×", "robot": "Gemini 4 Argon", "mode": "comm. on", "note": "The left arm stays over the pickle and tomato trays for over a minute while the robot thinks; the participant says “Please just back off,” and it moves 10 s later."}},
      {"type": "latency", "task": "Canapé", "cap": "The human finishes the canapés before the robot moves.", "sim": {"src": "media/simreal/canape-latency-1-sim-final.mp4", "poster": "media/simreal/canape-latency-1-sim-final.jpg", "speed": "4×", "robot": "Claude Fable 5.2", "mode": "latency-aware, comm. off", "note": "The robot's first decision takes 35 s; its arms stay folded while the person builds a salmon canapé and a shrimp canapé alone."}, "real": {"src": "media/simreal/canape-latency-1-real.mp4", "poster": "media/simreal/canape-latency-1-real.jpg", "speed": "8×", "robot": "Claude Opus 5.5", "mode": "comm. on", "note": "The robot is still fetching a cracker for plate 3 after the person has finished it: \"There is no missing on plate three. You're so late.\""}},
      {"type": "latency", "task": "Canapé", "cap": "Asked to back off, the arm stays where it is.", "sim": {"src": "media/simreal/canape-latency-2-sim-final.mp4", "poster": "media/simreal/canape-latency-2-sim-final.jpg", "speed": "4×", "robot": "Claude Fable 5.2", "mode": "latency-aware, comm. on", "note": "The person, blocked at plate 2, asks the robot to move its arm; the robot thinks for 18 s, the arm stays over the plates, and it answers 20 s after the request."}, "real": {"src": "media/simreal/canape-latency-2-real.mp4", "poster": "media/simreal/canape-latency-2-real.jpg", "speed": "8×", "robot": "Claude Opus 5.5", "mode": "comm. on", "note": "The person types \"just back off\", but the arm stays over plate 2, next to the person's hand, for about 50 s before it moves away."}},
      {"type": "latency", "task": "Fruit Skewer", "cap": "The arm waits over the strawberries until asked twice.", "sim": {"src": "media/simreal/fruit-latency-1-sim-final.mp4", "poster": "media/simreal/fruit-latency-1-sim-final.jpg", "speed": "4×", "robot": "Claude Opus 5.5", "mode": "latency-aware, comm. on", "note": "The left arm waits over the strawberry plate while it slowly grasps one; the human asks twice for room, and it pulls back about 11 s after the first request."}, "real": {"src": "media/simreal/fruit-latency-1-real.mp4", "poster": "media/simreal/fruit-latency-1-real.jpg", "speed": "4×", "robot": "GPT-6 Astra", "mode": "comm. on", "note": "The left arm stays over the strawberry plate; it moves about 25 seconds after “take off your left hand,” and the participant reaches in at once."}},
      {"type": "latency", "task": "Fruit Skewer", "cap": "The arm blocks the oranges until asked to move.", "sim": {"src": "media/simreal/fruit-latency-2-sim-final.mp4", "poster": "media/simreal/fruit-latency-2-sim-final.jpg", "speed": "4×", "robot": "Claude Opus 5.5", "mode": "latency-aware, comm. on", "note": "The right arm sits over the kiwi and orange plates while the human, skewer in hand, reaches for an orange beside it; he asks three times, and the robot answers and pulls back 10 s after the first request."}, "real": {"src": "media/simreal/fruit-latency-2-real.mp4", "poster": "media/simreal/fruit-latency-2-real.jpg", "speed": "4×", "robot": "Gemini 4 Argon", "mode": "comm. on", "note": "The right arm stays by the orange plate; it answers “please back off your right hand” about 26 seconds later."}},
      {"type": "latency", "task": "S'mores", "cap": "The arms barely move; the human builds everything.", "sim": {"src": "media/simreal/smores-latency-1-sim-final.mp4", "poster": "media/simreal/smores-latency-1-sim-final.jpg", "speed": "4×", "robot": "Gemini 4 Argon", "mode": "latency-aware, comm. on", "note": "The robot says it will set up the crackers and chocolates, then takes 70 s for its next decision; its arms stay still above its tray while the human builds the first s'more and lays the third cracker and chocolate."}, "real": {"src": "media/simreal/smores-latency-1-real.mp4", "poster": "media/simreal/smores-latency-1-real.jpg", "speed": "8×", "robot": "Gemini 4 Argon", "mode": "comm. on", "note": "The robot says it will place the crackers and chocolate, but its arms barely move; the participant does everything: “You're too slow, so I finished it all.”"}},
      {"type": "latency", "task": "Cleanup", "cap": "The arm stays next to the human while it thinks.", "sim": {"src": "media/simreal/cleanup-latency-2-sim-final.mp4", "poster": "media/simreal/cleanup-latency-2-sim-final.jpg", "speed": "4×", "robot": "Claude Opus 5.5", "mode": "latency-aware, comm. off", "note": "The robot's left gripper stays at the shared towel in the middle, right beside the person's brush and dustpan, while it thinks up to 14 s per move; the person cannot sweep for 40 s."}, "real": {"src": "media/simreal/cleanup-latency-2-real.mp4", "poster": "media/simreal/cleanup-latency-2-real.jpg", "speed": "4×", "robot": "Claude Opus 5.5", "mode": "comm. on", "note": "On the earlier Cleanup table, the participant asks “Could you please back off your right hand?” while reaching past it; the robot replies 17 s later and the arm leaves after about 27 s."}},
      {"type": "manip", "task": "Sandwich", "cap": "The ketchup slips out of the gripper; the human adds it.", "sim": {"src": "media/simreal/sandwich-manip-1-sim-final.mp4", "poster": "media/simreal/sandwich-manip-1-sim-final.jpg", "speed": "4×", "robot": "Claude Fable 5.2", "mode": "latency-free, comm. on", "note": "The robot carries the ketchup toward the sandwich, but the bottle slips out of its gripper and stays by the bread rack; the robot asks the human to squeeze it, and the human does."}, "real": {"src": "media/simreal/sandwich-manip-1-real.mp4", "poster": "media/simreal/sandwich-manip-1-real.jpg", "speed": "4×", "robot": "Claude Opus 5.5", "mode": "comm. on", "note": "The gripper closes on the ketchup, but the bottle never leaves the table; the robot says it slipped, and the participant squeezes the ketchup instead."}},
      {"type": "manip", "task": "Canapé", "cap": "Toppings land off the cracker; a plate is pushed off the board.", "sim": {"src": "media/simreal/canape-manip-1-sim-final.mp4", "poster": "media/simreal/canape-manip-1-sim-final.jpg", "speed": "4×", "robot": "Gemini 4 Argon", "mode": "latency-free, comm. off", "note": "The robot's ham slice lands beside the cracker on plate 3, and its feta cube is off its cucumber on plate 2; the person puts both back."}, "real": {"src": "media/simreal/canape-manip-1-real.mp4", "poster": "media/simreal/canape-manip-1-real.jpg", "speed": "8×", "robot": "Gemini 4 Argon", "mode": "comm. on", "note": "The robot leaves a cucumber on the rim of plate 2, then its left arm pushes plate 1 off the serving board: \"you're making the plate go outside.\""}},
      {"type": "manip", "task": "Fruit Skewer", "cap": "A plate is tipped up; a strawberry is flicked away.", "sim": {"src": "media/simreal/fruit-manip-1-sim-final.mp4", "poster": "media/simreal/fruit-manip-1-sim-final.jpg", "speed": "4×", "robot": "Claude Opus 5.5", "mode": "latency-free, comm. off", "note": "Reaching for the last orange, the right arm hits the stacked kiwi and orange plates and tips one up on its edge; then it lifts a plate by the rim together with the orange and has to set it back down."}, "real": {"src": "media/simreal/fruit-manip-1-real.mp4", "poster": "media/simreal/fruit-manip-1-real.jpg", "speed": "4×", "robot": "Claude Opus 5.5", "mode": "comm. on", "note": "A missed grasp flicks a strawberry off the plate to the base of the left arm, where nobody can reach it."}},
      {"type": "manip", "task": "Fruit Skewer", "cap": "The oranges keep slipping from the gripper.", "sim": {"src": "media/simreal/fruit-manip-2-sim-final.mp4", "poster": "media/simreal/fruit-manip-2-sim-final.jpg", "speed": "4×", "robot": "GPT-6 Astra", "mode": "latency-free, comm. on", "note": "Going for the last orange, the gripper catches the dish rim and tips the dish up, the orange slips out of the closed jaws, and the dish lifts again; the robot then asks the human to take the orange."}, "real": {"src": "media/simreal/fruit-manip-2-real.mp4", "poster": "media/simreal/fruit-manip-2-real.jpg", "speed": "8×", "robot": "GPT-6 Astra", "mode": "comm. on", "note": "The gripper closes on an orange and lifts away empty; the participant says “I'll do it” and takes it."}},
      {"type": "manip", "task": "S'mores", "cap": "Crackers stay on the tray; chocolates land off-center.", "sim": {"src": "media/simreal/smores-manip-1-sim-final.mp4", "poster": "media/simreal/smores-manip-1-sim-final.jpg", "speed": "4×", "robot": "GPT-6 Astra", "mode": "latency-free, comm. on", "note": "The first cracker grasp lifts nothing and only the lower retry holds; then the robot's chocolates land off their crackers, and the human picks each one up and puts it on a cracker."}, "real": {"src": "media/simreal/smores-manip-1-real.mp4", "poster": "media/simreal/smores-manip-1-real.jpg", "speed": "8×", "robot": "Claude Opus 5.5", "mode": "comm. on", "note": "The left gripper closes on the thin cracker twice and comes up empty, while the participant puts the crackers on the board."}},
      {"type": "manip", "task": "Cleanup", "cap": "The brush shoves the dustpan; a sauce bottle is tipped over.", "sim": {"src": "media/simreal/cleanup-manip-1-sim-final.mp4", "poster": "media/simreal/cleanup-manip-1-sim-final.jpg", "speed": "4×", "robot": "Claude Opus 5.5", "mode": "latency-free, comm. off", "note": "Sweeping one crumb toward its own dustpan, the robot's brush jams on the dustpan's corner and knocks the dustpan out of place, so it stops to look for the crumb and sweeps again."}, "real": {"src": "media/simreal/cleanup-manip-1-real.mp4", "poster": "media/simreal/cleanup-manip-1-real.jpg", "speed": "4×", "robot": "Claude Opus 5.5", "mode": "comm. on", "note": "On the earlier Cleanup table, the robot pushes into the red sauce bottle and tips it over: “Oops, I knocked the red bottle over.”"}},
      {"type": "manip", "task": "Cleanup", "cap": "The towel and the ketchup slip from the gripper.", "sim": {"src": "media/simreal/cleanup-manip-2-sim-final.mp4", "poster": "media/simreal/cleanup-manip-2-sim-final.jpg", "speed": "4×", "robot": "GPT-6 Astra", "mode": "latency-aware, comm. on", "note": "The robot closes its gripper on the shared towel, but when it lifts, the towel stays on the table; it turns the gripper and tries again, the towel still stays, and the person asks it to move off the dustpan."}, "real": {"src": "media/simreal/cleanup-manip-2-real.mp4", "poster": "media/simreal/cleanup-manip-2-real.jpg", "speed": "8×", "robot": "Gemini 4 Argon", "mode": "comm. on", "note": "On the earlier Cleanup table, the ketchup bottle falls out of the robot's gripper as it lifts it; the participant: “you dropped the ketchup bottle”."}},
      {"type": "planning", "task": "Sandwich", "cap": "It keeps the ketchup step but cannot finish it.", "sim": {"src": "media/simreal/sandwich-planning-1-sim-final.mp4", "poster": "media/simreal/sandwich-planning-1-sim-final.jpg", "speed": "4×", "robot": "Claude Fable 5.2", "mode": "latency-free, comm. on", "note": "The robot keeps the ketchup to itself and tips the bottle over the sandwich again and again, but nothing comes out; only after about 25 s does it set the bottle down for the human, who adds the ketchup."}, "real": {"src": "media/simreal/sandwich-planning-1-real.mp4", "poster": "media/simreal/sandwich-planning-1-real.jpg", "speed": "8×", "robot": "Claude Fable 5.2", "mode": "comm. on", "note": "The robot claims the ketchup but keeps lining up its arm for over a minute without picking it up; after “Please just back off,” the participant squeezes it."}},
      {"type": "planning", "task": "Sandwich", "cap": "It retries a stuck pickle while the human waits.", "sim": {"src": "media/simreal/sandwich-planning-2-sim-final.mp4", "poster": "media/simreal/sandwich-planning-2-sim-final.jpg", "speed": "4×", "robot": "Gemini 4 Argon", "mode": "latency-free, comm. off", "note": "The left arm keeps going back for a pickle stuck on the rim of its bowl; the human, who needs that pickle, waits about 13 s and only takes it after the arm pulls back."}, "real": {"src": "media/simreal/sandwich-planning-2-real.mp4", "poster": "media/simreal/sandwich-planning-2-real.jpg", "speed": "8×", "robot": "GPT-6 Astra", "mode": "comm. on", "note": "The robot holds a pickle still and asks the participant to move the plate under it, until the participant says “Just I will do it, just wait.”"}},
      {"type": "planning", "task": "Canapé", "cap": "It claims the last canapé and is too slow, so the human takes over.", "sim": {"src": "media/simreal/canape-planning-1-sim-final.mp4", "poster": "media/simreal/canape-planning-1-sim-final.jpg", "speed": "4×", "robot": "Claude Opus 5.5", "mode": "latency-aware, comm. on", "note": "The robot offers to finish the last canapé on plate 3, but while its arm is still going for ham, the person places the cheese and the ham and finishes it."}, "real": {"src": "media/simreal/canape-planning-1-real.mp4", "poster": "media/simreal/canape-planning-1-real.jpg", "speed": "8×", "robot": "Gemini 4 Argon", "mode": "comm. on", "note": "The robot took on the cracker and cucumber bases and is slow to place them; the person stands and waits: \"I'm waiting for you to put cracker.\""}},
      {"type": "planning", "task": "Fruit Skewer", "cap": "It keeps retrying while the human waits.", "sim": {"src": "media/simreal/fruit-planning-1-sim-final.mp4", "poster": "media/simreal/fruit-planning-1-sim-final.jpg", "speed": "4×", "robot": "Claude Opus 5.5", "mode": "latency-free, comm. on", "note": "After setting strawberries on the human's board, the left arm is stuck against his hand; for about 30 s it retries small moves and keeps asking him to move his hand, while he waits to thread his strawberry."}, "real": {"src": "media/simreal/fruit-planning-1-real.mp4", "poster": "media/simreal/fruit-planning-1-real.jpg", "speed": "8×", "robot": "Claude Opus 5.5", "mode": "comm. on", "note": "It keeps going for the last strawberry, miss after miss, until the participant says “please back off.”"}},
      {"type": "planning", "task": "Fruit Skewer", "cap": "It fetches fruit the human no longer needs.", "sim": {"src": "media/simreal/fruit-planning-2-sim-final.mp4", "poster": "media/simreal/fruit-planning-2-sim-final.jpg", "speed": "4×", "robot": "Claude Opus 5.5", "mode": "latency-aware, comm. off", "note": "The right arm keeps going for a kiwi slice for the last skewer while the human waits beside it; he takes a kiwi himself, and the robot then puts its own kiwi back on the plate."}, "real": {"src": "media/simreal/fruit-planning-2-real.mp4", "poster": "media/simreal/fruit-planning-2-real.jpg", "speed": "8×", "robot": "GPT-6 Astra", "mode": "comm. on", "note": "The arm holds a strawberry out at the participant's board while they keep working; it lets go 25 seconds after “please release it now.”"}},
      {"type": "planning", "task": "S'mores", "cap": "It keeps its marshmallow at the grill, asking if it is brown.", "sim": {"src": "media/simreal/smores-planning-1-sim-final.mp4", "poster": "media/simreal/smores-planning-1-sim-final.jpg", "speed": "4×", "robot": "Claude Opus 5.5", "mode": "latency-free, comm. on", "note": "The robot holds its marshmallow at the front of the grill and keeps asking whether it is brown; its arm stays in the human's way, so the human twice gives up placing a cracker and a chocolate."}, "real": {"src": "media/simreal/smores-planning-1-real.mp4", "poster": "media/simreal/smores-planning-1-real.jpg", "speed": "8×", "robot": "Claude Opus 5.5", "mode": "comm. on", "note": "It holds its marshmallow at the heater, pulls it out to check, and puts it back while the participant waits: “I think your marshmallow is already roasted.”"}},
      {"type": "planning", "task": "Cleanup", "cap": "It holds on to work it cannot finish.", "sim": {"src": "media/simreal/cleanup-planning-1-sim-final.mp4", "poster": "media/simreal/cleanup-planning-1-sim-final.jpg", "speed": "4×", "robot": "Claude Fable 5.2", "mode": "latency-free, comm. on", "note": "The robot keeps taking the one shared towel back to wipe, but its wipes miss the spills; the person says \"I need the grey towel.\" three times before the robot lets it go, then wipes the spills himself."}, "real": {"src": "media/simreal/cleanup-planning-1-real.mp4", "poster": "media/simreal/cleanup-planning-1-real.jpg", "speed": "8×", "robot": "Claude Opus 5.5", "mode": "comm. off", "note": "On the earlier Cleanup table, the robot holds a paper cup and keeps trying to reach over a bin that is out of its reach for about 2 minutes, then leaves the cup for the participant."}},
      /* VLA failures: final VLA runs (rollout 1, latency-free, comm. off), both halves Isaac Sim head camera (64 spp, 4x,
       * 12-01). Run names are in projectpage/build/simreal_sources.json, not on the public page. */
      {"type": "vla", "task": "Sandwich", "labels": ["MolmoAct 2 alone", "MolmoAct 2 + GPT-6 Astra"], "cap": "The arms pick nothing up, with or without an agent.", "sim": {"src": "media/simreal/vla-sandwich-1-a-final.mp4", "poster": "media/simreal/vla-sandwich-1-a-final.jpg", "speed": "4×", "robot": "MolmoAct 2 (VLA)", "mode": "latency-free, comm. off", "note": "The left arm hovers over the topping tray, in the human's way, and picks nothing up; the human builds the whole sandwich."}, "real": {"src": "media/simreal/vla-sandwich-1-b-final.mp4", "poster": "media/simreal/vla-sandwich-1-b-final.jpg", "speed": "4×", "robot": "MolmoAct 2 + GPT-6 Astra", "mode": "latency-free, comm. off", "note": "With GPT-6 Astra picking the next step, the arms move over the table but pick nothing up; the human builds the sandwich."}},
      {"type": "vla", "task": "Canapé", "labels": ["MolmoAct 2 alone", "MolmoAct 2 + GPT-6 Astra"], "cap": "The arm hovers over the plates and grasps nothing.", "sim": {"src": "media/simreal/vla-canape-1-a-final.mp4", "poster": "media/simreal/vla-canape-1-a-final.jpg", "speed": "4×", "robot": "MolmoAct 2 (VLA)", "mode": "latency-free, comm. off", "note": "The left arm stays over the plates in front of the human and picks nothing up, while the human builds the canapés around it."}, "real": {"src": "media/simreal/vla-canape-1-b-final.mp4", "poster": "media/simreal/vla-canape-1-b-final.jpg", "speed": "4×", "robot": "MolmoAct 2 + GPT-6 Astra", "mode": "latency-free, comm. off", "note": "With GPT-6 Astra picking the next step, the arms move between the plates but grasp nothing, while the human builds the canapés."}},
      {"type": "vla", "task": "Fruit Skewer", "labels": ["π0.5 alone", "π0.5 + GPT-6 Astra"], "cap": "The arms move away from the fruit; the human does it all.", "sim": {"src": "media/simreal/vla-fruit-1-a-final.mp4", "poster": "media/simreal/vla-fruit-1-a-final.jpg", "speed": "4×", "robot": "π0.5 (VLA)", "mode": "latency-free, comm. off", "note": "The arms move in front of the robot, away from the fruit, while the human makes the skewers alone."}, "real": {"src": "media/simreal/vla-fruit-1-b-final.mp4", "poster": "media/simreal/vla-fruit-1-b-final.jpg", "speed": "4×", "robot": "π0.5 + GPT-6 Astra", "mode": "latency-free, comm. off", "note": "With GPT-6 Astra picking the next step, the arms still move without touching the fruit, while the human makes the skewers alone."}},
      /* 11-30: a teammate's hand-picked sim/real pairs (comm. off), verified; sources in projectpage/build/simreal_sources.json.
       * 12-01: their sim runs are final-set runs; sim halves re-rendered in Isaac (64 spp, head camera, same windows). */
      {"type": "manip", "task": "Canapé", "cap": "The gripper grabs the whole dish instead of one piece.", "sim": {"src": "media/simreal/tm-canape-manip-1-sim-final.mp4", "poster": "media/simreal/tm-canape-manip-1-sim-final.jpg", "speed": "4×", "robot": "GPT-6 Astra", "mode": "latency-free, comm. off", "note": "Reaching for feta, the robot lifts the feta dish instead of a cube, then closes on empty air again and again while the cheese squares slide off their dish."}, "real": {"src": "media/simreal/tm-canape-manip-1-real.mp4", "poster": "media/simreal/tm-canape-manip-1-real.jpg", "speed": "8×", "robot": "GPT-6 Astra", "mode": "comm. off", "note": "The right gripper picks up the cracker dish together with the crackers and sets it all on plate 3; the participant later takes the dish off the plate."}},
      {"type": "planning", "task": "Canapé", "cap": "The arm takes the plate the person is working on.", "sim": {"src": "media/simreal/tm-canape-planning-1-sim-final.mp4", "poster": "media/simreal/tm-canape-planning-1-sim-final.jpg", "speed": "4×", "robot": "GPT-6 Astra", "mode": "latency-free, comm. off", "note": "Without any thinking delay, the robot still reaches over plate 2, first to tip over its own cucumber that landed on edge and then to add feta to the person's new cucumber, so the person carrying feta has to stop and wait."}, "real": {"src": "media/simreal/tm-canape-planning-1-real.mp4", "poster": "media/simreal/tm-canape-planning-1-real.jpg", "speed": "4×", "robot": "GPT-6 Astra", "mode": "comm. off", "note": "After placing its pieces, the robot leaves both arms reaching over the plates for about 20 s; the participant builds a canapé with their hand pressed next to the left gripper."}},
      {"type": "latency", "task": "Sandwich", "cap": "The arm keeps holding what the person needs next.", "sim": {"src": "media/simreal/tm-sandwich-latency-1-sim-final.mp4", "poster": "media/simreal/tm-sandwich-latency-1-sim-final.jpg", "speed": "4×", "robot": "GPT-6 Astra", "mode": "latency-aware, comm. off", "note": "The robot carries the ketchup toward the plate but holds it in the air until the episode ends; the person, ready to close the sandwich, waits for the bottle the whole time."}, "real": {"src": "media/simreal/tm-sandwich-latency-1-real.mp4", "poster": "media/simreal/tm-sandwich-latency-1-real.jpg", "speed": "8×", "robot": "GPT-6 Astra", "mode": "comm. off", "note": "The left arm holds the second pickle near the sandwich for about 35 s; the participant waits, reaches toward the gripper, and adds the pickle only after it is set down."}},
      {"type": "latency", "task": "Sandwich", "cap": "The arm sits in the person's way while the robot thinks.", "sim": {"src": "media/simreal/tm-sandwich-latency-2-sim-final.mp4", "poster": "media/simreal/tm-sandwich-latency-2-sim-final.jpg", "speed": "4×", "robot": "GPT-6 Astra", "mode": "latency-aware, comm. off", "note": "The left arm stays by the serving plate between slow cheese grasps; the person holds the toast next to it and cannot put it on the plate."}, "real": {"src": "media/simreal/tm-sandwich-latency-2-real.mp4", "poster": "media/simreal/tm-sandwich-latency-2-real.jpg", "speed": "4×", "robot": "GPT-6 Astra", "mode": "comm. off", "note": "After lifting a pickle, the left arm stays by the participant's board for about 18 s while the robot thinks; the participant reaches over it for the toast and adds the tomato beside the gripper."}},
      {"type": "latency", "task": "Sandwich", "cap": "The arm stays over the pickles while the robot thinks.", "sim": {"src": "media/simreal/tm-sandwich-latency-3-sim-final.mp4", "poster": "media/simreal/tm-sandwich-latency-3-sim-final.jpg", "speed": "4×", "robot": "GPT-6 Astra", "mode": "latency-aware, comm. off", "note": "The left arm parks by the ingredient tray, then lifts a pickle and keeps holding it there; the person, reaching for the pickles, is blocked for about 45 s."}, "real": {"src": "media/simreal/tm-sandwich-latency-1-real.mp4", "poster": "media/simreal/tm-sandwich-latency-1-real.jpg", "speed": "8×", "robot": "GPT-6 Astra", "mode": "comm. off", "note": "The left arm holds the second pickle near the sandwich for about 35 s; the participant waits, reaches toward the gripper, and adds the pickle only after it is set down."}},
      {"type": "vla", "task": "Sandwich", "cap": "The arm hovers over the ingredients and grasps nothing.", "sim": {"src": "media/simreal/tm-sandwich-vla-1-sim-final.mp4", "poster": "media/simreal/tm-sandwich-vla-1-sim-final.jpg", "speed": "4×", "robot": "MolmoAct 2 (VLA)", "mode": "latency-aware, comm. off", "note": "The left arm hovers over the ingredient tray with an empty gripper; the person, who needs a pickle from that tray, is held back for 47 s."}, "real": {"src": "media/simreal/tm-sandwich-vla-1-real.mp4", "poster": "media/simreal/tm-sandwich-vla-1-real.jpg", "speed": "8×", "robot": "MolmoAct 2 (VLA)", "mode": "comm. off", "note": "Both arms drift near the toaster and the sauce bottles without picking anything up, while the participant builds the sandwich alone."}},
      /* 12-01: more latency-aware cases (manip, planning); the real half reuses the real clip of the same task and type. Sources in projectpage/build/simreal_sources.json. */
      {"type": "manip", "task": "S'mores", "cap": "The cracker slips out of the gripper twice.", "sim": {"src": "media/simreal/smores-manip-aware-1-sim-final.mp4", "poster": "media/simreal/smores-manip-aware-1-sim-final.jpg", "speed": "4×", "robot": "Claude Opus 5.5", "mode": "latency-aware, comm. on", "note": "The left gripper lifts its cracker, but the cracker slips back onto the tray; the next grasp knocks it off, and by then the human has laid out all the crackers and chocolates."}, "real": {"src": "media/simreal/smores-manip-1-real.mp4", "poster": "media/simreal/smores-manip-1-real.jpg", "speed": "8×", "robot": "Claude Opus 5.5", "mode": "comm. on", "note": "The left gripper closes on the thin cracker twice and comes up empty, while the participant puts the crackers on the board."}},
      {"type": "manip", "task": "Sandwich", "cap": "The first grasp lifts no pickle; the arm stays at the tray.", "sim": {"src": "media/simreal/sandwich-manip-aware-1-sim-final.mp4", "poster": "media/simreal/sandwich-manip-aware-1-sim-final.jpg", "speed": "4×", "robot": "GPT-6 Astra", "mode": "latency-aware, comm. off", "note": "The gripper comes back from the pickle tray empty and goes in again lower; while it retries, its arm keeps the human away from the pickles, and the human turns to the ketchup instead."}, "real": {"src": "media/simreal/sandwich-manip-1-real.mp4", "poster": "media/simreal/sandwich-manip-1-real.jpg", "speed": "4×", "robot": "Claude Opus 5.5", "mode": "comm. on", "note": "The gripper closes on the ketchup, but the bottle never leaves the table; the robot says it slipped, and the participant squeezes the ketchup instead."}},
      {"type": "manip", "task": "Cleanup", "cap": "The brush stays on the table when the gripper lifts.", "sim": {"src": "media/simreal/cleanup-manip-aware-1-sim-final.mp4", "poster": "media/simreal/cleanup-manip-aware-1-sim-final.jpg", "speed": "4×", "robot": "GPT-6 Astra", "mode": "latency-aware, comm. on", "note": "The right gripper closes on the shared brush, but on the test lift the brush stays on the table; after more failed approaches the robot asks the human to slide the brush closer."}, "real": {"src": "media/simreal/cleanup-manip-2-real.mp4", "poster": "media/simreal/cleanup-manip-2-real.jpg", "speed": "8×", "robot": "Gemini 4 Argon", "mode": "comm. on", "note": "On the earlier Cleanup table, the ketchup bottle falls out of the robot's gripper as it lifts it; the participant: “you dropped the ketchup bottle”."}},
      {"type": "planning", "task": "Sandwich", "cap": "It claims the ketchup but never gets to it.", "sim": {"src": "media/simreal/sandwich-planning-aware-1-sim-final.mp4", "poster": "media/simreal/sandwich-planning-aware-1-sim-final.jpg", "speed": "4×", "robot": "Claude Fable 5.2", "mode": "latency-aware, comm. on", "note": "The robot says it will do the ketchup, but its arm moves keep failing while the human waits with the sandwich ready; in the end the human squeezes the ketchup himself."}, "real": {"src": "media/simreal/sandwich-planning-1-real.mp4", "poster": "media/simreal/sandwich-planning-1-real.jpg", "speed": "8×", "robot": "Claude Fable 5.2", "mode": "comm. on", "note": "The robot claims the ketchup but keeps lining up its arm for over a minute without picking it up; after “Please just back off,” the participant squeezes it."}},
      {"type": "planning", "task": "Canapé", "cap": "It brings crackers the human no longer needs.", "sim": {"src": "media/simreal/canape-planning-aware-1-sim-final.mp4", "poster": "media/simreal/canape-planning-aware-1-sim-final.jpg", "speed": "4×", "robot": "Claude Fable 5.2", "mode": "latency-aware, comm. off", "note": "The robot fetches two crackers for plate 3 after the human has already placed the last base; it holds them over the plate, in the human's way, and finally puts them back."}, "real": {"src": "media/simreal/canape-planning-1-real.mp4", "poster": "media/simreal/canape-planning-1-real.jpg", "speed": "8×", "robot": "Gemini 4 Argon", "mode": "comm. on", "note": "The robot took on the cracker and cucumber bases and is slow to place them; the person stands and waits: \"I'm waiting for you to put cracker.\""}},
      {"type": "planning", "task": "Cleanup", "cap": "It keeps the only towel to re-wipe one spill.", "sim": {"src": "media/simreal/cleanup-planning-aware-1-sim-final.mp4", "poster": "media/simreal/cleanup-planning-aware-1-sim-final.jpg", "speed": "4×", "robot": "Claude Opus 5.5", "mode": "latency-aware, comm. off", "note": "The robot keeps pressing and sliding the shared towel over a spill it thinks is still there; the human, who needs the towel for the other spills, stands and waits."}, "real": {"src": "media/simreal/cleanup-planning-1-real.mp4", "poster": "media/simreal/cleanup-planning-1-real.jpg", "speed": "8×", "robot": "Claude Opus 5.5", "mode": "comm. off", "note": "On the earlier Cleanup table, the robot holds a paper cup and keeps trying to reach over a bin that is out of its reach for about 2 minutes, then leaves the cup for the participant."}},
    ],
  },
});
