# Topic 03 Study Guide

- Otázka: Datový paralelismus SIMD a SIMT, jejich HW implementace a SW podpora na CPU a GPU
- Primary agent: SZZ AVS Architecture
- Primary courses: AVS
- Support courses: PRL, POV(a)
- Generated from: studentské materiály + lokální mapy zdrojů v `context/`

## Zdrojové Odkazy

- Aktivní studentský soubor: [old-34--avs-datovy-paralelismus-simd-hw-implementace-a-sw-podpora.md](/#/topic/3?file=context%2Favs-hpc-architecture%2Fincoming%2Fstudent-materials%2Fold-34--avs-datovy-paralelismus-simd-hw-implementace-a-sw-podpora.md)
- Původní studentský zdroj: [context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf](/#/topic/3?file=context%2Fshared%2Fincoming%2Fstudent-sources%2Favs_sui_upa_flp_msp_prl_tin-1.pdf)
- Globální výběr studentských zdrojů: [student-source-selection.md](/#/topic/3?file=context%2Fshared%2Fincoming%2Fstudent-source-selection.md)
- Manifest studentských materiálů: [student-materials manifest](/#/topic/3?file=context%2Fshared%2Fincoming%2Fstudent-materials%2Fmanifest.md)

## Doplnění Z Lokálních Materiálů

- exact: Old SIMD question maps to current topic 3; current wording also mentions SIMT/GPU.

### Lokální README Mapy

- Source map: [context/avs-hpc-architecture/incoming/slides/README.md](/#/topic/3?file=context%2Favs-hpc-architecture%2Fincoming%2Fslides%2FREADME.md)

## Topic 3: SIMD, SIMT, CPU/GPU Support

- [AVS_05.pdf](/#/topic/3?file=context%2Favs-hpc-architecture%2Fincoming%2Fslides%2FAVS_05.pdf): SIMD data parallelism.
- [AVS_06.pdf](/#/topic/3?file=context%2Favs-hpc-architecture%2Fincoming%2Fslides%2FAVS_06.pdf): thread-level parallelism and x86 processor examples.
- [AVS_13.pdf](/#/topic/3?file=context%2Favs-hpc-architecture%2Fincoming%2Fslides%2FAVS_13.pdf): general-purpose GPU accelerators and SIMT framing.


## Studentská Kostra

### Studentská kostra: old-34

### 3. Datový paralelismus SIMD, HW implementace a SW podpora.

V praxi sa vyskytuje rada výpočetných (pod)problémov, ktoré potrebujú vykonať rovnakú (nezávislú)
transformáciu pre množinu prvkov = dátový paralelizmus. Pragmatický prístup výrobcov HW adresuje
práve túto spoločnú vlastnosť výpočtov (rovnaká transformácia N prvkov) na dosiahnutie vyššieho
výkonu (throughput), a to replikáciou funkčných jednotiek. Keďže operácia nad prvkami je rovnaká,
netreba aby sa replikovali plnohodnotné procesory, ktoré obsahujú vlastnú riadiacu jednotku. Pridané
procesory sú riadené jednou jednotkou, a teda dochádza k úspore miesta na čipe, resp. ceny.
Zdieľanie riadiacej jednotky znamená, že všetky procesory pracujú synchrónne a v danom čase
vykonávajú tú istú inštrukciu - a teda sa takéto architektúra označuje Single Instruction, Multiple
Data (SIMD).

### Silné stránky

  - spracovanie vektorov, matíc, tenzorov

### Slabé stránky

  - Transformácie, ktoré obsahujú veľa podmienok

### Typy paralelizmu v CPU - kde sa zaraďuje SIMD?

1. Funkčný paralelizmus - rôzne inštrukcie používajú rôzne časti CPU, a preto je ich možné vykonať
   paralelne (za predpokladu, že medzi nimi nie sú dátové závislosti). Príkladom sú superskalárne
   procesory (pararelizmus je riadený HW - OoO), a procesory VLIW (Very long instruction word;
   paralelizmus je riadený kompilátorom)
2. Dátový paralelizmus a. V čase - zreťazené spracovanie b. V priestoru - replikácia funkčných
   jednotiek (SIMD) c. V oboch dimenziách (paralelná vektorové linky, prípadne SIMT - Single
   Instruction

### Multiple Threads)

### SIMD Architektúry

- Obsahujú veľký počet výpočetných jednotiek (processing units PE) a jednu riadiaci jednotku
- Počet PE na CPU a GPU je v rozsahu 4-32
- pri návrhu SIMD architektúry je potreba riešiť dilema ako moc zložité budú PE (čo všetko budú
  vedieť spočítať). Čím zložitejšie, tým viac miesta zaberú a tým menej sa ich na plochu o daných
  rozmerov zmestí.
    - Typicky umožňujú veľký počet jednotiek, ktoré umožňujú základné výpočty (ADD, SUB, CMP, ...) a
      malý počet jednotiek pre náročnejšie operácie (DIV, SIN, SQRT, …)

- Typicky realizácie týchto architektúr vystupujú v úlohe koprocesorov (GPU, AVX), prípadne HW
  akcelerátorov – ich použitie ako general purpose CPU by bolo problematické, keďže pre niektoré
  druhy výpočtov sú pomalé.

### SIMD so zdieľanou pamäťou

- Každý PE má rovnaký prístup k pamäťovým modulom, ktorý prebieha prostredníctvom dynamickej
  prepojovaciej siete (napr. crossbar - krížový prepínač)
- Komunikácie medzi PE prebieha cez zdieľanú pamäť
- Príklady realizácie: AVX jednotky v CPU, SM procesory v GPU

### SIMD s distribuovanou pamäťou

- Každý PE má vlastný pamäťový modul - výpočty vykonáva nad lokálnymi dátami (dáta sú blízko pri PE
  = rýchlosť prístupu)
- Komunikácia s ostatnými PE prebieha cez statickú prepojovaciu sieť (mriežka/torus a pod.)
- Príklady realizácie: IBM Cell v Sony playstation

Orientácia v SIMD v moderných CPU - inštrukčné sady
- X86
    - SSE (SIMD Streaming Extensions! - 128b registre. Pôvodne 4x single precision float, s
      neskoršími vydaniami (SSE2, SSE3, …) sa pridáva možnosť interpretácií: register = 2x double |
      16x byte | 4x 32 bit integer | …
    - AVX - rozširuje šírku registra na 256b
    - AVX512 - rozširuje šírku registra na 512b
- ARM
    - ARM Neon - inštrukčná sada kombinujúca 64b a 128b operácie

### SW podpora

### Ako môžem použiť SIMD na urýchlenie výpočtu?

- Vektorizované knižnice

- Automatická vektorizace kompilátorem (je nutné uistiť sa, že kompilátor bol schopný kód
  automaticky vektorizovať)
- Pragma hinty kompilátoru: #pragma omp simd for (int i = 0; i < K; ++i) { a[i] = 2*a[i] + b[i]; }
- Vektorové intrinsic funkcie:
    - Hlavičkový súbor, ktorý pridáva C funkcie, ktoré sa svojím menom podobajú assembleru (napr.
      __mm_add_ps). Tento hlavičkový súbor rovnako pridáva dátové typy, ktoré odrážajú SIMD registre
      (__m512).
- Asembler kód

### Automatická vektorizácia kompilátorom - čo dokáže vektorizovať?

- Smyčky, kde je známy a počas iterácie nemenný počet iterácií
- Smyčky s jedným vstupom a výstupom
- Smyčky, ktoré neobsahujú zložité vetvenie. Jednoduché podmienky je možné vektorizovať s využitím
  maskovania, napr. v nasledujúcom kóde sa vyhodnotí podmienka pre celý SIMD register obsahujúci
  napr. 8 float čísiel pričom výsledok je binárna maska, ktorá hovorí, či táto podmienka platí alebo
  pre daný element registra. Následne sa táto maska použije a do elementov, ktoré ju spĺňajú sa
  presunie výsledok then vetvy, a do časti ktoré ju nespĺňajú sa presunie výsledok else vetvy. for
  (int i = 0; i < length; i++) { if (s >= 0) x[i] = b[i] * b[i] – 4 * a[i] * c[i]; else x[i] = 0.; }
- Iba najvnútornejšie smyčky
- Smyčky bez volania funkcií až na intrinsic matematiku, inline funkcie, OMP SIMD funkcie…

### Automatická vektorizácia kompilátorom - kde zlyháva?

- Nejednotkový rozostup - je nutné, aby elementy boli za sebou v pamäti s konštantným rozostupom. Ak
  je rozostup >1, je možné použiť inštrukcie gather/scatter (typicky obsahujúce penalizáciu).
- Nezarovnané štruktúry
- Dátové závislosti medzi iteráciami
- Pointer aliasing - je nutné testovať za chodu, či sa použite pamäťové lokality môžu prekrývať

### Zarovnanie pamäte

- Zlé zarovnanie pamäte je jeden z hlavných dôvodov zlého výkonu. Kompilátor preto vkladá do kódu
  test na zarovnanie, a pokiaľ nie je spracovávané pole korektne zarovnané je vygenerovaný peal,
  body, reminder - body obsahuje vektorizovaný výpočet na

zarovnanej pamäti, peal obsahuje nevektorizovaný kód spracúvajúci časť poľa pred zarovnanou časťou,
obdobne reminder je nevektorizovaný kód spracúvajúci časť za zarovnanou časťou.
- Pre predídenie generovania nevektorizovaných častí (peal, reminder) je nutné explicitne deklarovať
  zarovnanie, a to pri:
  - Alokácii dát (použiť napr. aligned_alloc namiesto malloc)
  - Deklarácii nového ukazateľa
  - Deklarácii novej funkcie ktorej parameter je ukazateľ
