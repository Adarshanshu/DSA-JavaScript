// 541. Reverse String II

// Given a string s and an integer k, reverse the first k characters for every 2k characters counting from the start of the string.

// If there are fewer than k characters left, reverse all of them. If there are less than 2k but greater than or equal to k characters, then reverse the first k characters and leave the other as original.

 

// Example 1:

// Input: s = "abcdefg", k = 2
// Output: "bacdfeg"



// Example 2:

// Input: s = "abcd", k = 2
// Output: "bacd"


let Solution = (s,k)=>{
    let arr = s.split("");
    for(let i=0;i<arr.length;i+= 2*k){
        let start = i;
        let end = Math.min(i+k-1,arr.length-1);
        while(start<end){
            let temp = arr[start];
            arr[start] = arr[end];
            arr[end] = temp;
            start++;
            end--;
        }
    }
    return arr.join("");
};


let s = "adarshMaurya" , k=2;

console.log(Solution(s,k));