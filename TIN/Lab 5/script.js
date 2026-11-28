class auto{
    rok;
    przebieg;
    cena_wyjsciowa;
    cena_koncowa;
    
    constructor(rok, przebieg, cena_wyjsciowa, cena_koncowa) {
        this.rok = rok;
        this.przebieg = przebieg;
        this.cena_wyjsciowa = cena_wyjsciowa;
        this.cena_koncowa = cena_koncowa;
    }

    cena_wyjsciowa_up() {
        this.cena_wyjsciowa = this.cena_wyjsciowa + 1000;
    }
}