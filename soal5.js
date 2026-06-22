function tukarPecahanUang(uang) {
    let sisaUang = uang;

    let p1000 = Math.floor(sisaUang / 1000);
    sisaUang = sisaUang % 1000;

    let p500 = Math.floor(sisaUang / 500);
    sisaUang = sisaUang % 500;

    let p100 = Math.floor(sisaUang / 100);
    sisaUang = sisaUang % 100;

    let p50 = Math.floor(sisaUang / 50);
    sisaUang = sisaUang % 50;

    let p25 = Math.floor(sisaUang / 25);

    console.log(p1000 + " buah Rp1000, " + p500 + " buah Rp500, " + p100 + " buah Rp100, " + p50 + " buah Rp50, " + p25 + " buah Rp25");
}

tukarPecahanUang(2775);