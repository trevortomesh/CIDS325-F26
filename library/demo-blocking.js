console.log("script starts");

setTimeout(function(){
    console.log("TIMER FIRED");
}, 0);

let total = 0;
for(let i = 0; i < 300000000000; i++){
    total += i;
}

console.log("heavy sync work done");
console.log("script ends");