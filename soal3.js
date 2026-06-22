function hitungJarakTanggal(tgl1, tgl2) {
    let bagian1 = tgl1.split(":");
    let dd1 = Number(bagian1[0]);
    let mm1 = Number(bagian1[1]);
    let yy1 = Number(bagian1[2]);
    let totalHari1 = (yy1 * 365) + (mm1 * 30) + dd1;

    let bagian2 = tgl2.split(":");
    let dd2 = Number(bagian2[0]);
    let mm2 = Number(bagian2[1]);
    let yy2 = Number(bagian2[2]);
    let totalHari2 = (yy2 * 365) + (mm2 * 30) + dd2;

    let selisihHari = Math.abs(totalHari2 - totalHari1);

    let tahun = Math.floor(selisihHari / 365);
    let sisa = selisihHari % 365;

    let bulan = Math.floor(sisa / 30);
    let hari = sisa % 30;

    console.log(tahun + " tahun, " + bulan + " bulan, " + hari + " hari");
}

hitungJarakTanggal("01:02:20", "15:04:22");