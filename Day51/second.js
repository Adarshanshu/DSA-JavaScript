// find second largest element in the array

let Solution = (nums)=>{
    let largest = -Infinity;
    let second = -Infinity;
    for(let num of nums){
        if(num>largest){
            second = largest;
            largest = num
        }
       if(num>second && num!==largest){
            second = num
        }
    }
    return second;
};


let nums = [12,23,45,67,89];

console.log(Solution(nums));