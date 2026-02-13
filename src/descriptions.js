export const DESCRIPTIONS = {
  bubble: `
<b>Bubble Sort</b>
Bubble Sort repeatedly walks through the array, compares adjacent pairs, and swaps them if they are out of order. Each full pass “bubbles” the largest remaining value to the far right.

<b>What you’re seeing</b>
• Neighbor bars are compared (green vs orange).
• If left > right, the bars physically swap places.
• After each pass, the right side becomes “final” (purple).`,

  selection: `
<b>Selection Sort</b>
Selection Sort builds a sorted left region. Each step scans the unsorted region to find the smallest value, then swaps it into the next slot on the left.

<b>What you’re seeing</b>
• Scanning comparisons to identify the minimum.
• One swap places the minimum at the current start index.
• The left side grows as fixed positions (purple).`,

  insertion: `
<b>Insertion Sort</b>
Insertion Sort grows a sorted prefix from left to right. For each new element, it moves left (via swaps/shifts) until it lands in the correct position.

<b>What you’re seeing</b>
• The current bar “slides” left through the sorted region.
• Each swap is like inserting a card into the right slot.
• Sorted region expands steadily to the right.`,

  merge: `
<b>Merge Sort</b>
Merge Sort uses divide-and-conquer. It recursively splits the array into halves, sorts each half, then merges them back into one sorted range.

<b>What you're seeing</b>
• Recursive splitting of the array into smaller parts.
• Comparisons between left and right halves during merge.
• Elements moved into place until the full array is sorted.`,

  linear: `
<b>Linear Search</b>
Linear Search checks each element one-by-one from left to right until it finds the target or reaches the end. No sorting required.

<b>What you’re seeing</b>
• The active bar moves step by step.
• Each step compares the bar value to your target.
• When matched, it becomes the found bar (purple).`,

  binary: `
<b>Binary Search</b>
Binary Search works only on a sorted array. It checks the middle element and halves the search window based on whether the target is smaller or larger.

<b>What you’re seeing</b>
• A shrinking search window (blue range).
• Low / mid / high pointers reposition each step.
• Bars outside the window dim to show they’re discarded.`
};
