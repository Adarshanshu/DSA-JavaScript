// find intersection of two sets 

function find(nums1,nums2){
    let set = new Set(nums1);
    let result = [];
    for(let num of nums2){
        if(set.has(num)){
            result.push(num);
            set.delete(num);
        }
    }
    return result;
};


console.log(find([1,2,3,4,5],[3,4,5,6,6,7,7]))