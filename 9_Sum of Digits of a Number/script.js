function sumDigits(){

    let num =
    document.getElementById("num").value;

    let sum = 0;

    for(let digit of num){

        sum += Number(digit);

    }

    document.getElementById("result").innerHTML =
    "Sum = " + sum;

}