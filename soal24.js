function konversiKarakterDigit(char, kondisiB) {
    if (char === "0") { console.log(0); }
    else if (char === "1") { console.log(1); }
    else if (char === "2") { console.log(2); }
    else if (char === "3") { console.log(3); }
    else if (char === "4") { console.log(4); }
    else if (char === "5") { console.log(5); }
    else if (char === "6") { console.log(6); }
    else if (char === "7") { console.log(7); }
    else if (char === "8") { console.log(8); }
    else if (char === "9") { console.log(9); }
    else {
        if (kondisiB === true) {
            console.log(-99);
        }
    }
}

konversiKarakterDigit("5", true);