// ─────────────────────────────────────────────
//  EXERCISE CONFIG
//  Edit this file to customise your rehab plan.
// ─────────────────────────────────────────────

export interface Exercise {
  id: string;
  name: string;
  reps: string; // e.g. "3 × 15" or "60 sec hold"
  notes?: string;
}

export const EXERCISES: Exercise[] = [
  {
    id: "quad-set",
    name: "Quad Set",
    reps: "3 × 15",
    notes: "Tighten quad, hold 5 sec each rep",
  },
  {
    id: "straight-leg-raise",
    name: "Straight Leg Raise",
    reps: "3 × 12",
  },
  {
    id: "calf-raise",
    name: "Calf Raise",
    reps: "3 × 20",
    notes: "Slow and controlled",
  },
  {
    id: "terminal-knee-extension",
    name: "Terminal Knee Extension",
    reps: "3 × 15",
  },
  {
    id: "hip-abduction",
    name: "Hip Abduction",
    reps: "3 × 12 each side",
  },
];

// ─────────────────────────────────────────────
//  SCHEDULE CONFIG
// ─────────────────────────────────────────────

export interface ScheduleConfig {
  // Fixed daily times (24h format, e.g. "08:00", "13:00", "18:00")
  fixedTimes: string[];

  // Interval in hours (null = disabled)
  intervalHours: number | null;

  // Interval active window (24h format)
  intervalStart: string;
  intervalEnd: string;
}

export const SCHEDULE: ScheduleConfig = {
  fixedTimes: ["08:00", "13:00", "18:00"],
  intervalHours: null, // set to e.g. 2 to remind every 2 hours instead
  intervalStart: "07:00",
  intervalEnd: "21:00",
};
