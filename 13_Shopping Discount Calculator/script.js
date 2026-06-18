function discount(){

    let amount =
    Number(document.getElementById("amount").value);

    let discount = 0;

    if(amount >= 5000){

        discount = 50;

    }
    else if(amount >= 2000){

        discount = 10;

    }
    else{

        discount = 0;

    }

    let save =
    amount * discount / 100;

    let finalAmount =
    amount - save;

    document.getElementById("result").innerHTML =
    `
    Discount : ${discount}% <br>
    You Save : ₹${save} <br>
    Final Price : ₹${finalAmount}
    `;
}