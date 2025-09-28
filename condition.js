
//    if condition


let num=7;

if (num % 2=== 0 ) {
    console.log("even", num);
}
else{
    console.log("odd" ,num);
}

// if else if
let mode ="dark";
let color;
if (mode === "pink") {
 color = "red" ;  
}
else if( mode === "dark") {
    color =" black";
}
else if( mode === "blue"){
    color="white";
}
else {
    color ="grey";
}
console.log(color);
  


// Ternay operators
 let age =19;
  let result=age>18? "adult":"not adult";

console.log(result);
