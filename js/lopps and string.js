
// PRINT 1 TO 5

// for(let i=1; i<=10;i++){
//     console.log("Tirthsinh Makwana")
// }

// ------------------------------CALCULATE SUM OF 1 TO N NUMBERS------------------------------
// (1...)  let sum = 0;
//   for(let i=1; i<=7;i++){
//     sum = sum + i;
//   }
//   console.log("sum = ",sum);
   
//    (2...) for n number
// let sum =0;
// let n = 55;
// for( let i=1; i<=n; i++){
//     sum = sum + i;
// }
// console.log("sum = ",sum);
// -------------------------- FOR OF LOOP -----------------------------------

// let str = "TIRTH&GUDDU"
// for (let i of str){
//     console.log("i=",i);
// }
// let str = "JAVASCRIPT"
// for ( let i of str){
//     console.log("i=",i)
// }
// let str = "TIRTHSINH";
// let size = 0;
// for( let i of str){
//     console.log("i=",i)
//     size++;
// }
// console.log("string size =",size);

// ------------------------- FOR IN LOOP --------------------------------

// let student = {
//     name : "Tirth",
//     age : 22,
//     cgpa : 7,
//     isPass : true 
// };
// for( let i in student) {
//     console.log(i);
// }
// FOR - IN - LOOP RETURN KEYS
//  in out-put FOR-IN-LOOP give key in student example there are keys like name,age.cgpa,ispass.
// IT MEANS STUDENT ********************( I = KEY )*********************

// let student = {
//     name : "guddu",
//     age : 22 ,
//     cgpa : 8 ,
//     isPass : true
// };
// for( let key in student){
//     console.log("key=", key,"value=",student[key]);
// }
                                      
// *
// *
// *
// *
// *
// *
//  1...PRACTICE

//  PRINT ALL EVEN NUMBERS FROM 0 TO 100 .
//  for(let num = 0; num<=100; num++){
//     if(num%2===0){
//         console.log("num=",num);
//     }
//  };
// 2...PRACTICE

// Create a game where you start with any random game number. ask the user to kepp guessing the game number until the user enters correct value.

let gamenum = 8;

let guessnum = null;

while(guessnum !== gamenum){
    guessnum = Number(prompt('enter a number :'))

    if(guessnum === gamenum){
        alert('congrats')
    }else if(guessnum>gamenum){
        alert('please enter lower number..')
    }else if(guessnum<gamenum){
        alert('please enter bigger num...')
    }
}