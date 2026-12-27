// inner function remebers variables from its outer function even after the execution of outer function has been finished

function outer(){
    let count = 0;
    return function inner(){
        count++;
        console.log(count)
    }
};

let counter = outer();
counter();
counter();
counter();
counter();