
let days:string[] = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]
console.log(days)

let num: number[] = [2,6,4,8,9]
console.log(num)
num.push(90)
console.log(num)
num[0] = 55
console.log(num)

let data:[string, number, boolean] = ["Ram", 67, true] //fixed size: like here we defined three data type we can only store three values while declaration
console.log(data)

data[1] = 77
console.log(data)

data.push(978)
console.log(data)

//Loop through array
console.log("----------Array----------")
var res:string = ""
for(let day of days){
    res += day + " "
}
console.log(res)

//Loop through tuple
console.log("----------Tuple-----------")
for(let i of data){
    console.log(i)
}

//Another way of loop
console.log("----------Another way-----------")
for(let i=0;i<days.length;i++){
    console.log(days[i])
}
