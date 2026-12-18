export type Pillar = "calm" | "perspective" | "flow";

export interface Step {
  title: string;
  body: string;
  note?: string;
  breathing?: boolean;
}

export interface Practice {
  id: string;
  name: string;
  pillars: Pillar[];
  minutes: string;
  summary: string;
  when: string;
  steps: Step[];
}

export const PILLARS: Record<Pillar, { label: string; line: string }> = {
  calm: { label: "Calm", line: "Come back to the body, a few breaths at a time." },
  perspective: { label: "Perspective", line: "Hold thoughts with curiosity, not certainty." },
  flow: { label: "Flow", line: "Let an ordinary moment have your full attention." },
};

const CALM: Step[] = [
  {
    title: "Breathe",
    body: "Take three slow, comfortable, conscious breaths. No special technique, just a little more attention than usual.",
    note: "If anything feels uncomfortable, stop and return to your normal breathing.",
    breathing: true,
  },
  { title: "Feel", body: "Notice the sensations in your body right now. Weight, warmth, tension, movement. You don't need to judge them or force them to change." },
  { title: "Recognize", body: "Sensations and emotions can change over time. What is here now is one moment, not the whole picture." },
  { title: "Enjoy", body: "Notice whether anything has shifted, even slightly. There is no requirement to feel better. Simply noticing is enough." },
];

const PERSPECTIVE: Step[] = [
  { title: "Accept what you feel", body: "Let whatever you are feeling be here for a moment, without arguing with it." },
  { title: "Observe with curiosity", body: "Watch your thoughts as if they were passing by. Thoughts are experiences, not necessarily facts." },
  {
    title: "Recognize interpretations",
    body: "Notice how a thought may be shaping how you respond. Your interpretations matter, and so do the real circumstances around you. Both can be true at once.",
  },
];

const FLOW: Step[] = [
  { title: "Choose an everyday activity", body: "Pick something you are already doing or about to do: walking, cooking, listening to music, a conversation." },
  { title: "Bring attention to the senses", body: "Gently notice sensory details. Textures, sounds, temperature, colors, the rhythm of movement." },
  { title: "Return kindly", body: "When your mind wanders, and it will, simply notice and bring your attention back. No scolding needed." },
];

export const PRACTICES: Practice[] = [
  {
    id: "calm",
    name: "Calm",
    pillars: ["calm"],
    minutes: "1–2 min",
    summary: "Four gentle steps: breathe, feel, recognize, enjoy.",
    when: "When the body feels tight, rushed or wound up.",
    steps: CALM,
  },
  {
    id: "perspective",
    name: "Perspective",
    pillars: ["perspective"],
    minutes: "1–2 min",
    summary: "Accept, observe with curiosity, recognize interpretations.",
    when: "When a thought keeps looping or feels very loud.",
    steps: PERSPECTIVE,
  },
  {
    id: "flow",
    name: "Flow",
    pillars: ["flow"],
    minutes: "1–2 min",
    summary: "Full attention on something ordinary you're already doing.",
    when: "When the day feels scattered or on autopilot.",
    steps: FLOW,
  },
  {
    id: "three-breaths",
    name: "Three breaths",
    pillars: ["calm"],
    minutes: "about 1 min",
    summary: "The shortest version of Calm: just breathe, then notice.",
    when: "Between tasks, or when you only have a moment.",
    steps: [CALM[0], CALM[3]],
  },
  {
    id: "pressure-pause",
    name: "Pressure pause",
    pillars: ["calm", "perspective"],
    minutes: "about 2 min",
    summary: "Settle the body first, then look at the thoughts around the pressure.",
    when: "Before a demanding moment, or right after one.",
    steps: [CALM[0], CALM[1], PERSPECTIVE[1], PERSPECTIVE[2]],
  },
  {
    id: "unexpected",
    name: "When plans change",
    pillars: ["perspective"],
    minutes: "about 1 min",
    summary: "Perspective applied to something that didn't go as expected.",
    when: "When something unexpected interrupts your plans.",
    steps: [
      { ...PERSPECTIVE[0], body: "Something didn't go as planned. Let yourself feel whatever came with it: frustration, surprise, worry." },
      PERSPECTIVE[1],
      { ...PERSPECTIVE[2], body: "Notice the story you're telling about what happened. The change is real; your reading of it is one possible reading. What else might be true?" },
    ],
  },
  {
    id: "deep-listening",
    name: "Listening fully",
    pillars: ["flow"],
    minutes: "during a conversation",
    summary: "Flow inside a conversation. Phone away, attention on the person.",
    when: "Before or during a conversation that matters to you.",
    steps: [
      { title: "Put the phone aside", body: "Choose a conversation. Place your phone out of reach or face down, if that's possible right now." },
      { title: "Listen with your senses", body: "Notice the voice, the pauses, the expressions. Listen to understand rather than to reply." },
      FLOW[2],
    ],
  },
  {
    id: "sensory-recharge",
    name: "Sensory recharge",
    pillars: ["flow", "calm"],
    minutes: "1–2 min",
    summary: "Breath, then full sensory attention during a walk or hobby.",
    when: "During a walk, a hobby or anything you enjoy.",
    steps: [CALM[0], FLOW[0], FLOW[1], CALM[3]],
  },
  {
    id: "day-closure",
    name: "Closing the day",
    pillars: ["perspective", "calm"],
    minutes: "about 2 min",
    summary: "Look back on the day with curiosity and notice something you appreciate.",
    when: "In the evening, before sleep or after work.",
    steps: [
      CALM[0],
      { ...PERSPECTIVE[0], body: "Let the day be what it was. Easy parts, hard parts, unfinished parts." },
      PERSPECTIVE[1],
      { title: "Notice one thing you appreciate", body: "Bring to mind one moment, person or small detail from today that you're grateful for. Keep it in mind for a breath. No need to write it down." },
    ],
  },
];

