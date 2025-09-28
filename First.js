const product= {                                        
    name: "Ball pen",
    rating:  4,
    offer : 5,
    price : 450,
};
console.log(product);
const profile={
    name:"Sharda khapra",
    isFollow: false,
    Followers: 569,
    following:123,
};
console.log(profile);
console.log( typeof profile["name"]);


// Arithematic operator
 let a=5;
let b=5;
console.log(typeof a["5"]);
console.log(typeof b["5"]);
console.log("a =",a , "& b =" ,b);
console.log("a+b=",a+b);
console.log("a-b=",a-b);
console.log("a*b=",a*b);
console.log("a/b=",a/b);
console.log("a%b=",a%b);
console.log("a**b=",a**b);


// Unary Operator


console.log("a =",a , "& b =",b );
a++;
--b;
console.log("b =",b);
console.log("a =",a);
console.log("a--",a--);
console.log("a =",a);

// Assignment Operator

a += 4;
// b *= 4;
console.log("a =",a);
// console.log("b=",b );
b%=4;
console.log("b/=", b)
console.log("a!=b",a!=b);

