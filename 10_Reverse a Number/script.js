function reverseNumber(){

    let num =
    document.getElementById("num").value;

    let reverse =
    num.split("").reverse().join("");

    document.getElementById("result").innerHTML =
    "Reverse = " + reverse;

}