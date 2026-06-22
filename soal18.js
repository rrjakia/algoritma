function tambahSatuDetik(jamStr) {
    let bagian = jamStr.split(":");
    let hh = Number(bagian[0]);
    let mm = Number(bagian[1]);
    let ss = Number(bagian[2]);

    ss = ss + 1;

    if (ss === 60) {
        ss = 0;
        mm = mm + 1;
    }

    if (mm === 60) {
        mm = 0;
        hh = hh + 1;
    }

    if (hh === 24) {
        hh = 0;
    }

    let formatHh = hh;
    if (hh < 10) {
        formatHh = "0" + hh;
    }
    
    let formatMm = mm;
    if (mm < 10) {
        formatMm = "0" + mm;
    }
    
    let formatSs = ss;
    if (ss < 10) {
        formatSs = "0" + ss;
    }

    console.log(formatHh + ":" + formatMm + ":" + formatSs);
}

tambahSatuDetik("23:59:59");