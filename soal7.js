function konversiMeterKeImperial(meter) {
    let cm = meter * 100;
    let mm = meter * 1000;

    let inchi = mm / 25.4;
    let kaki = cm / 30.48;
    let yard = meter / 0.9144;

    console.log(inchi + " inchi");
    console.log(kaki + " kaki");
    console.log(yard + " yard");
}

konversiMeterKeImperial(5);