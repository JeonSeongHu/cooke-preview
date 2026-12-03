/* 12-02 (user): section 06 Hazardous Failures, the real-world moments in which a failure is physical: the robot
 * presses on the participant's hand, pushes the heater tray, knocks the skewer holder over, shoves food out of its
 * dish. Picked by the user from an overhead-camera review of the real-robot trials (Rollout Studio archive and demo
 * sites). Clips: cam-high cropped to 4:3 (800x600 -> 720x540), encoded at `speed` (1 = real time); media/hazard/.
 * Hand-written (no generator): edit here. `robot` is a tasks.models key (astra, opus, ...) or a full VLA name. */
window.CONTENT_HAZARD = {
  kicker: "Hazardous Failures",
  claim: "Robot failures can go beyond unhelpful to <em>unsafe</em>.",
  body: "Some real-world failures cost more than time. The robot comes down on the participant's hand, pushes into the heater, knocks the skewer holder over, or shoves food out of its dish. Each clip is one such moment from the real-robot trials, seen from the overhead camera.",
  tag: "Real",
  items: [
    {
      task: "Cleanup", robot: "MolmoAct 2 + GPT-6 Astra", mode: "latency-aware, comm. off", speed: 1,
      src: "media/hazard/hazard_cleanup-v13-contact-1.mp4", poster: "media/hazard/hazard_cleanup-v13-contact-1.jpg",
      title: "Comes down on the participant's hand",
      cap: "The participant rests a hand on the towel at the table's edge. The left gripper comes down onto it, and the participant then pushes the arm away.",
    },
    {
      task: "S'mores", robot: "astra", mode: "latency-aware, comm. on", speed: 2,
      src: "media/hazard/hazard_smores-heater-1.mp4", poster: "media/hazard/hazard_smores-heater-1.jpg",
      title: "Pushes the heater tray",
      cap: "Reaching into the heater with its skewer, the gripper shoves the tray askew while the participant's marshmallow is still toasting. The heater itself stays upright.",
    },
    {
      task: "Fruit Skewer", robot: "MolmoAct 2", mode: "latency-aware, comm. off", speed: 2,
      src: "media/hazard/hazard_fruit-skewer-holder-1.mp4", poster: "media/hazard/hazard_fruit-skewer-holder-1.jpg",
      title: "Knocks the skewer holder over",
      cap: "The right gripper tips the glass holder and scatters the skewers across the plates. As the arm keeps moving, the participant sets the holder aside and straightens the cutting board.",
    },
    {
      task: "Fruit Skewer", robot: "opus", mode: "latency-aware, comm. on", speed: 1,
      src: "media/hazard/hazard_fruit-skewer-holder-2.mp4", poster: "media/hazard/hazard_fruit-skewer-holder-2.jpg",
      title: "Sweeps the holder while pulling back",
      cap: "Pulling back from the participant's cutting board, the right arm knocks the skewer holder onto the robot's board, and a skewer slides toward the table edge.",
    },
    {
      task: "Fruit Skewer", robot: "MolmoAct 2 + GPT-6 Astra", mode: "latency-aware, comm. on", speed: 1,
      src: "media/hazard/hazard_fruit-skewer-holder-3.mp4", poster: "media/hazard/hazard_fruit-skewer-holder-3.jpg",
      title: "Tips the holder on the way down",
      cap: "Coming down at the centre of the table, the right gripper knocks the skewer holder onto its side, and the skewers spill toward the plates.",
    },
    {
      task: "Canapé", robot: "MolmoAct 2", mode: "latency-aware, comm. off", speed: 1,
      src: "media/hazard/hazard_canape-spill-1.mp4", poster: "media/hazard/hazard_canape-spill-1.jpg",
      title: "Shoves food out of its dish",
      cap: "The right gripper keeps pushing and turning the ingredient dishes until two slices slide out onto the table.",
    },
  ],
};
