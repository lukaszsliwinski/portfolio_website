# Projekty własne (poza pracą zawodową)

## Asystent AI portfolio (ta strona) – główny projekt pokazowy
- **Co to jest:** asystent czatu w moim portfolio, który odpowiada na pytania rekruterów w moim imieniu, wyłącznie na podstawie przygotowanych przeze mnie materiałów.
- **Dlaczego go zbudowałem:**
  - żeby połączyć doświadczenie zawodowe w web developmencie z zainteresowaniem tworzeniem narzędzi AI,
  - żeby nauczyć się pracy z agentem kodowania AI przy projekcie tworzonym od podstaw oraz poznać ograniczenia i zagrożenia takiego sposobu pracy,
  - żeby mieć projekt nie tyle trudny technicznie, co ciekawy, pokazowy i wpisujący się w bieżące trendy.
- **Jak pracowałem z agentem AI:** większość kodu napisał agent. To była świadoma decyzja, bo chciałem sprawdzić możliwości tego typu narzędzia. Moją rolą było zlecanie mu zadań i weryfikowanie wyników.
- **Czego się nauczyłem:**
  - agent bardzo często proponował zbyt skomplikowane rozwiązania prostych zadań, więc trzeba pilnować, żeby kod pozostał prosty,
  - pracą agenta dużo łatwiej zarządzać, zlecając więcej mniejszych zadań niż mniej dużych.
- **Co powstało:** zbudowałem i wdrożyłem cały produkt sam, bez zespołu:
  - frontend w Next.js, React, TypeScript i Tailwind CSS, z animacjami Motion i tłem w Three.js,
  - integracja z Google Gemini po stronie serwera, z odpowiedziami przesyłanymi strumieniowo,
  - walidacja żądań, limit wiadomości na adres IP i reguły w prompcie systemowym chroniące przed prompt injection,
  - logi z automatycznym usuwaniem po 90 dniach oraz polityka prywatności,
  - testy jednostkowe w Vitest,
  - wdrożenie w Dockerze na własnym serwerze VPS, za Traefikiem z HTTPS.
- **Kod:** https://github.com/lukaszsliwinski/portfolio_website

## Strona muzyczna
- **Co to jest:** oficjalna strona mojego solowego projektu muzycznego.
- **Co zrobiłem:** zbudowałem całą stronę samodzielnie, od początku do końca: od koncepcji, przez implementację i treści, po wdrożenie produkcyjne.
  - interfejs bez bibliotek komponentów UI: linki w kształcie kostek gitarowych zbudowane w czystym CSS,
  - przewijanie między sekcjami z własną animacją,
  - główne treści oddzielone od komponentów i zebrane w jednym pliku, dzięki czemu łatwo je edytować,
  - responsywność, m.in. osobne zdjęcie w tle na urządzeniach mobilnych.
- **Technologie:**
  - frontend: Next.js 16 (App Router, statyczny prerendering), React 19, TypeScript, Tailwind CSS 4 (motyw oparty na zmiennych CSS), Motion (animacja intro i animacje przy przewijaniu), osadzony odtwarzacz SoundCloud,
  - wdrożenie: Docker (budowanie wieloetapowe, tryb standalone Next.js, kontener bez uprawnień roota) i Traefik (reverse proxy, certyfikat TLS, nagłówek HSTS).
- **Kod:** https://github.com/lukaszsliwinski/music_website
- **Strona:** https://lukaszsliwinski.pl

## Strona biura rachunkowego Podatnik
- **Co to jest:** strona internetowa biura rachunkowego prowadzonego przez moją mamę.
- **Co zrobiłem:** zbudowałem całą stronę samodzielnie, od początku do końca: od koncepcji, przez implementację, po wdrożenie produkcyjne.
  - interfejs bez bibliotek komponentów UI: sekwencyjna animacja wejściowa, galeria zdjęć rozwijana po najechaniu kursorem i animowane liczniki zbudowane od podstaw,
  - przygotowanie pod lokalne SEO: semantyczna struktura nagłówków, kanoniczny URL i wartości liczników obecne już w HTML renderowanym po stronie serwera,
  - mapa Google ładowana dopiero po kliknięciu, żeby dane odwiedzających nie trafiały do Google bez ich zgody,
  - pełna responsywność.
