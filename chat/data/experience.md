# Doświadczenie zawodowe w IT

Zawodowo pracuję jako programista od lipca 2022.

## Frontend Developer | Ecco Rail
*lipiec 2022 – obecnie*

### Firma i moja rola
- Ecco Rail to kolejowy przewoźnik towarowy działający w Polsce i innych krajach Europy.
- Firma ma dwa systemy wewnętrzne: główny system klasy ERP oraz aplikację dla maszynistów.
- Jestem jedynym frontend developerem w czteroosobowym zespole IT, obok backend developera, project managera i DevOps engineera. Odpowiadam za frontend obu systemów.
- Projektuję architekturę frontendu i prowadzę frontend nowych modułów od koncepcji przez implementację do wersji produkcyjnej.
- Na bieżąco utrzymuję i rozwijam oba systemy: poprawiam błędy i dodaję nowe funkcje na podstawie zgłoszeń użytkowników. Projekty opisane niżej częściowo prowadziłem równolegle.
- Rozwój systemu ERP polega na stopniowej cyfryzacji kolejnych procesów w firmie, które wcześniej były prowadzone w arkuszach Excela lub na papierze. Dzięki temu dane z różnych działów są w jednym miejscu, co ułatwia szybki dostęp do nich i analizę w skali całej firmy, a nie tylko jednego działu. Każdy moduł powstaje we współpracy z pracownikami danego działu: od omówienia ich dotychczasowej pracy, przez testy na rzeczywistych danych, po poprawki na podstawie ich uwag.
- Wykonuję też proste zadania backendowe (dopisanie funkcji, wystawienie API) oraz zapytania do bazy danych (PHP / MySQL).

### Wewnętrzny system klasy ERP
- **Co to jest:** system używany przez pracowników i kadrę zarządzającą do obsługi procesów w całej firmie. Obejmuje m.in.: realizację przewozów na zlecenie klientów, dziennik dyspozytorski, planowanie i rozliczanie pracy maszynistów, utrzymanie techniczne taboru, warsztaty kolejowe, kadry i BHP oraz magazyn odzieży pracowniczej i wyposażenia maszynistów.
- **Technologie:**
  - frontend: nowsze części systemu w TypeScript i React, starsze w JavaScript, jQuery i Bootstrap,
  - backend: PHP, Laravel, MySQL.
- Poniżej opisuję moduły, przy których pracowałem od samego początku.

#### Projekt: Moduł utrzymania technicznego taboru
- **W skrócie:** zbudowałem cały frontend modułu, do którego dział utrzymania technicznego taboru przeniósł z arkuszy Excela i papieru swoją codzienną pracę: dokumentację techniczną, przeglądy, usterki, ewidencję wagonów oraz lokomotyw i przygotowywanie raportów do corocznych kontroli zewnętrznych.
- **Czas trwania:** ponad dwa lata.
- **Co zrobiłem:** odpowiadałem za cały frontend modułu. Najważniejsze elementy:
  - przygotowałem dashboardy oraz dziesiątki tabel odwzorowujących dotychczasowe arkusze Excela, z formularzami do wprowadzania danych,
  - zbudowałem obsługę usterek, śledzenie przebiegów lokomotyw oraz planowanie i ewidencję przeglądów okresowych,
  - stworzyłem kartę wagonu: osobny minimoduł z pełną dokumentacją, specyfikacją i historią wagonu,
  - zbudowałem zarządzanie stanem wagonów (przeznaczenie do jazdy, przeglądu lub naprawy), ich lokalizacją oraz przypisaniem do składu i lokomotywy,
  - zbudowałem dokumentację lokomotyw, w której każda lokomotywa działa jak mały magazyn komponentów mechanicznych, elektrycznych i pneumatycznych, a każdy komponent ma własną dokumentację i historię, m.in. tego, gdzie się znajdował,
  - przygotowałem generatory dokumentów PDF tworzonych na podstawie danych z systemu, np. dokumentacji technicznej po naprawie wagonu lub lokomotywy.
