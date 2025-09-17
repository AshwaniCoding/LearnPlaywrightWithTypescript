
function delay(ms){
    console.log("delayed by "+ms+ " because of more orders...")
    return new Promise(resolve=>setTimeout(resolve,ms))
}

async function orderFood(){
    console.log("Preparing food")
    await delay(2000)
    console.log("Food is prepared")
}

async function foodOrderProcess(){
    console.log("Food Order Placed")
    await orderFood()
    console.log("Out For Delivery")
}

foodOrderProcess()