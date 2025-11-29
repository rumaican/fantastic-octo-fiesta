import { ContractSchema } from "../../../shared/types";

export const rentalAgreement: ContractSchema = {
  id: "rental",
  name: "Umowa Najmu",
  description: "Standardowa umowa najmu lokalu mieszkalnego.",
  fields: [
    { key: "DATA_ZAWARCIA", label: "Data zawarcia", type: "date" },
    { key: "MIEJSCE_ZAWARCIA", label: "Miejsce zawarcia", type: "text" },
    { key: "WYNAJMUJACY_NAZWA", label: "Wynajmujący — nazwa (Imię i Nazwisko)", type: "text" },
    { key: "WYNAJMUJACY_ADRES", label: "Wynajmujący — adres", type: "text" },
    { key: "WYNAJMUJACY_PESEL_NIP", label: "Wynajmujący — PESEL/NIP", type: "text" },
    { key: "WYNAJMUJACY_KONTAKT", label: "Wynajmujący — kontakt (tel/email)", type: "text" },
    { key: "NAJEMCA_NAZWA", label: "Najemca — nazwa (Imię i Nazwisko)", type: "text" },
    { key: "NAJEMCA_ADRES", label: "Najemca — adres", type: "text" },
    { key: "NAJEMCA_PESEL_NIP", label: "Najemca — PESEL/NIP", type: "text" },
    { key: "NAJEMCA_KONTAKT", label: "Najemca — kontakt (tel/email)", type: "text" },
    { key: "ADRES_NIERUCHOMOSCI", label: "Adres nieruchomości", type: "text" },
    { key: "OPIS_LOKALU", label: "Opis lokalu (wyposażenie, stan)", type: "textarea" },
    { key: "CZAS_TRWANIA", label: "Czas trwania umowy", type: "text" },
    { key: "DATA_START", label: "Data rozpoczęcia najmu", type: "date" },
    { key: "DATA_KONIEC", label: "Data zakończenia najmu", type: "date" },
    { key: "KWOTA_CZYNSZU", label: "Kwota czynszu (PLN)", type: "number" },
    { key: "TERMIN_PLATNOSCI", label: "Termin płatności (dzień miesiąca)", type: "text" },
    { key: "FORMA_PLATNOSCI", label: "Forma płatności (np. przelew)", type: "text" },
    { key: "OPLATY_DODATKOWE", label: "Opłaty dodatkowe (media itp.)", type: "textarea" },
    { key: "KAUCJA_KWOTA", label: "Kaucja (PLN)", type: "number" },
    { key: "KAUCJA_TERMIN", label: "Termin zapłaty kaucji", type: "text" },
    { key: "OKRES_WYPOWIEDZENIA", label: "Okres wypowiedzenia", type: "text" },
    { key: "DATA_PODPISANIA", label: "Data podpisania", type: "date" }
  ],
  template: `UMOWA NAJMU LOKALU MIESZKALNEGO

Zawarta w dniu {{DATA_ZAWARCIA}} w miejscowości {{MIEJSCE_ZAWARCIA}}, pomiędzy:

1. Wynajmującym:
{{WYNAJMUJACY_NAZWA}}, zamieszkałym przy ul. {{WYNAJMUJACY_ADRES}},
PESEL/NIP: {{WYNAJMUJACY_PESEL_NIP}}, kontakt: {{WYNAJMUJACY_KONTAKT}}

a

2. Najemcą:
{{NAJEMCA_NAZWA}}, zamieszkałym przy ul. {{NAJEMCA_ADRES}},
PESEL/NIP: {{NAJEMCA_PESEL_NIP}}, kontakt: {{NAJEMCA_KONTAKT}}

§ 1. PRZEDMIOT UMOWY
1. Wynajmujący oświadcza, że jest właścicielem lokalu mieszkalnego położonego w {{ADRES_NIERUCHOMOSCI}}.
2. Lokal składa się z: {{OPIS_LOKALU}}.
3. Wynajmujący oddaje Najemcy opisany lokal do używania w celach mieszkalnych.

§ 2. CZAS TRWANIA UMOWY
1. Umowa zostaje zawarta na czas {{CZAS_TRWANIA}}.
2. Okres najmu rozpoczyna się w dniu {{DATA_START}} i kończy w dniu {{DATA_KONIEC}}.

§ 3. CZYNSZ I OPŁATY
1. Najemca zobowiązuje się płacić Wynajmującemu czynsz w wysokości {{KWOTA_CZYNSZU}} PLN miesięcznie.
2. Czynsz płatny jest z góry do {{TERMIN_PLATNOSCI}}. dnia każdego miesiąca.
3. Forma płatności: {{FORMA_PLATNOSCI}}.
4. Oprócz czynszu, Najemca ponosi koszty opłat eksploatacyjnych:
{{OPLATY_DODATKOWE}}.

§ 4. KAUCJA
1. Tytułem zabezpieczenia roszczeń Wynajmującego, Najemca wpłaca kaucję w wysokości {{KAUCJA_KWOTA}} PLN.
2. Kaucja zostanie wpłacona w terminie: {{KAUCJA_TERMIN}}.
3. Kaucja podlega zwrotowi w ciągu 30 dni od dnia opróżnienia lokalu przez Najemcę, po potrąceniu ewentualnych należności.

§ 5. ROZWIĄZANIE UMOWY
1. Każdej ze stron przysługuje prawo wypowiedzenia umowy z zachowaniem okresu wypowiedzenia wynoszącego: {{OKRES_WYPOWIEDZENIA}}.

§ 6. POSTANOWIENIA KOŃCOWE
1. W sprawach nieuregulowanych niniejszą umową mają zastosowanie przepisy Kodeksu Cywilnego oraz ustawy o ochronie praw lokatorów.
2. Umowę sporządzono w dwóch jednobrzmiących egzemplarzach, po jednym dla każdej ze stron.

...........................................                         ...........................................
(Wynajmujący)                                             (Najemca)

Data podpisania: {{DATA_PODPISANIA}}`
};

