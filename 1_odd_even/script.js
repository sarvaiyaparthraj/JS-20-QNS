function checkNumber(){

    let num = Number(document.getElementById("num").value);

    if(num === ""){
        document.getElementById("result").innerHTML =
        "Please Enter Number";
        return;
    }

    if(num % 2 === 0){
        document.getElementById("result").innerHTML =
        "Even Number";
    }
    else{
        document.getElementById("result").innerHTML =
        " Odd Number";
    }

}