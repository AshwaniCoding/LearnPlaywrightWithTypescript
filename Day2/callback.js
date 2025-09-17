
function ustInterview(name, age, hiringStatus){

    console.log("Name of candidate: " + name )
    console.log("Age of candidate: " + age )

    let technicalQuestion = ["Js","Java","C"]
    console.log(technicalQuestion)

    let totalQuestions = 10
    let totalAnswers = 7

    if(totalAnswers < 7){
        hiringStatus("You need to improve.")
    }else {
        hiringStatus("You are selected.")
    }



}

function feedback(result){

    console.log(result)

}

ustInterview("Ashwani",24, feedback)

