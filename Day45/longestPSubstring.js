// 5. Longest Palindromic Substring

// Given a string s, return the longest palindromic substring in s.

 

// Example 1:

// Input: s = "babad"
// Output: "bab"
// Explanation: "aba" is also a valid answer.


// Example 2:

// Input: s = "cbbd"
// Output: "bb"


// this is the more optimized approach to solve this question as it takes O(n^2) time complexity

let Solution = (s)=>{
    let answer = "";
    let expand = (start,end)=>{
        while(start>=0 && end<s.length && s[start]===s[end]){
            start--;
            end++;
        }
        return s.slice(start+1,end);
    }
    for(let i=0;i<s.length;i++){
        let odd = expand(i,i);
        let even = expand(i,i+1);

        if(odd.length>answer.length){
            answer = odd;
        }
        if(even.length>answer.length){
            answer = even;
        }
    }
    return answer;
};

let s = "babad";

console.log(Solution(s));