// Data Types

let names : string = "Ashwani"
let wfh : boolean = true
let age : number = 23

console.log(names)

let proj : any = 78
proj = "Ram"
console.log(proj)

//function

function solveProblem(){

    let task : string = "Basket Orchestration"
    console.log(task)

}

solveProblem()

//? - Optional Arguments
function workingDays(weekDay:string, isComing?:boolean, isHoliday:boolean = false){
    console.log(weekDay)
    console.log(isComing)
    console.log(isHoliday)
}

workingDays("Sunday", true, true)
workingDays("Monday")

//Arrow Function
const workStartTime = (time:string) => console.log("workTime is: " + time)
workStartTime("10:50 Am")

const work = (task:string, start:string, end?:string) => {

    console.log("Your task is " + task)
    console.log("Your work start time is " + start)
    console.log("Your work end time is " + end)

} 

work("to solve problem","11:30")

//function with return value
function connectToDb() : (string | any){
    return "jai shree ram"
}

let returnValue : any = connectToDb()
console.log(returnValue)


//arrow funciton with return value

const areYouHappy = (isSmiling:boolean):string => "yes"
console.log(areYouHappy(true))

const welcome = (name:string):string => "Hey, " + name
let message : any = welcome("Ashwani")
console.log(message)


//Overloading

function automation(nameconflict:string):string ;
function automation(nameconflict:number):string ;

function automation(nameconflict:string | number):string{

    if(typeof nameconflict == "number"){
        return nameconflict.toFixed(2)
    }

    return nameconflict

}

let res = automation("Myntra")
console.log(res)

res = automation(8798)
console.log(res)

//Union

let mid : string | any ;

mid = "Ram Ram"
mid = 90

console.log(mid)