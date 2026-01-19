let fact = 1;
for(let i = 1; i<=8; i++){
    fact = fact *i;
}
console.log(fact);
console.log("");
//
let st = "";
for(let e =1; e<=5; e++){
    console.log("*".repeat(e));
}
console.log("");

for(let h = 1; h<=6; h++){
    for(let j = 0; j< h; j++){
        console.log("*");
    }
    console.log("");
}
//
let str = "";
for(let b =6; b>=1; b--){
    console.log("*".repeat(b));
}
console.log("");

//

const num = 17;
let isPrime = true;
if(num <= 1){
    isPrime = false;
}
else{
    for(let d =2; d < Math.sqrt(num); d++){
        if(num%d ===0){
            isPrime = false;
            break;
        }
    }
}
if(isPrime){
    console.log("Prime");
}
else{
    console.log("Not prime");
}

//

for(let f = 5; f <=90; f++){
    if(f % 9 ===0){
        console.log(f);
    }
}

//
//