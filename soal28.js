function cekBeratIdeal(tinggi, beratAktual) {
    let penguranganPertama = tinggi - 100;
    let potonganPersen = 0.10 * penguranganPertama;
    let beratIdeal = penguranganPertama - potonganPersen;

    let selisih = Math.abs(beratAktual - beratIdeal);

    if (selisih <= 2) {
        console.log("ideal");
    } else {
        console.log("tidak ideal");
    }
}

cekBeratIdeal(165, 57);