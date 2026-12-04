/**
 * 題號：3884
 * 題目：First Matching Character From Both Ends
 * 連結：https://leetcode.com/problems/first-matching-character-from-both-ends/description/
 * 時間複雜度：O(n)
 * - 使用 left、right 指標由字串兩端向中央檢查，最壞情況下會檢查約 n / 2 組字元
 *
 * 空間複雜度：O(1)
 * - 只使用左右指標與字串長度等變數，沒有使用依賴於輸入字串長度的額外結構
 *
 * 解題思路：
 * - 使用 left、right 指標分別指向字串目前尚未檢查範圍的左右兩端
 * 1. 若兩端字元相同，回傳 left，亦即最左側符合條件的索引
 * 2. 若兩端字元不同，將 left 向右、right 向左移動，繼續檢查下一組字元
 * 3. 若兩個指標交錯仍未找到相同字元，代表不存在符合條件的索引，回傳 -1
 */

// --- LeetCode 提供的程式碼模板 ---
function firstMatchingIndex(s: string): number {
  const n = s.length;

  let left = 0;
  let right = n - 1;
  while (left <= right) {
    if (s[left] === s[right]) {
      return left;
    }
    left++;
    right--;
  }
  return -1;
}

// --- 測試案例 ---
interface TestCase {
  s: string;
  answer: number;
}

const testCases: TestCase[] = [
  {
    s: 'abcacbd',
    answer: 1,
  },
  {
    s: 'abc',
    answer: 1,
  },
  {
    s: 'abcdab',
    answer: -1,
  },
];

testCases.forEach(({ s, answer }, index) => {
  const result = firstMatchingIndex(s);
  console.log(`Case ${index + 1}:`);
  console.log(`Input: s = ${JSON.stringify(s)}`);
  console.log(`Output: ${JSON.stringify(result)}`);
  console.log(`Expected: ${JSON.stringify(answer)}`);
  console.log('-----------------------------');
});
