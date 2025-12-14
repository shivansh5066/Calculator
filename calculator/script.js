let result = document.getElementById("result");

function clickk(input) {
    // value means the text that is currently inside the input field

    if (input === "CA") {
        result.value = "";
    } 
    else if (input === "C") {
        result.value = result.value.slice(0, -1);
    } 
    else if (input === "%") {
        result.value+=input;
    }
    else if (input === "X") {
        result.value += "*";
    } 
    else if (input === "=") {
        try {
            result.value = eval(result.value);
        } catch {
            result.value = "Error";
        }
    } 
    else {
        result.value += input;
    }
}
