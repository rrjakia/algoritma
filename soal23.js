function cekJenisSegitiga(a, b, c) {
    let kuadratA = a * a;
    let kuadratB = b * b;
    let kuadratC = c * c;
    let jumlahKuadratSisiKecil = kuadratA + kuadratB;

    if (kuadratC === jumlahKuadratSisiKecil) {
        console.log("segitiga siku-siku");
    } else if (kuadratC < jumlahKuadratSisiKecil) {
        console.log("segitiga lancip");
    } else {
        console.log("segitiga tumpul");
    }
}

cekJenisSegitiga(3, 4, 5);