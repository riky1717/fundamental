function calculate(arr) {

    let lowest = arr[0];
    let highest = arr[0];
    let total = 0;

    for (let number of arr) {
        if (number < lowest) {
            lowest = number;
        }
        if (number > highest) {
            highest = number;
        }
        total += number; 
        {
            let average = total /
            arr.length;
        }
    };
};
    

console.log(calculate([12, 5, 23, 18, 4, 45, 32]));