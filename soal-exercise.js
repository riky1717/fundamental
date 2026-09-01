function fizzBuzz(n) {
   let result = [];
   for (let i = 1; i <= n; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log('fizzbuzz');
    } else if (i % 3 === 0) {
        console.log('fizz');
    }else if (i % 5 === 0) {
         console.log('buzz');
    } else {
        console.log(i);
    }
   }
}

fizzBuzz(15);



function Removeoddnumber(arrnumber) {
    const filternumbers = [];

    for(let item of arrnumber){
        if(item % 2 === 0) filternumbers.push(item);
    };
    return filternumbers;
};
console.log(Removeoddnumber([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));



