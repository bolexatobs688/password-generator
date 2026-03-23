let usd = [10,20,30,40,50];
let aud = []

for (i = 0 ; i < usd.length; ++i){
    let newAud = usd[i] * 1.5;
    aud.push(newAud)
};
 console.log(aud)

let x = parseInt(prompt("Enter a number "));
let y = parseInt(prompt("Enter the other number "));
let z = prompt("Enter sign ");

let R;

if (z === "+"){
    R = x+y;
} else if (z === "-"){
    R= x-y;
}else if (z === "/"){
    R= x/y;
}else if (z === "*"){
    R = x*y;
}else{
   console.log ("Invalid intergal")
}
 console.log (R)