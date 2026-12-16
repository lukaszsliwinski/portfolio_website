# Doświadczenie zawodowe w IT

Łukasz pracuje zawodowo jako programista od lipca 2022.

## Frontend Developer | Ecco Rail
*lipiec 2022 – obecnie*

### Firma i rola Łukasza
- Ecco Rail to kolejowy przewoźnik towarowy działający w Polsce i innych krajach Europy.
- Firma ma dwa systemy wewnętrzne: główny system klasy ERP oraz aplikację dla maszynistów.
- Łukasz jest jedynym frontend developerem w czteroosobowym zespole IT, obok backend developera, project managera i DevOps engineera. Odpowiada za frontend obu systemów.
- Projektuje architekturę frontendu i prowadzi frontend nowych modułów od koncepcji przez implementację do wersji produkcyjnej.
- Na bieżąco utrzymuje i rozwija oba systemy: poprawia błędy i dodaje nowe funkcje na podstawie zgłoszeń użytkowników. Projekty opisane niżej częściowo prowadził równolegle.
- Rozwój systemu ERP polega na stopniowej cyfryzacji kolejnych procesów w firmie, które wcześniej były prowadzone w arkuszach Excela lub na papierze. Dzięki temu dane z różnych działów są w jednym miejscu, co ułatwia szybki dostęp do nich i analizę w skali całej firmy, a nie tylko jednego działu. Każdy moduł powstaje we współpracy z pracownikami danego działu: od omówienia ich dotychczasowej pracy, przez testy na rzeczywistych danych, po poprawki na podstawie ich uwag.
- Wykonuje też proste zadania backendowe (dopisanie funkcji, wystawienie API) oraz zapytania do bazy danych (PHP / MySQL).

### Wewnętrzny system klasy ERP
- **Co to jest:** system używany przez pracowników i kadrę zarządzającą do obsługi procesów w całej firmie. Obejmuje m.in.: realizację przewozów na zlecenie klientów, dziennik dyspozytorski, planowanie i rozliczanie pracy maszynistów, utrzymanie techniczne taboru, warsztaty kolejowe, kadry i BHP oraz magazyn odzieży pracowniczej i wyposażenia maszynistów.
- **Technologie:**
  - frontend: nowsze części systemu w TypeScript i React, starsze w JavaScript, jQuery i Bootstrap,
  - backend: PHP, Laravel, MySQL.
- Poniżej opisane są moduły, przy których Łukasz pracował od samego początku.

#### Projekt: Moduł utrzymania technicznego taboru
- **W skrócie:** zbudował cały frontend modułu, do którego dział utrzymania technicznego taboru przeniósł z arkuszy Excela i papieru swoją codzienną pracę: dokumentację techniczną, przeglądy, usterki, ewidencję wagonów oraz lokomotyw i przygotowywanie raportów do corocznych kontroli zewnętrznych.
- **Czas trwania:** ponad dwa lata.
- **Co zrobił:** odpowiadał za cały frontend modułu. Najważniejsze elementy:
  - przygotował dashboardy oraz dziesiątki tabel odwzorowujących dotychczasowe arkusze Excela, z formularzami do wprowadzania danych,
  - zbudował obsługę usterek, śledzenie przebiegów lokomotyw oraz planowanie i ewidencję przeglądów okresowych,
  - stworzył kartę wagonu: osobny minimoduł z pełną dokumentacją, specyfikacją i historią wagonu,
  - zbudował zarządzanie stanem wagonów (przeznaczenie do jazdy, przeglądu lub naprawy), ich lokalizacją oraz przypisaniem do składu i lokomotywy,
  - zbudował dokumentację lokomotyw, w której każda lokomotywa działa jak mały magazyn komponentów mechanicznych, elektrycznych i pneumatycznych, a każdy komponent ma własną dokumentację i historię, m.in. tego, gdzie się znajdował,
  - przygotował generatory dokumentów PDF tworzonych na podstawie danych z systemu, np. dokumentacji technicznej po naprawie wagonu lub lokomotywy.
