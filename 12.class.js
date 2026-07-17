
class person{
    name;
    email;
    password;

    constructor(name,email,password){
        this.name=name;
        this.email=email;
        this.password=password;
    }
    // get password
    getpassword(){
        return this.#password;
    }
    
}
const john=new person("john","john@emai.com","13456")
const anna=new person("anna","anna@emai.com","456789")
// console.log(john)
// console.log(john.name)
// // console.log(anna.password)
// // console.log(anna.getpassword())


class student{
    #password
    constructor(name,email,password,faculty,roll,year){
        this.name=name;
        this.emai=email;
        this.#password=password;
        this.faculty=faculty;
        this.roll=roll;
        this.year=year;
    }
    getpassword(){
        return this.#password;
    }
}
const sandy= new student("sandy","sandy@gmail.com","15753","cscca","525","2026")
console.log(sandy)