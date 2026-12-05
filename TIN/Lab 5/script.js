class Auto{
    rok;
    przebieg;
    cena_wyjsciowa;
    cena_koncowa;
    
    constructor(rok, przebieg, cena_wyjsciowa) {
        this.rok = rok;
        this.przebieg = przebieg;
        this.cena_wyjsciowa = cena_wyjsciowa;
        this.cena_koncowa = cena_wyjsciowa;
    }

    cena_wyjsciowa_up() {
        this.cena_wyjsciowa = this.cena_wyjsciowa + 1000;
    }

    cena_koncowa_down_rok() {
        this.cena_koncowa = this.cena_koncowa - (2026 - this.rok) * 1000
    }

    cena_koncowa_down_przebieg() {
        this.cena_koncowa = this.cena_koncowa - Math.floor(this.przebieg / 100000) * 10000

    }
    nowe_dane_cena_koncowa(rok, przebieg) {
        this.rok = rok;
        this.przebieg = przebieg;

        this.cena_koncowa = this.cena_wyjsciowa;

        this.cena_koncowa_down_rok();
        this.cena_koncowa_down_przebieg();
    }
}

let tablica = [];

function dopiszDoTablicy(auto) {
  if (auto.cena_koncowa > 10000) {
    tablica.push(auto);
  }
}

function zwiekszRok() {
    tablica.forEach(auto => {
        auto.rok += 1;
    });
}

let a1 = new Auto(2024, 100000, 9000);

let a2 = new Auto(2024, 100000, 20000);

dopiszDoTablicy(a1);

dopiszDoTablicy(a2);

zwiekszRok();

console.log(tablica);


class Ocena {
    przedmiot;
    wartosc;

    constructor(przedmiot, wartosc) {
    this.przedmiot = przedmiot;
    this.wartosc = wartosc;
    } 
}


class Student{
    tablica_ocen = [];
    srednia_ocen = 0;

    constructor(imie, nazwisko){
        this.imie = imie;
        this.nazwisko = nazwisko;
    }

    

    hello() {
        return `Witaj ${this.imie} ${this.nazwisko}, twoja średnia ocen to: ${this.srednia_ocen}.`;
    }
}

let s = new Student('Jan', 'Kowalski');

console.log(s.hello());