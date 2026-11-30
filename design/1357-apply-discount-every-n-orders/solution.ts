/**
 * 題號：1357
 * 題目：Apply Discount Every n Orders
 * 連結：https://leetcode.com/problems/apply-discount-every-n-orders/description/
 * 時間複雜度：建構時 O(P)，每次 getBill 為 O(K)，P 為商品數量，K 為該筆訂單的商品數量。
 * 空間複雜度：O(P)，使用 Map 儲存商品價格。
 * 解題思路：建構時將商品編號與價格存入 Map，並以計數器記錄已處理的訂單數。
 * 計算帳單時逐一查詢商品價格並乘上購買數量；若目前是第 n 筆訂單的倍數，
 * 則將總金額乘以折扣後的比例，最後回傳帳單金額。
 */

// --- LeetCode 提供的程式碼模板 ---
class Cashier {
  private n: number;
  private discount: number;
  private priceMap: Map<number, number>;
  private orderCount: number = 0;
  constructor(
    n: number,
    discount: number,
    products: number[],
    prices: number[],
  ) {
    this.n = n;
    this.discount = discount;
    this.priceMap = new Map<number, number>();

    for (let i = 0; i < products.length; i++) {
      const productId = products[i];
      const price = prices[i];

      this.priceMap.set(productId, price);
    }
  }

  getBill(product: number[], amount: number[]): number {
    this.orderCount++;

    let total = 0;
    for (let i = 0; i < product.length; i++) {
      const price = this.priceMap.get(product[i]) ?? 0;
      total += price * amount[i];
    }

    if (this.orderCount % this.n === 0) {
      total *= (100 - this.discount) / 100;
    }

    return total;
  }
}

/**
 * Your Cashier object will be instantiated and called as such:
 * var obj = new Cashier(n, discount, products, prices)
 * var param_1 = obj.getBill(product,amount)
 */

// --- 測試案例 ---
interface TestCase {
  input: {
    n: number;
    discount: number;
    products: number[];
    prices: number[];
    orders: {
      product: number[];
      amount: number[];
    }[];
  };
  answer: (number | null)[];
}

const testCases: TestCase[] = [
  {
    input: {
      n: 3,
      discount: 50,
      products: [1, 2, 3, 4, 5, 6, 7],
      prices: [100, 200, 300, 400, 300, 200, 100],
      orders: [
        { product: [1, 2], amount: [1, 2] },
        { product: [3, 7], amount: [10, 10] },
        { product: [1, 2, 3, 4, 5, 6, 7], amount: [1, 1, 1, 1, 1, 1, 1] },
        { product: [4], amount: [10] },
        { product: [7, 3], amount: [10, 10] },
        { product: [7, 5, 3, 1, 6, 4, 2], amount: [10, 10, 10, 9, 9, 9, 7] },
        { product: [2, 3, 5], amount: [5, 3, 2] },
      ],
    },
    answer: [null, 500, 4000, 800, 4000, 4000, 7350, 2500],
  },
];

function runTestCase(input: TestCase['input']): (number | null)[] {
  const cashier = new Cashier(
    input.n,
    input.discount,
    input.products,
    input.prices,
  );

  return [
    null,
    ...input.orders.map(({ product, amount }) =>
      cashier.getBill(product, amount),
    ),
  ];
}

testCases.forEach(({ input, answer }, index) => {
  const result = runTestCase(input);
  console.log(`Case ${index + 1}:`);
  console.log(`Input: ${JSON.stringify(input)}`);
  console.log(`Output: ${JSON.stringify(result)}`);
  console.log(`Expected: ${JSON.stringify(answer)}`);
  console.log('-----------------------------');
});
