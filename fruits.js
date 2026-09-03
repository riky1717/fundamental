function combineWords(arr) {
    let fruits = arr[arr.length - 1];
     let fristfruits = arr.slice(0, -1).join(",");

      return fristfruits + " , and " + fruits;
}

  console.log(
    combineWords(["apple", "banana", "cherry", "date"])
  );
