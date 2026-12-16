// 5. Longest Palindromic Substring

// Given a string s, return the longest palindromic substring in s.

 

// Example 1:

// Input: s = "babad"
// Output: "bab"
// Explanation: "aba" is also a valid answer.


// Example 2:

// Input: s = "cbbd"
// Output: "bb"

// this is brute force appraoch and it takes O(n^3) time complexity but i will improve it 

const Solution = (s)=>{
    let answer = ""
    for(let i=0;i<s.length;i++){
        for(let j=i;j<s.length;j++){
            let str = s.slice(i,j+1);

            if(str===str.split("").reverse().join("")){
                if(str.length>answer.length){
                    answer = str;
                }
            }
        }
    }
    return answer;
};

let s = "babad";
console.log(Solution(s));
