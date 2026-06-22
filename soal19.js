function hitungHariBulan(bulan, tahun) {
    if (bulan === 1 || bulan === 3 || bulan === 5 || bulan === 7 || bulan === 8 || bulan === 10 || bulan === 12) {
        console.log("31 hari");
    } else if (bulan === 4 || bulan === 6 || bulan === 9 || bulan === 11) {
        console.log("30 hari");
    } else if (bulan === 2) {
        if ((tahun % 4 === 0 && tahun % 100 !== 0) || tahun % 400 === 0) {
            console.log("29 hari");
        } else {
            console.log("28 hari");
        }
    }
}

hitungHariBulan(2, 2024);