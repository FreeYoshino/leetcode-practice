/**
 * 題號：3947
 * 題目：Maximum Number of Items From Sale II
 * 連結：https://leetcode.com/problems/maximum-number-of-items-from-sale-ii/description/
 * 時間複雜度：O(n log n)
 * 空間複雜度：O(n)
 * 解題思路：
 * 1. 統計每個 factor 出現的次數，並找出最便宜物品的價格。
 * 2. 對每個有出現的 factor，統計其所有倍數對應的物品數量；扣除自己後，即可得知購買該 factor 的物品時，最多能額外免費取得多少件物品。
 * 3. 將物品依價格由低到高排序，優先用預算購買價格不超過最便宜價格兩倍、且能帶來免費物品的品項；每次購買數量受免費物品數與剩餘預算限制。
 * 4. 最後將剩餘預算用來購買最便宜的物品，並加總已購買的付費與免費物品。
 */

// --- LeetCode 提供的程式碼模板 ---
function maximumSaleItems(items: number[][], budget: number): number {
  const n = items.length;
  let minPrice = Infinity; // 記錄最小價格

  // 1 <= factor(i) <= items.length
  const countFactor = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) {
    const [factor, price] = items[i];
    countFactor[factor]++;

    minPrice = Math.min(minPrice, price);
  }

  // 計算每個factor能獲得的額外free item數量
  const freeMap = new Array(n + 1).fill(0);
  for (let factor = 1; factor <= n; factor++) {
    if (countFactor[factor] === 0) continue;

    let total = 0;
    for (let mult = factor; mult <= n; mult += factor) {
      total += countFactor[mult];
    }

    // 減去自己
    freeMap[factor] = total - 1;
  }

  // 依照price排序(小到大)
  const itemSorted = [...items].sort((a, b) => a[1] - b[1]);

  let totalItems = 0;
  for (let i = 0; i < n; i++) {
    const [factor, price] = itemSorted[i];

    if (price > 2 * minPrice) break; // 如果價格大於最小價格的兩倍，則不再考慮

    const freeItems = freeMap[factor];
    if (freeItems === 0) continue; // 如果沒有額外的免費物品，則跳過

    const canBuy = Math.min(freeItems, Math.floor(budget / price));
    if (canBuy > 0) {
      budget -= canBuy * price;
      totalItems += canBuy * 2;
    }
  }

  totalItems += Math.floor(budget / minPrice); // 用剩餘的預算購買最便宜的物品
  return totalItems;
}

// --- 測試案例 ---
interface TestCase {
  items: number[][];
  budget: number;
  answer: number;
}

const testCases: TestCase[] = [
  {
    items: [
      [1, 6],
      [2, 4],
      [3, 5],
    ],
    budget: 19,
    answer: 5,
  },
  {
    items: [
      [2, 8],
      [1, 10],
      [6, 6],
      [4, 12],
      [5, 20],
      [5, 17],
    ],
    budget: 35,
    answer: 7,
  },
];

testCases.forEach(({ items, budget, answer }, index) => {
  const result = maximumSaleItems(items, budget);
  console.log(`Case ${index + 1}:`);
  console.log(`Input: item = ${JSON.stringify(items)}, budget = ${budget}`);
  console.log(`Output: ${JSON.stringify(result)}`);
  console.log(`Expected: ${JSON.stringify(answer)}`);
  console.log('-----------------------------');
});
