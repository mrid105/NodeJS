const {calculateSum, calculateMultiply} = require("./calculate");
const fs = require ("fs");
const https = require("https");
const crypto = require("crypto");

var name = "Namaste NodeJS";

var a=538642398649;
var b= 721863245;

//blocks the main thread
crypto.pbkdf2Sync("password", "salt", 50000000, 50, "sha512");
console.log("Sync key is generated");

//offloaded to libuv
crypto.pbkdf2("password", "salt", 50000000, 50, "sha512", (err, key)=>{
    console.log("Async key is generated")
})

fs.readFile("./file.txt", "utf8", (err, data)=>{
    console.log(data);
});

/* Other Tasks which are offloaded to libuv library include : setTimeOut, API calls etc.
SetTimeOut(...,0) is also offloaded and even though callback function is supposed to be called immediately, it will only be called once
the global execution context has been popped out of the call stack of the main thread (V8 JS engine) */

calculateSum(a,b);
calculateMultiply(a,b);

//console.log(global);//global object

//console.log(this); //empty object

//console.log(globalThis===global);//globalThis is the common way of defining the global object in all JS runtime environments
