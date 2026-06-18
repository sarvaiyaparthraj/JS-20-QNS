function convertTemp(){

    let celsius =
    Number(document.getElementById("temp").value);

    let fahrenheit =
    (celsius * 9/5) + 32;

    document.getElementById("result").innerHTML =
    celsius + "°C = " + fahrenheit.toFixed(2) + "°F";

}