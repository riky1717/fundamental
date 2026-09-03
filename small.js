function secondSmallest(numbers) {
    let sorted = 
    [...numbers].sort((a, b) => a -
b);
    return sorted[1];
}

      console.log(
        secondSmallest([5, 3, 1, 7, 2, 6])
      );