- **Wyzwania:** skala i złożoność modułu: dziesiątki powiązanych ze sobą widoków i rozbudowany model danych, jak lokomotywy z komponentami i historią każdego z nich. Przy takiej skali trudno było na etapie założeń przewidzieć wszystko: przez kolejne miesiące dochodziły nowe wymagania, co kilka razy wymusiło zmianę koncepcji.
- **Czego się nauczyłem:** to był mój pierwszy i zarazem największy projekt w pierwszej pracy jako programista. Nauczył mnie specyfiki pracy nad projektami programistycznymi na każdym etapie: od architektury, przez development, po testy i wdrożenie.

#### Projekt: Moduł raportowy dla zarządu
- **W skrócie:** zbudowałem frontend modułu raportowego, który zbiera dane ze wszystkich modułów systemu ERP i przedstawia je zarządowi w predefiniowanych tabelach, wykresach i heatmapach, z filtrami do zawężania danych i zakresu dat.
- **Czas trwania:** około pół roku.
- **Co zrobiłem:**
  - zaprojektowałem predefiniowane widoki raportów oraz filtry do pokazywania i ukrywania części danych i zawężania zakresu dat,
  - przygotowałem prezentację danych: tabele, heatmapy, podsumowania i wykresy, do których intensywnie korzystałem z biblioteki Chart.js,
  - wspierałem backend developera w części obliczeniowej: dostarczałem obliczenia i wzory potrzebne do wyciągnięcia z danych informacji, których potrzebował zarząd.
- **Wyzwania:** najwięcej pracy wymagało przemyślenie widoków i filtrów tak, żeby zarząd mógł w nich uzyskać każde zestawienie danych, jakiego w danej chwili potrzebuje.
- **Czego się nauczyłem:** ten moduł nauczył mnie pracy z danymi: ich analizy i prezentacji.

#### Projekt: Moduł kadrowy
- **W skrócie:** zbudowałem frontend modułu kadrowego z bazą pracowników (dane, stanowiska, szkolenia, uprawnienia) i systemem powiadomień o zbliżających się terminach, takich jak ważność szkoleń, koniec umowy czy badania okresowe.
- **Czas trwania:** około pół roku.
- **Co zrobiłem:**
  - przygotowałem prezentację danych pracowników w tabelach,
  - zbudowałem system powiadomień o zbliżających się terminach: końcu ważności szkoleń, końcu umowy, badaniach okresowych itp.
- **Wyzwania:** jak najwierniejsze odtworzenie dotychczasowego sposobu pracy w Excelu, do którego użytkownicy byli przyzwyczajeni.

#### Projekt: Moduł magazynowy (ubrania robocze i wyposażenie maszynistów)
- **W skrócie:** zbudowałem frontend modułu magazynowego, zintegrowanego z aplikacją dla maszynistów (potwierdzanie odbioru wyposażenia) oraz z API InPost (dostawa wyposażenia do wybranego paczkomatu).
- **Czas trwania:** około roku.
- **Co zrobiłem:** odpowiadałem za frontend modułu:
  - przygotowałem typową obsługę magazynu: ewidencję odzieży i wyposażenia, stany magazynowe, wydawanie pracownikom i przyjmowanie dostaw,
  - obsłużyłem dwie integracje, które wyróżniają ten moduł:
    - integracja między oboma systemami firmy: wydanie wyposażenia jest rejestrowane w systemie ERP, a maszynista potwierdza jego odbiór w aplikacji PWA. Oba systemy korzystają ze wspólnej bazy danych,
    - integracja z API InPost: pracownik może wybrać paczkomat, do którego zostanie dostarczone jego wyposażenie.

### Aplikacja PWA dla maszynistów
- **Co to jest:** aplikacja mobilna dla maszynistów (React PWA), którą rozwijam i utrzymuję. Maszyniści używają jej w codziennej pracy do:
  - pobierania rozkładów jazdy i odbierania komunikatów na szlaku,
  - zgłaszania usterek wykrytych w wagonach i lokomotywach, które trafiają do modułu utrzymania technicznego taboru w systemie ERP,
  - potwierdzania odbioru odzieży i wyposażenia wydanego w module magazynowym systemu ERP,
  - podglądu grafiku pracy i składania wniosków urlopowych.
