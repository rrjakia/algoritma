function urutkanTigaBilangan(a, b, c) {
    let kecil, tengah, besar;

    if (a <= b && a <= c) {
        kecil = a;
        if (b <= c) {
            tengah = b;
            besar = c;
        } else {
            tengah = c;
            besar = b;
        }
    } else if (b <= a && b <= c) {
        kecil = b;
        if (a <= c) {
            tengah = a;
            besar = c;
        } else {
            tengah = c;
            besar = a;
        }
    } else {
        kecil = c;
        if (a <= b) {
            tengah = a;
            besar = b;
        } else {
            tengah = b;
            besar = a;
        }
    }

    console.log(kecil + " " + tengah + " " + besar);
}

urutkanTigaBilangan(30, 10, 20);