- **Wyzwania:** skala i złożoność modułu: dziesiątki powiązanych ze sobą widoków i rozbudowany model danych, jak lokomotywy z komponentami i historią każdego z nich. Przy takiej skali trudno było na etapie założeń przewidzieć wszystko: przez kolejne miesiące dochodziły nowe wymagania, co kilka razy wymusiło zmianę koncepcji.
- **Czego się nauczył:** to był jego pierwszy i zarazem największy projekt w pierwszej pracy jako programista. Nauczył go specyfiki pracy nad projektami programistycznymi na każdym etapie: od architektury, przez development, po testy i wdrożenie.

#### Projekt: Moduł raportowy dla zarządu
- **W skrócie:** zbudował frontend modułu raportowego, który zbiera dane ze wszystkich modułów systemu ERP i przedstawia je zarządowi w predefiniowanych tabelach, wykresach i heatmapach, z filtrami do zawężania danych i zakresu dat.
- **Czas trwania:** około pół roku.
- **Co zrobił:**
  - zaprojektował predefiniowane widoki raportów oraz filtry do pokazywania i ukrywania części danych i zawężania zakresu dat,
  - przygotował prezentację danych: tabele, heatmapy, podsumowania i wykresy, do których intensywnie korzystał z biblioteki Chart.js,
  - wspierał backend developera w części obliczeniowej: dostarczał obliczenia i wzory potrzebne do wyciągnięcia z danych informacji, których potrzebował zarząd.
- **Wyzwania:** najwięcej pracy wymagało przemyślenie widoków i filtrów tak, żeby zarząd mógł w nich uzyskać każde zestawienie danych, jakiego w danej chwili potrzebuje.
- **Czego się nauczył:** ten moduł nauczył go pracy z danymi: ich analizy i prezentacji.

#### Projekt: Moduł kadrowy
- **W skrócie:** zbudował frontend modułu kadrowego z bazą pracowników (dane, stanowiska, szkolenia, uprawnienia) i systemem powiadomień o zbliżających się terminach, takich jak ważność szkoleń, koniec umowy czy badania okresowe.
- **Czas trwania:** około pół roku.
- **Co zrobił:**
  - przygotował prezentację danych pracowników w tabelach,
  - zbudował system powiadomień o zbliżających się terminach: końcu ważności szkoleń, końcu umowy, badaniach okresowych itp.
- **Wyzwania:** jak najwierniejsze odtworzenie dotychczasowego sposobu pracy w Excelu, do którego użytkownicy byli przyzwyczajeni.

#### Projekt: Moduł magazynowy (ubrania robocze i wyposażenie maszynistów)
- **W skrócie:** zbudował frontend modułu magazynowego, zintegrowanego z aplikacją dla maszynistów (potwierdzanie odbioru wyposażenia) oraz z API InPost (dostawa wyposażenia do wybranego paczkomatu).
- **Czas trwania:** około roku.
- **Co zrobił:** odpowiadał za frontend modułu:
  - przygotował typową obsługę magazynu: ewidencję odzieży i wyposażenia, stany magazynowe, wydawanie pracownikom i przyjmowanie dostaw,
  - obsłużył dwie integracje, które wyróżniają ten moduł:
    - integracja między oboma systemami firmy: wydanie wyposażenia jest rejestrowane w systemie ERP, a maszynista potwierdza jego odbiór w aplikacji PWA. Oba systemy korzystają ze wspólnej bazy danych,
    - integracja z API InPost: pracownik może wybrać paczkomat, do którego zostanie dostarczone jego wyposażenie.

### Aplikacja PWA dla maszynistów
- **Co to jest:** aplikacja mobilna dla maszynistów (React PWA), którą Łukasz rozwija i utrzymuje. Maszyniści używają jej w codziennej pracy do:
  - pobierania rozkładów jazdy i odbierania komunikatów na szlaku,
  - zgłaszania usterek wykrytych w wagonach i lokomotywach, które trafiają do modułu utrzymania technicznego taboru w systemie ERP,
  - potwierdzania odbioru odzieży i wyposażenia wydanego w module magazynowym systemu ERP,
  - podglądu grafiku pracy i składania wniosków urlopowych.
