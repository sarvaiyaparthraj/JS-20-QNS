function ticketPrice(){

    let age =
    Number(document.getElementById("age").value);

    if(age < 12){

        document.getElementById("result").innerHTML =
        " Child Ticket = ₹100";

    }
    else if(age >= 60){

        document.getElementById("result").innerHTML =
        " Senior Citizen Ticket = ₹120";

    }
    else{

        document.getElementById("result").innerHTML =
        " Regular Ticket = ₹200";

    }

}