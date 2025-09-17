
let smilingFans = new Promise((resolve,reject)=>{

    let success = true

    if(success){
        resolve("You will be billionaire after 5 years.")
    }else{
        reject("Try for the next attempt.")
    }

})

smilingFans
.then(result=>{ console.log(result)})
.catch(error=>{console.log(error)})
.finally(()=>{console.log("Always smiling.")})