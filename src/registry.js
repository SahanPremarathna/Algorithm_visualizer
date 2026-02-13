import { DESCRIPTIONS } from "./descriptions.js";

import { bubbleActions } from "./algorithms/bubble.js";
import { selectionActions } from "./algorithms/selection.js";
import { insertionActions } from "./algorithms/insertion.js";
import { mergeActions } from "./algorithms/merge.js";
import { linearActions } from "./algorithms/linear.js";
import { binaryActions } from "./algorithms/binary.js";

export const ALGORITHMS = {
  bubble: {
    key: "bubble",
    name: "Bubble Sort",
    kind: "sort",
    needsSorted: false,
    descriptionHtml: DESCRIPTIONS.bubble,
    getActions: (vals) => bubbleActions(vals),
  },
  selection: {
    key: "selection",
    name: "Selection Sort",
    kind: "sort",
    needsSorted: false,
    descriptionHtml: DESCRIPTIONS.selection,
    getActions: (vals) => selectionActions(vals),
  },
  insertion: {
    key: "insertion",
    name: "Insertion Sort",
    kind: "sort",
    needsSorted: false,
    descriptionHtml: DESCRIPTIONS.insertion,
    getActions: (vals) => insertionActions(vals),
  },
  merge: {
    key: "merge",
    name: "Merge Sort",
    kind: "sort",
    needsSorted: false,
    descriptionHtml: DESCRIPTIONS.merge,
    getActions: (vals) => mergeActions(vals),
  },
  linear: {
    key: "linear",
    name: "Linear Search",
    kind: "search",
    needsSorted: false,
    descriptionHtml: DESCRIPTIONS.linear,
    getActions: (vals, target) => linearActions(vals, target),
  },
  binary: {
    key: "binary",
    name: "Binary Search",
    kind: "search",
    needsSorted: true,
    descriptionHtml: DESCRIPTIONS.binary,
    getActions: (vals, target) => binaryActions(vals, target),
  },
};
