export type Period = "7d" | "30d" | "90d";

export type AnalyticsSnapshot = {
  conversations: number;
  delta: number;
  completionRate: number;
  averageDuration: string;
  peakWindow: string;
  trend: Array<{ label: string; value: number }>;
  topics: Array<{ label: string; value: number }>;
  locations: Array<{ label: string; value: number }>;
  outcomes: Array<{ label: string; value: number; color: string }>;
  heatmap: number[][];
  highlights: Array<{ label: string; value: string; detail: string }>;
};

export const periods: Record<Period, AnalyticsSnapshot> = {
  "7d": {
    conversations: 2359,
    delta: 18,
    completionRate: 91,
    averageDuration: "2m 14s",
    peakWindow: "Sat 11:00",
    trend: [
      { label: "Mon", value: 198 },
      { label: "Tue", value: 224 },
      { label: "Wed", value: 246 },
      { label: "Thu", value: 281 },
      { label: "Fri", value: 302 },
      { label: "Sat", value: 376 },
      { label: "Sun", value: 334 },
    ],
    topics: [
      { label: "Tickets", value: 34 },
      { label: "Exhibitions", value: 27 },
      { label: "Opening hours", value: 19 },
      { label: "Accessibility", value: 14 },
      { label: "Directions", value: 11 },
    ],
    locations: [
      { label: "Welcome Desk", value: 1286 },
      { label: "Event Hall", value: 842 },
      { label: "Pop-up Space", value: 231 },
    ],
    outcomes: [
      { label: "Resolved", value: 91, color: "#16c79a" },
      { label: "Assisted", value: 6, color: "#f0b35b" },
      { label: "Unresolved", value: 3, color: "#ff6b76" },
    ],
    heatmap: [
      [12, 21, 28, 31, 18, 8],
      [14, 25, 35, 28, 22, 9],
      [11, 24, 33, 41, 27, 10],
      [16, 28, 44, 39, 30, 12],
      [18, 35, 48, 52, 42, 20],
      [26, 58, 74, 61, 49, 24],
      [23, 49, 63, 54, 38, 19],
    ],
    highlights: [
      { label: "Fastest-growing topic", value: "Accessibility", detail: "+31% week over week" },
      { label: "Strongest location", value: "Welcome Desk", detail: "54.5% of all conversations" },
      { label: "Quiet opportunity", value: "Weekday mornings", detail: "Lowest engagement before 10:00" },
    ],
  },
  "30d": {
    conversations: 9128,
    delta: 12,
    completionRate: 89,
    averageDuration: "2m 08s",
    peakWindow: "Sat 12:00",
    trend: [
      { label: "W1", value: 1880 },
      { label: "W2", value: 2040 },
      { label: "W3", value: 2375 },
      { label: "W4", value: 2833 },
    ],
    topics: [
      { label: "Tickets", value: 31 },
      { label: "Exhibitions", value: 25 },
      { label: "Opening hours", value: 18 },
      { label: "Directions", value: 16 },
      { label: "Accessibility", value: 10 },
    ],
    locations: [
      { label: "Welcome Desk", value: 4712 },
      { label: "Event Hall", value: 3216 },
      { label: "Pop-up Space", value: 1200 },
    ],
    outcomes: [
      { label: "Resolved", value: 89, color: "#16c79a" },
      { label: "Assisted", value: 8, color: "#f0b35b" },
      { label: "Unresolved", value: 3, color: "#ff6b76" },
    ],
    heatmap: [
      [17, 29, 38, 34, 22, 11],
      [19, 32, 41, 36, 24, 12],
      [18, 30, 44, 47, 31, 14],
      [21, 36, 50, 48, 34, 16],
      [25, 42, 56, 61, 48, 22],
      [34, 66, 82, 76, 58, 31],
      [29, 57, 71, 67, 50, 26],
    ],
    highlights: [
      { label: "Most consistent topic", value: "Tickets", detail: "Top topic in 4 consecutive weeks" },
      { label: "Strongest location", value: "Welcome Desk", detail: "4,712 conversations" },
      { label: "Best improvement", value: "Resolved rate", detail: "+4 points in the last month" },
    ],
  },
  "90d": {
    conversations: 25140,
    delta: 27,
    completionRate: 87,
    averageDuration: "2m 19s",
    peakWindow: "Weekend 11:00",
    trend: [
      { label: "Apr", value: 6840 },
      { label: "May", value: 8172 },
      { label: "Jun", value: 10128 },
    ],
    topics: [
      { label: "Tickets", value: 29 },
      { label: "Exhibitions", value: 24 },
      { label: "Directions", value: 19 },
      { label: "Opening hours", value: 17 },
      { label: "Accessibility", value: 11 },
    ],
    locations: [
      { label: "Welcome Desk", value: 12760 },
      { label: "Event Hall", value: 8774 },
      { label: "Pop-up Space", value: 3606 },
    ],
    outcomes: [
      { label: "Resolved", value: 87, color: "#16c79a" },
      { label: "Assisted", value: 9, color: "#f0b35b" },
      { label: "Unresolved", value: 4, color: "#ff6b76" },
    ],
    heatmap: [
      [20, 34, 42, 39, 28, 14],
      [22, 37, 46, 42, 31, 15],
      [21, 35, 49, 51, 35, 17],
      [24, 41, 55, 53, 39, 19],
      [28, 47, 62, 67, 53, 25],
      [38, 71, 88, 82, 64, 35],
      [33, 62, 78, 72, 56, 30],
    ],
    highlights: [
      { label: "Quarter trend", value: "+27%", detail: "Sustained conversational growth" },
      { label: "Highest-volume touchpoint", value: "Welcome Desk", detail: "12,760 conversations" },
      { label: "Knowledge opportunity", value: "Directions", detail: "Growing faster than the content baseline" },
    ],
  },
};
