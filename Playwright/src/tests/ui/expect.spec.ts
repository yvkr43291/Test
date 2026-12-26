import {test, expect} from "@playwright/test";

test.only("test scenarios", async ({page})=>{
   expect(1).toBe(1); //expected and receive value is same
   expect(4).toBeGreaterThan(3); //expected is greater than received
   expect(4).toBeGreaterThanOrEqual(4); //expected is greater than equal to received
   expect(10.550).toBeCloseTo(10.55,2); //expecteed the 2 decimal places same with received
   expect(2).toEqual(2); //expected equal value with received
   expect(3).toBeLessThan(5); //expected value less than received
   expect(1).toBeLessThanOrEqual(1); //expeced value is less than or equal to received
   expect('Hello, World').toHaveLength(12); //expected length is received?
   const value = 'Is 42 enough?';
   expect(value).toMatch(/Is \d+ enough/); // expected matches with receive
   expect(2).toContain(2);
});