/**
 * 題號：1201
 * 題目：Ugly Number III
 * 連結：https://leetcode.com/problems/ugly-number-iii/description/
 * 時間複雜度：O(log M + log U)
 * - 計算各數的最小公倍數時使用輾轉相除法求最大公因數：O(log M)
 * - Binary Search 進行 O(log U) 輪，每輪以排容原理計算數量：O(1)
 * - 其中 M = max(a, b, c)，U = 2 * 10^9 為二分搜尋上界
 *
 * 空間複雜度：O(1)
 * - 僅使用固定數量的變數，沒有額外配置與輸入規模相關的資料結構
 *
 * 解題思路：
 * 1. 把問題轉成「找最小的 x，使得 <= x 的 ugly number 數量至少有 n 個」，可用 Binary Search。
 * 2. 對任一 x，用排容原理計算 <= x 的 ugly number 數量：
 *    - 分別加上 a、b、c 的倍數數量
 *    - 扣掉兩兩交集，也就是各組合 LCM 的倍數數量
 *    - 加回三者交集，也就是 abc 的 LCM 倍數數量
 * 3. 預先計算 a、b、c 的兩兩與三者最小公倍數。
 * 4. 二分每個 mid 時，以排容公式計算 <= mid 的 ugly number 數量 count。
 * 5. 若 count < n，代表答案在右側；否則在左側（含 mid）。最後收斂的 left 即第 n 個 ugly number。
 */

// --- LeetCode 提供的程式碼模板 ---
function nthUglyNumber(n: number, a: number, b: number, c: number): number {
  const gcd = (x: number, y: number): number => {
    while (y !== 0) {
      const temp = y;
      y = x % y;
      x = temp;
    }
    return x;
  };

  const lcm = (x: number, y: number): number => {
    return (x * y) / gcd(x, y);
  };

  const abLcm = lcm(a, b);
  const acLcm = lcm(a, c);
  const bcLcm = lcm(b, c);
  const abcLcm = lcm(abLcm, c);

  // 計算小於等於 x 的 ugly number 的數量
  const countUglyNumbers = (x: number): number => {
    return (
      Math.floor(x / a) +
      Math.floor(x / b) +
      Math.floor(x / c) -
      Math.floor(x / abLcm) -
      Math.floor(x / acLcm) -
      Math.floor(x / bcLcm) +
      Math.floor(x / abcLcm)
    );
  };

  // Binary search 找出第 n 個 ugly number
  let left = 1;
  let right = 2 * 10 ** 9;

  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    if (countUglyNumbers(mid) < n) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }
  return left;
}

// --- 測試案例 ---
interface TestCase {
  n: number;
  a: number;
  b: number;
  c: number;
  answer: number;
}

const testCases: TestCase[] = [
  {
    n: 3,
    a: 2,
    b: 3,
    c: 5,
    answer: 4,
  },
  {
    n: 4,
    a: 2,
    b: 3,
    c: 4,
    answer: 6,
  },
  {
    n: 5,
    a: 2,
    b: 11,
    c: 13,
    answer: 10,
  },
];

testCases.forEach(({ n, a, b, c, answer }, index) => {
  const result = nthUglyNumber(n, a, b, c);
  console.log(`Case ${index + 1}:`);
  console.log(`Input: n = ${n}, a = ${a}, b = ${b}, c = ${c}`);
  console.log(`Output: ${JSON.stringify(result)}`);
  console.log(`Expected: ${JSON.stringify(answer)}`);
  console.log('-----------------------------');
});
