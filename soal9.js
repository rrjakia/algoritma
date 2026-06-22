function tentukanKuadran(x, y) {
    if (x > 0 && y > 0) {
        console.log("kasus 1: titik p terletak di kuadran i");
    } else if (x < 0 && y > 0) {
        console.log("kasus 2: titik p terletak di kuadran ii");
    } else if (x < 0 && y < 0) {
        console.log("kasus 3: titik p terletak di kuadran iii");
    } else if (x > 0 && y < 0) {
        console.log("kasus 4: titik p terletak di kuadran iv");
    } else if (x === 0 || y === 0) {
        console.log("kasus 5: titik p tidak terletak di kuadran manapun");
    }
}

tentukanKuadran(-3, 4);