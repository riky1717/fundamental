var result = (arr, newelement) => {
    var arrnumber = arr;
    var newnumber = newelement;
     if (!arrnumber.includes(newnumber)) {
        arrnumber.push(newnumber);
     } else {
     }
     console.log(arrnumber);
};
result([1, 2, 3, 4], 7);