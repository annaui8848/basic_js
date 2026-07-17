function intro(age,email){
    console.log("this is",this.name,age,email);

}
let user={
    name:"john",
    email:"j@email"
};
intro.call(user,10,"j@gmail");
intro.apply(user,[12,"j@gmail"]);
