// global
let global_let="global_let";
console.log(global_let)
// block
if(true){
    console.log("-------block-----");
}
// function
const scope=()=>{
    console.log("-----function");

}
// lexical
console.log("-----lexical----");

const outer=()=>{
    let outer_let="outer_let";
    const inner=()=>{
        let x=10;
        console.log(x);
        console.log(outer_let);

        const child=()=>{
            console.log("child");
            console.log(x);
            console.log(outer_let)
        };
        child()
    };
    inner();
};
outer();

// scope chain

if(true){
    if(true){
        let x=10;
        console.log(x);
        x=30;
    }
    console.log(x);
}
function scope(){
    if(true){
        let x=40;
        if(true){
            console.log(x);
            x=50;
        }
        console.log(x)
    }
}