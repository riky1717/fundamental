 Function
 //ADALAH : DUGUNAKAN UNTUK MENYIMPAN CODE, SUPAYA CODE KITA BISA REUSABLE&MAINTAINABLE
 
 //declarative function
 function greeting(){
    console.log('hello word');
 }
 greeting();

 //function expresion
 const welcome = function(){
 console.log('welcome, user')
 };
 welcome();

 //Arrow function
 const text = () => {
    console.log('hello, customer')
 };
 text();

 // function white params & arguments
  function greeting(username, hobby = 'coding', address = 'indonesia')
  {
    console.log('hello, $(username). hobby $(hobby). address $(address)');

  }

  greeting('riky', 'coding', 'bsd');
  greeting('ian', 'coding', 'jkt');
  greeting('el', 'coding', 'bandung');

  // function scope (function with Return)

  function printout() {
    const templatemessage = 'hello riky';
    const bebbas = 'abcde213';

    return { templatemessage, bebbas};
  };
const { bebbas, templatemessage } = printout();
console.log(bebbas);
console.log(templatemessage);
