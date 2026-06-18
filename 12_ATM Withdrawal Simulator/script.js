
function withdraw(){

    let balance =
    Number(document.getElementById("balance").value);

    let amount =
    Number(document.getElementById("amount").value);

    if(amount <= balance){

        let remaining =
        balance - amount;

        document.getElementById("result").innerHTML =
        "Withdrawal Successful <br> Remaining Balance : ₹" + remaining;

    }
    else{

        document.getElementById("result").innerHTML =
        " Insufficient Balance";

    }

}