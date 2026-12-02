/**
 * 題號：1202
 * 題目：Smallest String With Swaps
 * 連結：https://leetcode.com/problems/smallest-string-with-swaps/description/
 * 時間複雜度：O((n + p)α(n) + n log n)
 * - n 為字串長度，p 為 pairs 數量，α(n) 為反阿克曼函數
 * - Union-Find 建立與查詢（含路徑壓縮）總計 O((n + p)α(n))
 * - 各 connected component 內排序索引與字元總計 O(n log n)
 *
 * 空間複雜度：O(n)
 * - Union-Find、分組資料與結果字串最多各需要儲存 n 個元素
 *
 * 解題思路：
 * 1. 使用 Union-Find 將 pairs 中可互相交換的索引合併為同一Connected component。
 * 2. 依照每個索引的根節點，將索引及其對應字元分組。
 * 3. 將各組索引由小到大排序，並將該組字元依字典序排序。
 * 4. 依序把排序後的字元放回排序後的索引，讓每個Connected component形成最小字串。
 * 5. 回傳組合完成的字串。
 */

class UnionFind {
  private parent: number[];

  constructor(size: number) {
    this.parent = Array.from({ length: size }, (_, i) => i);
  }

  find(x: number): number {
    if (this.parent[x] !== x) {
      this.parent[x] = this.find(this.parent[x]);
    }

    return this.parent[x];
  }

  union(x: number, y: number): void {
    const rootX = this.find(x);
    const rootY = this.find(y);

    if (rootX !== rootY) {
      this.parent[rootY] = rootX;
    }
  }
}

// --- LeetCode 提供的程式碼模板 ---
function smallestStringWithSwaps(s: string, pairs: number[][]): string {
  const n = s.length;
  const uf = new UnionFind(n);

  // 將 pairs 中的索引進行 union 操作
  for (const [i, j] of pairs) {
    uf.union(i, j);
  }

  // 建立一個 Map 來存儲每個Connected component的索引和對應的字符
  const groups = new Map<number, { indices: number[]; chars: string[] }>();
  for (let i = 0; i < n; i++) {
    const root = uf.find(i);

    let group = groups.get(root);
    if (!group) {
      group = { indices: [], chars: [] };
      groups.set(root, group);
    }

    group.indices.push(i);
    group.chars.push(s[i]);
  }

  const result = s.split('');
  for (const { indices, chars } of groups.values()) {
    indices.sort((a, b) => a - b);
    chars.sort();

    for (let i = 0; i < indices.length; i++) {
      result[indices[i]] = chars[i];
    }
  }

  return result.join('');
}

// --- 測試案例 ---
interface TestCase {
  s: string;
  pairs: number[][];
  answer: string;
}

const testCases: TestCase[] = [
  {
    s: 'dcab',
    pairs: [
      [0, 3],
      [1, 2],
    ],
    answer: 'bacd',
  },
  {
    s: 'dcab',
    pairs: [
      [0, 3],
      [1, 2],
      [0, 2],
    ],
    answer: 'abcd',
  },
  {
    s: 'cba',
    pairs: [
      [0, 1],
      [1, 2],
    ],
    answer: 'abc',
  },
];

testCases.forEach(({ s, pairs, answer }, index) => {
  const result = smallestStringWithSwaps(s, pairs);
  console.log(`Case ${index + 1}:`);
  console.log(
    `Input: s = ${JSON.stringify(s)}, pairs = ${JSON.stringify(pairs)}`,
  );
  console.log(`Output: ${JSON.stringify(result)}`);
  console.log(`Expected: ${JSON.stringify(answer)}`);
  console.log('-----------------------------');
});
