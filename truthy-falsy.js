/*
TRUTHY FALSY ADALAH
NILAI NON-BOLLEAN YANG DI KONVERSIKAN MENJADI NILAI BOOLEAN (MENGHASILKAN TRUE/FALSE)
*/
// falsy
console.log('')
console.log(boolean(0));
console.log(boolean(undefined));
console.log(boolean(nan));
console.log(boolean(null));

//truthy
console.log(' ');
console.log(boolean(1));
console.log(boolean('hello, riky'));

//contoh
const inputusername = 'hello, riky';

if(inputusername){
    console.log('valid')
}else {
    console.log('not valid');
}