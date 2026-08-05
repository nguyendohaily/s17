const numbers = document.querySelectorAll(".number");
const screen = document.querySelector("#screen");
const equal = document.querySelector("#equal");
const cancel = document.querySelector("#cancel");


numbers.forEach((button) => {
    button.addEventListener("click", (e) => {
        screen.value += button.value;
    });
});


equal.addEventListener("click", () => {
    let input = screen.value;

    let check = input.includes("/0");
    if (check) {
        console.log("Phép tính ko hợp lệ");
        alert("Phép tính không hợp lệ");
        return;
    }

    let regex = /^[\+\-\*\/]|[\+\-\*\/]$/;
    if (regex.test(input)) {
        console.log("Phép tính ko hợp lệ");
        alert("Phép tính không hợp lệ");
        return;
    }

    input = input.replace(/x/g, "*");

    let result = eval(input);
    screen.value = result;
});

cancel.addEventListener("click", () => {
    screen.value = "";
});