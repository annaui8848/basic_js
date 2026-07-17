// fetch user
console.log("start")
const getUser=(callback)=>{
    setTimeout(()=>{
        console.log("user fetched");
        console.log({
            _id:1,
            name:"john",
            email:"john@gmail.com",
            password:"3651"
        });
        callback()
    },3000);
};

// get posts
const getposts=(userId)=>{
    setTimeout(()=>{
        console.log("post fetched")
        console.log([
            {
                userId:userId,
                _id:1,
                title:"post 1"
            },
            {
                userId:userId,
                _id:2,
                title:"post 1"
            },
            {
                userId:userId,
                _id:3,
                title:"post 1"
            },
            {
                userId:userId,
                _id:4,
                title:"post 1"
            },
        ])
    },2000);
};
getUser(()=>{
    getposts(1)
});
console.log(end)