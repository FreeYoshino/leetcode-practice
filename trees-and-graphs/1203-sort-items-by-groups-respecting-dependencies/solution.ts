/**
 * 題號：1203
 * 題目：Sort Items by Groups Respecting Dependencies
 * 連結：https://leetcode.com/problems/sort-items-by-groups-respecting-dependencies/description/
 * 時間複雜度：O(n + m + E)
 * - n 為項目數量，m 為原始組別數量，E 為所有項目的依賴總數
 * - 建立項目圖與組別圖時，每項依賴各處理一次，為 O(E)
 * - 分別對組別圖與項目圖進行拓樸排序，總計為 O(n + m + E)
 * - 將排序後的項目依組別分桶並組合結果，為 O(n + m)
 *
 * 空間複雜度：O(n + m + E)
 * - 項目圖與組別圖分別最多儲存 E 條邊，為 O(E)
 * - 兩張圖的節點、入度陣列、排序佇列與分組桶，合計為 O(n + m)
 * - result 最多儲存 n 個項目，為 O(n)
 *
 * 解題思路：
 * 1. 將未分組的項目各自分配到新的組別，確保每個項目都屬於一個組。
 * 2. 建立項目依賴圖；若依賴的兩個項目分屬不同組別，也在組別圖中建立對應的依賴邊。
 * 3. 分別對組別圖與項目圖進行拓樸排序；若任一圖存在環，代表依賴無法滿足，回傳空陣列。
 * 4. 依項目拓樸排序結果，將項目放入各自組別的桶中。
 * 5. 按照組別拓樸排序的順序串接各組項目，確保組別依賴與組內項目依賴皆符合要求。
 */

// --- LeetCode 提供的程式碼模板 ---
function sortItems(
  n: number,
  m: number,
  group: number[],
  beforeItems: number[][],
): number[] {
  // 將沒有分組的項目分配到新的組別(從m開始)
  let newGroupId = m;
  for (let i = 0; i < n; i++) {
    if (group[i] === -1) {
      group[i] = newGroupId++;
    }
  }
  const totalGroups = newGroupId;

  // 建立組別圖和項目圖
  const groupGraph: number[][] = Array.from({ length: totalGroups }, () => []);
  const groupIndegree: number[] = Array(totalGroups).fill(0);
  const itemGraph: number[][] = Array.from({ length: n }, () => []);
  const itemIndegree: number[] = Array(n).fill(0);

  for (let curr = 0; curr < n; curr++) {
    for (const prev of beforeItems[curr]) {
      itemGraph[prev].push(curr);
      itemIndegree[curr]++;

      // 當兩個items屬於不同的組別時，建立組別之間的依賴關係
      const prevGroup = group[prev];
      const currGroup = group[curr];
      if (prevGroup !== currGroup) {
        groupGraph[prevGroup].push(currGroup);
        groupIndegree[currGroup]++;
      }
    }
  }

  const topoSort = (graph: number[][], indegree: number[]): number[] => {
    const numNodes = graph.length;

    const queue: number[] = [];
    for (let i = 0; i < numNodes; i++) {
      if (indegree[i] === 0) {
        queue.push(i);
      }
    }

    const sorted: number[] = [];

    let head = 0;
    while (head < queue.length) {
      const node = queue[head++];
      sorted.push(node);

      for (const next of graph[node]) {
        indegree[next]--;
        if (indegree[next] === 0) {
          queue.push(next);
        }
      }
    }

    return sorted.length === numNodes ? sorted : [];
  };

  // 分別對兩張圖進行拓撲排序
  const sortedGroups = topoSort(groupGraph, groupIndegree);
  if (sortedGroups.length === 0) {
    return [];
  }
  const sortedItems = topoSort(itemGraph, itemIndegree);
  if (sortedItems.length === 0) {
    return [];
  }

  // 將排序後的項目按照組別進行分組
  const result: number[] = [];
  const groupBuckets: number[][] = Array.from(
    { length: totalGroups },
    () => [],
  );
  for (const item of sortedItems) {
    groupBuckets[group[item]].push(item);
  }
  for (const groupId of sortedGroups) {
    result.push(...groupBuckets[groupId]);
  }

  return result;
}

// --- 測試案例 ---
interface TestCase {
  n: number;
  m: number;
  group: number[];
  beforeItems: number[][];
  answer: number[];
}

const testCases: TestCase[] = [
  {
    n: 8,
    m: 2,
    group: [-1, -1, 1, 0, 0, 1, 0, -1],
    beforeItems: [[], [6], [5], [6], [3, 6], [], [], []],
    answer: [6, 3, 4, 1, 5, 2, 0, 7],
  },
  {
    n: 8,
    m: 2,
    group: [-1, -1, 1, 0, 0, 1, 0, -1],
    beforeItems: [[], [6], [5], [6], [3], [], [4], []],
    answer: [],
  },
];

testCases.forEach(({ n, m, group, beforeItems, answer }, index) => {
  const result = sortItems(n, m, group, beforeItems);
  console.log(`Case ${index + 1}:`);
  console.log(
    `Input: n = ${n}, m = ${m}, group = ${JSON.stringify(group)}, beforeItems = ${JSON.stringify(beforeItems)}`,
  );
  console.log(`Output: ${JSON.stringify(result)}`);
  console.log(`Expected: ${JSON.stringify(answer)}`);
  console.log('-----------------------------');
});
