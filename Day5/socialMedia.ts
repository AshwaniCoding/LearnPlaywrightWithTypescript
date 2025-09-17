
class User{

    id: number
    name: string
    email: string

    posts:Post[] = [];

    constructor(id:number, name:string, email:string){
        this.id = id
        this.name = name
        this.email = email

        console.log("- User " + this.name + " created")
    }

    createPost(content:string): Post{

        const post = new Post(1,content,new Date("2025-09-10"))
        this.posts.push(post)

        return post

    }

    likePost(){

    }

}

class Post{

    id: number
    content: string
    createdAt: Date

    static id =1
    likes: Likes[] = []
    comments: Comments[] = []

    constructor(id:number, content:string, createdAt:Date){
        this.id = id
        this.content = content
        this.createdAt = createdAt
    }

    static nextId(){
        return this.id++;
    }

    addComment(comm : Comments){
        this.comments.push(comm)
    }

    addLike(like: Likes){
        this.likes.push(like)
    }

}

class Comments{

    id:number
    content: string

    constructor(id:number, content: string){
        this.id = id
        this.content = content
    }

}

class Likes{

    id:number
    createdAt: Date

    constructor(id:number, createdAt:Date){
        this.id = id
        this.createdAt = createdAt
    }

}

const ashwani = new User(1, "Ashwani","ashwani@gmail.com")
const newPost = ashwani.createPost("I am feeling happy.")
newPost.addComment(new Comments(1,"cool"))
newPost.addLike(new Likes(1,new Date("2025-09-10")))

console.log(newPost)