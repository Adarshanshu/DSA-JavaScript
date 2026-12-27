// find out that two strings are anagram or not 

function find(s,t){
    if(s.length!==t.length) return false;
    let map = {}
    for(let char of s){
        map[char] = (map[char]||0)+1;
    }
    for(let ch of t){
        if(!map[ch]){
            return false;
        }
        map[ch]--;
    }
    return true;
};


console.log(find("thor","roht"))