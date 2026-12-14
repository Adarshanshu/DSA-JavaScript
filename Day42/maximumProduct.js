// 152. Maximum Product Subarray

// Given an integer array nums, find a subarray that has the largest product, and return the product.

// The test cases are generated so that the answer will fit in a 32-bit integer.

// Note that the product of an array with a single element is the value of that element.

 

// ​​​​​​​Example 1:

// Input:
//  nums = [2,3,-2,4]
// Output: 6
// Explanation: [2,3] has the largest product 6.



// Example 2:

// Input: nums = [-2,0,-1]
// Output: 0
// Explanation: The result cannot be 2, because [-2,-1] is not a subarray.

const Solution=(nums)=>{
    let min = nums[0];
    let max = nums[0];
    let result = nums[0];

    for(let i=1;i<nums.length;i++){
        let currMax = Math.max(nums[i],nums[i]*max,nums[i]*min);
        let currMin = Math.min(nums[i],nums[i]*min,nums[i]*max);
        min = currMin;
        max = currMax;
        result = Math.max(result,max);
    }
    return result;
};

let nums = [1,2,3,-4];
console.log(Solution(nums));