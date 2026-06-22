function hitungGajiKaryawan(nama, golongan, jamKerja) {
    let upahPerJam = 0;

    if (golongan === "a") {
        upahPerJam = 4000;
    } else if (golongan === "b") {
        upahPerJam = 5000;
    } else if (golongan === "c") {
        upahPerJam = 6000;
    } else if (golongan === "d") {
        upahPerJam = 7500;
    }

    let totalUpah = 0;

    if (jamKerja <= 48) {
        totalUpah = jamKerja * upahPerJam;
    } else {
        let jamNormal = 48;
        let jamLembur = jamKerja - 48;
        totalUpah = (jamNormal * upahPerJam) + (jamLembur * 3000);
    }

    console.log("gaji mingguan karyawan " + nama + " adalah " + totalUpah);
}

hitungGajiKaryawan("budi", "b", 52);