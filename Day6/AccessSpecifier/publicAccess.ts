class Instagram{

    protected name:string = "Ashwani"
    private age:number = 23
    public email:string = "ashwani@gmail.com"

    class Post{

        function pp(){
            console.log(name)
        }
    }

}

const i = new Instagram()
console.log(i.email)