
type apiResponse = [string, number]

function fetchApi(): apiResponse{
    return ["success",200]
}

let result = fetchApi()
console.log(result)

const dbUsers: [string,number][] = [
    ["Ashwnai",23],
    ["Sona",23],
    ["Aswin",24]
]

console.log(dbUsers)


interface ustBilling {
    projectName:string,
    perHour:number,
}

let ust : ustBilling  = { 
    projectName: "KF",
    perHour: 9
}

console.log(ust)
