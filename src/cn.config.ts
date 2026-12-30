import type { ClassGroupDef, ConfigExtension } from "cn/config";
import { validators as v } from "cn/config";

const isArbitrary = [v.isArbitraryValue, v.isArbitraryVariable];
const isAny = [v.isAny];

export const classGroups: Record<string, ReadonlyArray<ClassGroupDef>> = {
  drag: [{ drag: ["none", "element", "auto", ...isArbitrary] }],
  stroke: [{ stroke: [v.isInteger, ...isArbitrary] }],
  strokeDasharray: [{ "stroke-dasharray": isArbitrary }],
  strokeDashoffset: [{ "stroke-dashoffset": isArbitrary }],
  strokeLinecap: [{ "stroke-linecap": ["round", "butt", "square"] }],
  strokeLinejoin: [{ "stroke-linejoin": ["round", "bevel", "miter"] }],
  strokeMiter: [{ "stroke-miter": [v.isInteger, ...isArbitrary] }],
  baselineShift: [{ "baseline-shift": ["sub", "super", ...isArbitrary] }],
  vectorEffect: [{ "vector-effect": isAny }],
  paintOrder: [{ "paint-order": isAny }],
  anchorName: [{ "anchor-name": isAny }],
  anchorScope: [{ "anchor-scope": isAny }],
  positionAnchor: [{ "position-anchor": isAny }],
  positionArea: [{ "position-area": isAny }],
  positionTry: [{ "position-try": isAny }],
  positionTryOrder: [{ "position-try-order": isAny }],
  positionVisibility: [{ "position-visibility": isAny }],
  timeline: [{ timeline: isAny }],
  timelineScope: [{ "timeline-scope": isAny }],
  animationRange: [{ "animation-range": isAny }],
  scrollTimelineName: [{ "scroll-timeline-name": isAny }],
  scrollTimelineAxis: [{ "scroll-timeline-axis": isAny }],
  viewTimelineName: [{ "view-timeline-name": isAny }],
  viewTimelineAxis: [{ "view-timeline-axis": isAny }],
  viewTimelineInset: [{ "view-timeline-inset": isAny }],
  textBoxTrim: [{ trim: isAny }],
  textBoxEdge: [{ "text-box-edge": isAny }],
  textAutospace: [{ "text-autospace": isAny }],
  decorationInset: [{ "decoration-inset": isAny }],
  hyphenateLimit: [{ "hyphenate-limit": isAny }],
  fontSizeAdjust: [{ "font-size-adjust": isAny }],
  contentVisibility: [{ "content-visibility": isAny }],
  intrinsicSize: [{ "intrinsic-size": isAny }],
  overflowAnchor: [{ "overflow-anchor": isAny }],
  printColorAdjust: [{ "print-color-adjust": isAny }],
  // core groups extended with the values added here
  "text-wrap": ["text-stable"],
  "align-self": ["self-anchor-center"],
  "justify-self": ["justify-self-anchor-center"],
};

export const cnConfigExtension: ConfigExtension = {
  extend: { classGroups },
};
