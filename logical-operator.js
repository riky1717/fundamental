/*
logical operator
digunkan untuk meng-kombinasikan lebih dari 1 kondisi

AND (&&)
-apabila salah 1 kondisi bernilai false, hasil akhir akan false
-apabila ingin output akhir bernilai true, semua kondisi hrus bernilai trrue

OR (II)
-apabila salah 1 kondisi bernilai  true, maka hasil akhir akan true
-apabila ingin output akhir bernilai false, maka kindisi harus bernilai false

NOT (!)
-negasi/kebalikan
*/
//contoh1
console.log(100 > 100 && 1 != '1'); //false && false -> hasil FALSE
console.log(100 >= 100 && 1 == '1' && 'abc' === 'ABC'); //true && true -> hasil true
//contoh2
console.log(100 > 100 || 1 != '1'); //false II false -> hasil false
console.log(100 >= 100 || 1 == '1' || 'abc' === 'ABC'); //true II true II false -> hasil true
//contoh3
console.log(!(100 >= 100)); //false