- **Technologie:**
  - frontend: Next.js 15 (Pages Router, statyczny prerendering), React 19, TypeScript, Tailwind CSS 4 (motyw oparty na zmiennych CSS), Motion (sekwencyjna animacja intro i animacje przy przewijaniu), Font Awesome, Google Maps Embed,
  - wdrożenie: Docker (budowanie wieloetapowe, tryb standalone Next.js, kontener bez uprawnień roota) i Traefik (reverse proxy, certyfikat TLS, nagłówek HSTS).
- **Kod:** https://github.com/lukaszsliwinski/podatnik_website
- **Strona:** https://podatnik-chorzow.pl

## Strona ślubna
- **Co to jest:** wielojęzyczna strona stworzona na ślub moich znajomych, ze szczegółami wydarzenia i praktycznymi informacjami o Polsce dla gości z zagranicy.
- **Co zrobiłem:** zbudowałem całą stronę samodzielnie, od początku do końca: od koncepcji, przez implementację, po wdrożenie produkcyjne.
  - oprawa wizualna spójna z drukowanymi zaproszeniami ślubnymi, interfejs bez bibliotek komponentów UI,
  - strona w trzech językach: angielskim, niemieckim i polskim,
  - animowane intro i odliczanie na żywo do ceremonii,
  - mapa ładowana dopiero po kliknięciu, z myślą o prywatności odwiedzających.
- **Wersja pokazowa:** strona pod linkiem różni się od oryginału, który przygotowałem dla pary młodej i na który goście trafiali przez kod QR z zaproszeń. W wersji pokazowej zmieniłem imiona i dane osobowe, a zdjęcia zastąpiłem przykładowymi z https://pixabay.com (licencja Pixabay Content License).
- **Technologie:**
  - frontend: Next.js 16 (App Router, statyczny prerendering każdej wersji językowej), React 19, TypeScript, next-intl (tłumaczenia z obsługą form liczby mnogiej), Tailwind CSS 4 (motyw oparty na zmiennych CSS), Motion (animacja intro i animacje przy przewijaniu), Google Maps Embed,
  - wdrożenie: Docker (budowanie wieloetapowe, tryb standalone Next.js, kontener bez uprawnień roota) i Traefik (reverse proxy, certyfikat TLS, nagłówek HSTS).
- **Kod:** https://github.com/lukaszsliwinski/wedding_website
- **Strona:** https://wedding.lukaszsliwinski.pl

## Market Predictor
- **Co to jest:** badawczy projekt machine learning: sprawdzam, czy na podstawie dziennych notowań SPY (S&P 500) i indeksu VIX da się przewidzieć, czy kolejna sesja będzie kontynuacją kierunku poprzedniej, czy jego odwróceniem. Model miał wspierać day trading.
- **Co zrobiłem:**
  - pobieranie danych z yfinance i ich przetwarzanie w pandas, NumPy i TA-Lib,
  - zmiana celu predykcji ze wzrostu lub spadku na kontynuację lub odwrócenie ruchu, co poprawiło wyniki,
  - wybór interwału dziennego zamiast godzinowego, bo krótsze interwały niosą więcej szumu,
  - porównanie modeli: sieć CNN + LSTM w PyTorch miała za mało danych, żeby uzyskać przewagę, a LightGBM się przeuczał. Finalnie wybrałem regresję logistyczną w scikit-learn, z doborem cech i regularyzacji na osobnym zbiorze walidacyjnym,
  - ocena chronologiczna (trening, walidacja, backtest na ostatnich dwóch latach) w porównaniu ze stałą predykcją i strategią „always long”,
  - walk-forward: cały proces powtórzony 8 razy na przesuwanych 12-letnich oknach czasowych.
- **Uproszczenia:** model nie uwzględnia kosztów transakcyjnych ani luki na otwarciu.
- **Wnioski:**
  - krótszy okres danych poprawił wyniki, bo starsze wzorce mogą już nie obowiązywać na obecnym rynku,
  - wyniki między oknami czasowymi nie były powtarzalne, ale model zyskywał przewagę w okresach dużej zmienności, zwłaszcza podczas krachów,
  - ostatecznie model nie daje stabilnej przewagi nad strategią „always long”: przewaga jest niewielka i zależna od okresu, zbyt mała, żeby machine learning zastąpił klasyczny proces decyzyjny oparty na analizie technicznej i fundamentalnej.
- **Technologie:** Python 3.12, Jupyter Notebook, yfinance, pandas, NumPy, TA-Lib, PyTorch, scikit-learn, LightGBM, matplotlib.
- **Kod:** https://github.com/lukaszsliwinski/market_predictor
