function checkAge(){

    let age =
    Number(document.getElementById("age").value);

    if(age >= 60){

        document.getElementById("result").innerHTML =
        "👴 Senior Citizen";

    }
    else if(age >= 18){

        document.getElementById("result").innerHTML =
        " Eligible For Vote & Drive";

    }
    else{

        document.getElementById("result").innerHTML =
        "Not Eligible";

    }

}