/*
ARRAY
ADALAH STRUKTUR DATA UNTUK MENYIMPAN LEBIH DARI 1 DATA
*/

//CONTOH
const  firstArray = ['durian', 'snggur', 'nanas'];
const secondArray = new Array(1, 2, 3, 4, 5);
console.log(firstArray);
console.log(secondArray);

// CRUD (CREAT, READ, UPDATE, DELETE)

//read
const fruits = ['durian', 'anggur', 'nanas'];
console.log(fruits[0]);
console.log(fruits[2]);

//update
fruits[1] ='jeruk';
console.log(fruits);

//delete
delete fruits[2];
console.log(fruits[2]);

//.length  : menghitung total item
{
    const fruits = ['nanas', 'anggur'];
    console.log(fruits.length);
}

// .slice : memotong item array
{
    const city = ['tanggerang', 'bogor', 'jakarta'];
    console.log(city.slice(0, 2));
}

// .push : menambahkan item di akhir
    .unshift : menambahkan item di awal

    // .pop : menghapus item akhir
    // .shift : menghapus item awal

    // .splice : menambah, merubah, menghapus, item di dalam array

    