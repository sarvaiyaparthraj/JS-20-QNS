function calculateBMI(){

    let weight =
    Number(document.getElementById("weight").value);

    let height =
    Number(document.getElementById("height").value);

    let bmi =
    weight / (height * height);

    if(bmi < 18.5){

        document.getElementById("result").innerHTML =
        " Underweight | BMI = " + bmi.toFixed(2);

    }
    else if(bmi < 25){

        document.getElementById("result").innerHTML =
        " Normal Weight | BMI = " + bmi.toFixed(2);

    }
    else if(bmi < 30){

        document.getElementById("result").innerHTML =
        " Overweight | BMI = " + bmi.toFixed(2);

    }
    else{

        document.getElementById("result").innerHTML =
        " Obese | BMI = " + bmi.toFixed(2);

    }

}