export const ndaAgreement: ContractSchema = {
  id: "nda",
  name: "Non-Disclosure Agreement (NDA)",
  description: "Umowa o zachowaniu poufności.",
  fields: [
    { key: "EFFECTIVE_DATE", label: "Data obowiązywania", type: "date" },
    { key: "DISCLOSING_PARTY", label: "Strona Ujawniająca", type: "text" },
    { key: "RECEIVING_PARTY", label: "Strona Otrzymująca", type: "text" },
    { key: "JURISDICTION", label: "Jurysdykcja (Miasto/Kraj)", type: "text" },
    { key: "TERM_YEARS", label: "Czas trwania (lata)", type: "number" }
  ],
  template: `UMOWA O ZACHOWANIU POUFNOŚCI (NDA)

Data: {{EFFECTIVE_DATE}}

Niniejsza Umowa ("Umowa") została zawarta pomiędzy:

1. {{DISCLOSING_PARTY}} ("Strona Ujawniająca")
oraz
2. {{RECEIVING_PARTY}} ("Strona Otrzymująca")

§ 1. DEFINICJE
"Informacje Poufne" oznaczają wszelkie informacje techniczne, finansowe, handlowe lub inne, ujawnione przez Stronę Ujawniającą.

§ 2. ZOBOWIĄZANIA
Strona Otrzymująca zobowiązuje się do:
1. Zachowania Informacji Poufnych w ścisłej tajemnicy.
2. Niewykorzystywania Informacji Poufnych do celów innych niż realizacja współpracy.

§ 3. CZAS TRWANIA
Obowiązek zachowania poufności wygasa po upływie {{TERM_YEARS}} lat od rozwiązania współpracy.

§ 4. PRAWO WŁAŚCIWE
Umowa podlega prawu właściwemu dla: {{JURISDICTION}}.

...........................................                         ...........................................
(Strona Ujawniająca)                                      (Strona Otrzymująca)`
};

export const serviceAgreement: ContractSchema = {
  id: "service",
  name: "Umowa Zlecenie / Usługi",
  description: "Umowa o świadczenie usług B2B lub cywilnoprawna.",
  fields: [
    { key: "DATE", label: "Data", type: "date" },
    { key: "CLIENT", label: "Klient", type: "text" },
    { key: "PROVIDER", label: "Wykonawca", type: "text" },
    { key: "SCOPE", label: "Zakres usług", type: "textarea" },
    { key: "RATE", label: "Stawka (PLN)", type: "number" },
    { key: "DEADLINE", label: "Termin realizacji", type: "date" }
  ],
  template: `UMOWA O ŚWIADCZENIE USŁUG

Zawarta dnia {{DATE}} pomiędzy:

Zleceniodawcą: {{CLIENT}}
a
Zleceniobiorcą: {{PROVIDER}}

§ 1. PRZEDMIOT UMOWY
Zleceniobiorca zobowiązuje się do wykonania następujących czynności:
{{SCOPE}}

§ 2. WYNAGRODZENIE
Za wykonanie przedmiotu umowy Strony ustalają wynagrodzenie w wysokości {{RATE}} PLN.

§ 3. TERMIN WYKONANIA
Zlecenie zostanie wykonane w terminie do dnia {{DEADLINE}}.

...........................................                         ...........................................
(Zleceniodawca)                                           (Zleceniobiorca)`
};

// --- CUSTOM EXAMPLE ---
export const customExample: ContractSchema = {
  id: "custom_example",
  name: "Szablon Własny (Przykład)",
  description: "Przykład własnego szablonu. Edytuj plik data/contracts.ts aby go dostosować.",
  fields: [
    { key: "CUSTOM_CLIENT", label: "Nazwa Klienta", type: "text" },
    { key: "CUSTOM_DATE", label: "Data Umowy", type: "date" },
    { key: "CUSTOM_PRICE", label: "Cena Usługi", type: "number" },
    { key: "CUSTOM_DETAILS", label: "Szczegóły zamówienia", type: "textarea" }
  ],
  template: `MOJA WŁASNA UMOWA

Miejscowość, data: {{CUSTOM_DATE}}

Ja, niżej podpisany, zobowiązuje się wykonać usługę dla: {{CUSTOM_CLIENT}}.

Szczegóły zamówienia:
{{CUSTOM_DETAILS}}

Łączna kwota do zapłaty: {{CUSTOM_PRICE}} PLN.

--------------------------------
Podpis`
};

export const contracts = [rentalAgreement, ndaAgreement, serviceAgreement, customExample];

export const getContractById = (id: string) => contracts.find(c => c.id === id);


