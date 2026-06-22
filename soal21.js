function hitungDiskonSwalayan(totalBelanja) {
    let diskon = 0;
    if (totalBelanja > 100000) {
        diskon = 0.10 * totalBelanja;
    }
    let totalAkhir = totalBelanja - diskon;
    console.log("diskon: " + diskon + ", total setelah diskon: " + totalAkhir);
}

hitungDiskonSwalayan(120000);