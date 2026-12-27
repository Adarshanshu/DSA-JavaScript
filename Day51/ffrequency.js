// count frequency of each character

function count(str){
    let map = {};
    for(let char of str){
        if(map[char]){
            map[char]++
        }
        else{
            map[char] = 1;
        }
    }
    return map;
};

console.log(count("hello"))

