const konsolaDiv = document.getElementById('konsola');
const oryginalnyLog = console.log;

console.log = function(...argumenty) {
    oryginalnyLog.apply(console, argumenty);
    const tekst = argumenty.join(' ');
    konsolaDiv.innerHTML += `<div>${tekst}</div>`;
};

function zad1(a, b, c) {
    console.log("ZAD 1")
    var pitagorejski = "trójkąt niepitagorejski";

    if (a*a == b*b + c*c){
        pitagorejski = "trójkąt pitagorejski"
    } else if (b*b == a*a + c*c){
        pitagorejski = "trójkąt pitagorejski"
    } else if (c*c == a*a + b*b){
        pitagorejski = "trójkąt pitagorejski"
    }

    console.log(pitagorejski);
}

function zad2(a, b, c) {
    console.log("ZAD 2")
    for (let i = b; i > a; i--) {
        if (i % c == 0){
            console.log(i)
        }
    }
}

function zad3(a) {
    console.log("ZAD 3")
    for (let i = 1; i <= a; i++){
            let linia = "";
        for (let j = 1; j <= a; j++){
            linia += (i * j) + " ";
        }

        console.log(linia);
    }
}

function zad4(a) {
    console.log("ZAD 4")
    if (a >= 0) {
        console.log("0")
    }
    if (a >= 1) {
        console.log("1")
    }
    if (a > 1) {
        let pierwszy = 0;
        let drugi = 1;
         
        for (let i = 2; i <= a; i++) {
            let aktualny = pierwszy + drugi;
            console.log(aktualny);
            
            pierwszy = drugi;
            drugi = aktualny;
        }
    }
}

function zad5(a) {
    console.log("ZAD 5")
    for (let i = 1; i <= a; i++){
        let linia = "";
        for (let j = 1; j <= i; j++){
            linia += "*";
        }

        console.log(linia);
    }
}

function zad6(a) {
    console.log("ZAD 6");

    if (a == 1) {
        console.log("*");
        return;
    }
    if (a == 2) {
        console.log("**");
        console.log("**");
        return;
    }

    const szerokosc = 2 * a - 3;

    console.log("*".repeat(szerokosc));

    for (let i = 1; i <= a - 2; i++) {
        let gwiazdki = (a - 1) - i;
        let spacje = 2 * i - 1;

        let linia = "*".repeat(gwiazdki) + '\u00A0'.repeat(spacje) + "*".repeat(gwiazdki);
        console.log(linia);
    }

    console.log("*".repeat(szerokosc));
}

function zad7(figura, a, b, c) {
    console.log("ZAD 7");

    function prostokat() { return a * b; }
    function trapez() { return ((a + b) * c) / 2; }
    function rownoleglobok() { return a * b; }
    function trojkat() { return (a * b) / 2; }

    let wynik;

    switch (figura) {
        case "prostokat":
            wynik = prostokat();
            break;
        case "trapez":
            wynik = trapez();
            break;
        case "rownoleglobok":
            wynik = rownoleglobok();
            break;
        case "trojkat":
            wynik = trojkat();
            break;
        default:
            console.log("Nieznana figura");
            return;
    }

    console.log("Pole (" + figura + "): " + wynik);
}

document.getElementById('btn-uruchom').addEventListener('click', function() {
    konsolaDiv.innerHTML = '';

    var a = Number(document.getElementById('input-a').value);
    var b = Number(document.getElementById('input-b').value);
    var c = Number(document.getElementById('input-c').value);

    zad1(a, b, c);
    zad2(a, b, c);
    zad3(a);
    zad4(a);
    zad5(a);
    zad6(a);

    var figura = document.getElementById('select-figura').value;
    zad7(figura, a, b, c);
});

