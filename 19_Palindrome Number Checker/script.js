function checkPalindrome(){

    let num =
    document.getElementById("num").value;

    let reverse =
    num.split("").reverse().join("");

    if(num === reverse){

        document.getElementById("result").innerHTML =
        "Palindrome Number";

    }
    else{

        document.getElementById("result").innerHTML =
        " Not Palindrome Number";

    }

}