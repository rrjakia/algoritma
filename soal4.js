function tukarTripel(x, y, z) {
    let temp = x;
    x = y;
    y = z;
    z = temp;

    console.log(x, y, z);
}

tukarTripel(10, 20, 30);