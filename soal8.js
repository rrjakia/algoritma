function hitungBeratIdeal(tinggiBadan) {
    let penguranganPertama = tinggiBadan - 100;
    let potonganPersen = 0.10 * penguranganPertama;
    let beratIdeal = penguranganPertama - potonganPersen;

    console.log(beratIdeal);
}

hitungBeratIdealAwal(170);