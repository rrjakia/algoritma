function clippingPixel(nilaiPixel) {
    if (nilaiPixel > 255) {
        console.log(255);
    } else if (nilaiPixel < 0) {
        console.log(0);
    } else {
        console.log(nilaiPixel);
    }
}

clippingPixel(280);