- **Technologie:**
  - frontend: TypeScript, React 18, Tailwind CSS 4,
  - backend: PHP, Laravel.

#### Projekt: Migracja z jQuery do React
- **W skrócie:** przeprowadziłem migrację aplikacji dla maszynistów z monolitu jQuery/PHP do architektury, w której frontend w React komunikuje się z backendem przez REST API.
- **Czas trwania:** około półtora roku.
- **Cel migracji:** unowocześnienie aplikacji, poprawa wydajności i oddzielenie frontendu od backendu.
- **Co zrobiłem:** przepisałem frontend aplikacji na React. REST API zaprojektował backend developer, a część endpointów wykonałem sam na jego zlecenie. Po migracji backend obsługuje już tylko połączenie z bazą danych i z modułami wspólnymi z systemem ERP.
- **Wyzwania:** praca z kodem legacy bez dokumentacji.
- **Czego się nauczyłem:** przeprowadzania całego procesu migracji aplikacji do nowszych technologii.

#### Projekt: Integracja z API PKP PLK
- **W skrócie:** zbudowałem frontend integracji aplikacji dla maszynistów z zewnętrznym API PKP PLK: odbiór rozkładów jazdy i komunikatów na szlaku oraz przesyłanie potwierdzeń ich odbioru z powrotem do PKP PLK.
- **Czas trwania:** około pół roku.
- **Wyzwania:** przygotowanie aplikacji na błędy zwracane przez zewnętrzne API, na które nie mamy wpływu.
- **Czego się nauczyłem:** największą lekcją z tego projektu była praca z zewnętrznym API.

# Doświadczenie przed IT

Przed przejściem do IT przez ponad 7 lat pracowałem w produkcji i projektowaniu maszyn.

## Specjalista ds. dokumentacji | Biuro Badawczo-Wdrożeniowe sp. z o.o. (Nikelman Group)
*luty 2020 – czerwiec 2022*
- W praktyce realizowałem zlecenia konstruktorskie: projektowałem zespoły mechaniczne i części maszyn oraz tworzyłem ich dokumentację techniczną.
- Wychwytywałem błędy konstrukcyjne na produkcji i wprowadzałem poprawki.
- Prowadziłem obieg dokumentacji projektu w procesie produkcji i kontrolowałem jej jakość.

## Inżynier procesu | 3DGence
*grudzień 2017 – grudzień 2019*
- Opracowałem proces produkcyjny drukarek 3D i nadzorowałem jego przebieg.
- Analizowałem i optymalizowałem proces produkcyjny pod kątem czasu, jakości, produktywności, bezpieczeństwa i kosztów.
- Tworzyłem dokumentację produkcyjną: instrukcje, rysunki montażowe i karty technologiczne.
- Wdrażałem nowe projekty do produkcji.
- Szkoliłem pracowników montażu.

## Lider zespołu montażowego | 3DGence
*październik 2014 – listopad 2017*
- Koordynowałem pracę zespołu montażowego.
- Montowałem podzespoły mechaniczne i elektroniczne drukarek 3D.
- Szkoliłem pracowników montażu.

## Co z tego wynoszę do IT
- **Inżynierskie podejście do problemów:** wykształcenie techniczne i praca przy produkcji i projektowaniu maszyn nauczyły mnie analitycznego podejścia do problemów i zachowania spokoju również w trudniejszych sytuacjach.
- **Rozumienie perspektywy działu technicznego:** gdy omawiamy z działem technicznym założenia i procesy, rozumiem nie tylko punkt widzenia programisty, ale też ich perspektywę, bo sam przez lata pracowałem jako inżynier. Dzięki temu łatwiej nam się porozumieć, a system lepiej odpowiada na ich rzeczywiste potrzeby.
- **Statystyka ze studiów:** znajomość statystyki z politechniki ułatwiła mi pracę nad modułem raportowym dla zarządu, gdzie dostarczałem obliczenia i wzory do analizy danych.
- **Praca zespołowa:** jako lider zespołu montażowego koordynowałem pracę zespołu i szkoliłem nowych pracowników. Nauczyło mnie to pracy zespołowej, która w IT jest kluczowa.