- **Technologie:**
  - frontend: TypeScript, React 18, Tailwind CSS 4,
  - backend: PHP, Laravel.

#### Projekt: Migracja z jQuery do React
- **W skrócie:** przeprowadził migrację aplikacji dla maszynistów z monolitu jQuery/PHP do architektury, w której frontend w React komunikuje się z backendem przez REST API.
- **Czas trwania:** około półtora roku.
- **Cel migracji:** unowocześnienie aplikacji, poprawa wydajności i oddzielenie frontendu od backendu.
- **Co zrobił:** przepisał frontend aplikacji na React. REST API zaprojektował backend developer, a wykonanie części endpointów zlecił Łukaszowi. Po migracji backend obsługuje już tylko połączenie z bazą danych i z modułami wspólnymi z systemem ERP.
- **Wyzwania:** praca z kodem legacy bez dokumentacji.
- **Czego się nauczył:** przeprowadzania całego procesu migracji aplikacji do nowszych technologii.

#### Projekt: Integracja z API PKP PLK
- **W skrócie:** zbudował frontend integracji aplikacji dla maszynistów z zewnętrznym API PKP PLK: odbiór rozkładów jazdy i komunikatów na szlaku oraz przesyłanie potwierdzeń ich odbioru z powrotem do PKP PLK.
- **Czas trwania:** około pół roku.
- **Wyzwania:** przygotowanie aplikacji na błędy zwracane przez zewnętrzne API, na które zespół nie ma wpływu.
- **Czego się nauczył:** największą lekcją z tego projektu była praca z zewnętrznym API.

# Doświadczenie przed IT

Przed przejściem do IT Łukasz przez ponad 7 lat pracował w produkcji i projektowaniu maszyn.

## Specjalista ds. dokumentacji | Biuro Badawczo-Wdrożeniowe sp. z o.o. (Nikelman Group)
*luty 2020 – czerwiec 2022*
- W praktyce realizował zlecenia konstruktorskie: projektował zespoły mechaniczne i części maszyn oraz tworzył ich dokumentację techniczną.
- Wychwytywał błędy konstrukcyjne na produkcji i wprowadzał poprawki.
- Prowadził obieg dokumentacji projektu w procesie produkcji i kontrolował jej jakość.

## Inżynier procesu | 3DGence
*grudzień 2017 – grudzień 2019*
- Opracował proces produkcyjny drukarek 3D i nadzorował jego przebieg.
- Analizował i optymalizował proces produkcyjny pod kątem czasu, jakości, produktywności, bezpieczeństwa i kosztów.
- Tworzył dokumentację produkcyjną: instrukcje, rysunki montażowe i karty technologiczne.
- Wdrażał nowe projekty do produkcji.
- Szkolił pracowników montażu.

## Lider zespołu montażowego | 3DGence
*październik 2014 – listopad 2017*
- Koordynował pracę zespołu montażowego.
- Montował podzespoły mechaniczne i elektroniczne drukarek 3D.
- Szkolił pracowników montażu.

## Co z tego wynosi do IT
- **Inżynierskie podejście do problemów:** wykształcenie techniczne i praca przy produkcji i projektowaniu maszyn nauczyły go analitycznego podejścia do problemów i zachowania spokoju również w trudniejszych sytuacjach.
- **Rozumienie perspektywy działu technicznego:** gdy zespół IT omawia z działem technicznym założenia i procesy, Łukasz rozumie nie tylko punkt widzenia programisty, ale też perspektywę działu, bo sam przez lata pracował jako inżynier. Dzięki temu obu stronom łatwiej się porozumieć, a system lepiej odpowiada na rzeczywiste potrzeby działu.
- **Statystyka ze studiów:** znajomość statystyki z politechniki ułatwiła mu pracę nad modułem raportowym dla zarządu, gdzie dostarczał obliczenia i wzory do analizy danych.
- **Praca zespołowa:** jako lider zespołu montażowego koordynował pracę zespołu i szkolił nowych pracowników. Nauczyło go to pracy zespołowej, która w IT jest kluczowa.
