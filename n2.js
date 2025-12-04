
function number(str){
const result = number("123")+7;}
console.log(result);  //130


function checkfalsy(value){
  if (value >= 0) {
    return "valid";
  } else {
    return "invalid";
    console.log("value");
  }
  }




for(let i=1;i<=10;i++) {
    if(i % 2 === 0) continue;
    console.log(i);
}



const arr=[1,2,3,4,5];
for(let element of arr) {
  if (element % 2 === 0) {
    console.log("arr even");
  } else {
    console.log("arr odd");
  }
}


const arr1=[1,2,3];
const arr2=[4,5,6];
console.log([...arr1,...arr2])



function getday(num){
switch(num){
    case 1: return "sunday";
    case 2: return "monday";
    case 3: return "tuesday";
    case 4: return "wedensday";
    case 5: return "thursday";
    case 6: return "friday";
    case 7: return "saturday";
default: return "invalid"
}
}


const getlenght = arr.map(str => str.lenght);
console.log(getlenght(["a" ,"ab" ,"abc"]));



function division (element){
    if ( element % (3&&5)===0)
return "Divisable by both";
    else{
        return "error"
    }
}



function power (element2){
 return power = element2*element2;
}
console.log(power(5))


function formatperson({name,age}){

return "${name} is ${age} years old" ;
}
console.log(formatperson({name: "jonh", age: 25}));



function sum (...numbers){
    return numbers.reduce((a,b)=> a+b,0);
}
console.log(sum(1,2,3,4,5));



function delayedSuccess(){

    return new Promise(resolve => {
        setTimeout(() => resolve("success"), 3000);
    });
}
delayedSuccess().then(console.log)


function largestnumber(arr3){

    return Math.max(...arr3);
}
console.log(largestnumber([1,3,7,2,4]));


function getKeys (obj){

    return Object.keys(obj);
}
console.log(getKeys({name: "john", age: 30}));


function splitWords (str){
    return str.split("");
}
console.log(splitWords("the quick brown fox"));
