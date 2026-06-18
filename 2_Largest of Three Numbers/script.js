function findLargest(){

    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);
    let c = Number(document.getElementById("num3").value);

    let largest = Math.max(a,b,c);

    document.getElementById("result").innerHTML =
    "Largest Number : " + largest;
}