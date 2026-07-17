// *call stack
// *web apis: timer,dom events,fetch,promise:{onResolve:(){},onReject:(){},finally}
// task queue
// 1. callback/macro task queue
// 2. micrcotask queue
// * event loop


console.log("a")
console.log("b")


Promise
.then((data)=>{
    console.log(data);
})
.catch((error)=>{
    console.log(error);
})
.finally(()=>{
    console.log("finally")
})
const timer_id=setTimeout(()=>{
    console.log("processing")
},2000);

console.log("c")