export const getPractice = (id: string) => PRACTICES.find((p) => p.id === id);

export interface DayPlan {
  day: string;
  short: string;
  title: string;
  pillars: Pillar[];
  focus: string;
  how: string;
  practiceId: string;
}

// Index 0 = Monday
export const WEEK: DayPlan[] = [
  { day: "Monday", short: "Mon", title: "Calm Start", pillars: ["calm"], focus: "Begin the week from the body, before the inbox.", how: "Before opening email or messages, take a Calm microdose. Let the week start with a few breaths that belong to you.", practiceId: "calm" },
  { day: "Tuesday", short: "Tue", title: "Mental Flexibility", pillars: ["perspective"], focus: "Meet the unexpected with a little more room.", how: "When something doesn't go as planned, pause for Perspective: accept, observe the thought, and notice your interpretation.", practiceId: "unexpected" },
  { day: "Wednesday", short: "Wed", title: "Full Immersion", pillars: ["flow"], focus: "Give one everyday task your whole attention.", how: "Choose a routine task, like washing dishes, making coffee or walking somewhere, and do it with Flow.", practiceId: "flow" },
  { day: "Thursday", short: "Thu", title: "Managing Pressure", pillars: ["calm", "perspective"], focus: "Settle first, then look again.", how: "When pressure builds, combine Calm and Perspective: three breaths, then observe the thoughts that come with the pressure.", practiceId: "pressure-pause" },
  { day: "Friday", short: "Fri", title: "Authentic Connection", pillars: ["flow"], focus: "Deep listening, without the phone.", how: "In one conversation today, set the phone aside and listen fully, the way Flow attends to an activity.", practiceId: "deep-listening" },
  { day: "Saturday", short: "Sat", title: "Sensory Recharge", pillars: ["flow", "calm"], focus: "Flow and Calm during something you enjoy.", how: "During a hobby or a walk, start with a breath and then let your senses lead.", practiceId: "sensory-recharge" },
  { day: "Sunday", short: "Sun", title: "Conscious Closure & Gratitude", pillars: ["perspective", "calm"], focus: "Close the day, and the week, gently.", how: "At the end of the day, use Perspective and Calm to look back with curiosity and notice something you appreciate.", practiceId: "day-closure" },
];

export const todayIndex = () => (new Date().getDay() + 6) % 7;

export interface Mood {
  id: string;
  label: string;
  hint: string;
  practiceId: string;
}

export const MOODS: Mood[] = [
  { id: "tense", label: "Tense", hint: "Body feels tight or rushed", practiceId: "calm" },
  { id: "looping", label: "Stuck in thoughts", hint: "Something keeps replaying", practiceId: "perspective" },
  { id: "scattered", label: "Scattered", hint: "On autopilot, hard to land", practiceId: "flow" },
  { id: "pressured", label: "Under pressure", hint: "A lot is being asked of me", practiceId: "pressure-pause" },
  { id: "short", label: "Short on time", hint: "I only have a moment", practiceId: "three-breaths" },
  { id: "good", label: "Feeling good", hint: "I want to notice this moment", practiceId: "sensory-recharge" },
  { id: "okay", label: "Okay, just here", hint: "Show me today's practice", practiceId: "" },
];

export const CHECKIN_SCALE = [
  { value: 1, label: "Heavy" },
  { value: 2, label: "Unsettled" },
  { value: 3, label: "In between" },
  { value: 4, label: "Steady" },
  { value: 5, label: "Light" },
];
