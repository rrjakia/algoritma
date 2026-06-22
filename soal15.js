function cekIndeksNilai(nilai) {
    if (nilai >= 80) {
        console.log("indeks nilai = a");
    } else if (nilai >= 70) {
        console.log("indeks nilai = b");
    } else if (nilai >= 55) {
        console.log("indeks nilai = c");
    } else if (nilai >= 40) {
        console.log("indeks nilai = d");
    } else {
        console.log("indeks nilai = e");
    }
}

cekIndeksNilai(75);