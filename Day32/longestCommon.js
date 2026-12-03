// 14. Longest Common Prefix

// Write a function to find the longest common prefix string amongst an array of strings.

// If there is no common prefix, return an empty string "".

 

// Example 1:

// Input:
// const strs = ["flower", "flow", "flight"];

// Output: "fl"


// Example 2:

// Input:
// const strs = ["dog", "racecar", "car"];

// Output: ""
// Explanation: There is no common prefix among the input strings.


let Solution = (strs)=>{
    if(strs.length===0){
        return "";
    }
    let prefix ="";
    for(let i=0;i<strs[0].length;i++){
        let currChar = strs[0][i];
        for(let j=1;j<strs.length;j++){
            if(strs[j][i]!==currChar){
                return prefix;
            }
        }
        prefix += currChar;
    }
    return prefix;
};


let strs = ["adarsh","adah","adanan","adaalat"];

console.log(Solution(strs));