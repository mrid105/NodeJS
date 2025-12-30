const fs = require("fs");

setImmediate(()=>console.log("setImmediate"));

setTimeout(()=>console.log("Timer Expired"),0);

fs.readFile("./file.txt","utf8", ()=>{

    process.nextTick(()=>console.log("FileRead nextTick"));
    Promise.resolve("FileRead Promise").then(console.log);

    setTimeout(()=>console.log("File Read TimeOut"),0);
    setImmediate(()=>console.log("File Read setImmediate"))
    console.log("File Reading CB");

});

Promise.resolve("Promise resolved").then(()=>{
    console.log("Promise resolved");
    Promise.resolve("inner promise").then(console.log)
process.nextTick(()=>console.log("Promise Next tick"))});

process.nextTick(()=>{
    Promise.resolve("next Tick Promise").then(console.log)
    process.nextTick(()=>{
        Promise.resolve("inner next Tick Promise").then(console.log)
        console.log("inner NextTick")})
    console.log("nextTick")});

console.log("End of code");

/**
 * End of code
 * next Tick (main)
 * inner next Tick (subsss)
 * Promise (mainn)
 * Promises(subsss ofnext Tick first and then subs of the main promise)
 * Timer
 * Poll (if it has come already)
 * Check
 * Close
 */