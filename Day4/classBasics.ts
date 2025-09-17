class TV{

    channel:number =0

    remote(ch:number){
        this.channel=ch
    }

    liveChannel(){
        console.log(this.channel)
    }

}

let father = new TV()
father.remote(200)
father.liveChannel()

let guest = new TV()
father.remote(988)
father.liveChannel()