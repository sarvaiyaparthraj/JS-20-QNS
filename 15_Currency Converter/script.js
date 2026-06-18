function convertCurrency(){

    let usd =
    Number(document.getElementById("usd").value);

    let rate = 80;

    let inr = usd * rate;

    document.getElementById("result").innerHTML =
    "$" + usd + " = ₹" + inr;

}