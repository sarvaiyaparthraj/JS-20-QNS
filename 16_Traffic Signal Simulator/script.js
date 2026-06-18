function checkSignal(){

    let color =
    document.getElementById("color")
    .value.toLowerCase();

    if(color === "red"){

        document.getElementById("result").innerHTML =
        " STOP";

    }
    else if(color === "yellow"){

        document.getElementById("result").innerHTML =
        " WAIT";

    }
    else if(color === "green"){

        document.getElementById("result").innerHTML =
        " GO";

    }
    else{

        document.getElementById("result").innerHTML =
        " Invalid Signal";

    }

}