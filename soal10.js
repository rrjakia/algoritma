function hitungUpahMingguan(jamKerja) {
    let upah = 0;

    if (jamKerja <= 48) {
        upah = jamKerja * 2000;
    } else {
        let jamNormal = 48;
        let jamLembur = jamKerja - 48;
        upah = (jamNormal * 2000) + (jamLembur * 3000);
    }

    console.log(upah);
}

hitungUpahMingguan(50);