# Selected Student SZZ Source: Distribuovaný konsensus, broadcast, vzájemné vyloučení a MPI

- Current topic mapping: 25: Distribuovaný konsensus, broadcast, vzájemné vyloučení a MPI
- Primary agent: szz-prl-parallel-distributed
- Selected source: `context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf`, PDF section(s) 59
- Replaced source: old student HTML split file `old-43--prl-distribuovane-a-paralelni-algoritmy-predavani-zprav-a-knihovny-pro-paralelni.md` from `SZZ – NISY.html`
- Selection result: PDF kept because it is more detailed for this mapped SZZ context (1325 words vs 719 words in the previous split).
- Scope note: this PDF comes from a different specialization, so use it as general/student context and prefer local course materials for specialization-specific wording.

## Selected Text

### 59. Distribuované a paralelní algoritmy - předávání zpráv a knihovny pro paralelní zpracování (MPI).

### Existují dvě základní primitiva pro předávání zpráv

- Dvoubodová (Párová) komunikace
      - send(channel, msg)
      - receive(channel, msg)
- Kolektivní komunikace
      - broadcast (vícenásobný send po více komunikačních kanálech)
      - reduce (vícenásobný příjem s provedením operace)

### Podle komunikačního kanálu (použití bufferů) rozdělujeme operace na

- Asynchronní kanál
      - neomezená kapacita
      - operace send je neblokující, tj. operace typu send nezastaví činnost procesu do přijetí
        zprávy adresátem
      - zamezí uváznutí z důvodu nesprávného použití blokujících komunikačních primitiv
      - složitější implementace
      - příklad: e-mail

- Synchronní kanál
    - omezená kapacita X nulová kapacita
    - send může být blokující
    - Podle počtu příjemců dělíme operace na:
      - jeden příjemce - kanál
      - více příjemců - mailbox

Systémy pro tvorbu paralelních programů zahrnují systémy založené na komunikaci pomocí sdílené
paměti (openMP, PVM), a systémy založené na předávání zpráv (MPI).

PVM je distribuovaný operační systém. PVM běží jako démon na různých pracovních stanicích a
abstrahuje je do jednoho operačního systému. PVM umožňuje dynamickou správu procesů a prostředků a
automatické zotavování se z chyb.

### Message Passing Interface (MPI)

MPI je knihovna pro tvorbu paralelních programů založený na předávání zpráv. Od novější verze MPI 3
je možné komunikovat i pomocí sdílené paměti. MPI podporuje paralelismus na úrovní procesorů,
později i na úrovni vláken. MPI je portabilní (spustitelný na více hostitelských OS), heterogenní
(použitelná pro více architektur procesorů). Implementována primárně pro C++ a Fortran, ale i další.
Odstiňuje HW od uživatele poskytováním rozhraní s knihovními funkcemi pro realizaci paralelních
operací. Umožňuje komunikaci v modelech dvoubodových (P2P, Send/Receive) a kolektivních
(Broadcast/Reduce).

MPI předdefinovává datové typy dat k předávaní ve zprávách (MPI_BYTE, MPI_CHAR, MPI_INT, MPI_DOUBLE,
MPI_CHARACTER, MPI_COMPLEX, …), čímž odstiňuje reprezentaci datových typů v konkrétním programovém
prostředí (PASCAL vs. C++ aj.). Případně je možné si vytvořit i vlastní datové typy.

### Knihovní funkce

Práce s MPI musí být ohraničena funkcemi pro inicializaci a finalizaci paralelní práce. MPI_Init
(&argc, &argv); // <parallel code>. MPI_Finalize(); Paralelní kód mezi těmito funkcemi už poběží na
všech procesech. Omezení pro běh jen na některém z procesů pomocí zjištění vlastního ID procesu a
kontroly na konkrétní ID:

if (mytid == 3) { // <parallel code for process 3>. }

### Komunikátor

Komunikátor definuje kontext předávání zpráv. Jedná se o abstrakci skupiny procesů. Pouze procesy
uvnitř komunikátoru mohou spolu komunikovat. Proces může komunikovat s jedním nebo více procesy v
rámci komunikátoru.

Komunikátory lze vytvářet vlastní, pro část procesů původního komunikátoru.

Intrakomunikátor zahrnuje navzájem komunikující procesy. Interkomunikátor zahrnuje dvě skupiny
procesů, které spolu mohou navzájem komunikovat (pro použití u kolektivních operací).

Konstanta MPI_COMM_WORLD zahrnuje všechny procesy aplikace. Za běhu lze zjistit, kolik zahrnuje
komunikátor procesů a který z procesů v rámci komunikátoru je daný proces (který operaci vykonává).
MPI_Comm_size(MPI_COMM_WORLD, &size) // Počet procesů. MPI_Comm_rank(MPI_COMM_WORLD, &mytid) // Mé
TID.

Komunikátor může být zdvojen (duplikován), vytvořen odstraněním některých procesů z existujícího
komunikátoru, nebo vytvořen jako podmnožina skupin procesů z existujícího komunikátoru. Příklad:
Každý proces se před rozdělením obarví. To znamená, že si jednotlivé skupiny zvolí unikátní hodnotu
typu int, a tu přiřadí proměnné zvoleného jména (např int barva). Po provedení
MPI_Comm_split(komunikator, barva, rank, &novy_komunikator); jsou vytvořeny samostatné komunikátory
pro procesy stejných barev. Každý proces má uložen svůj nový komunikátor.

Je také možné použít uživatelem vytvořených značek (tag) pro jemnější řízení dosahu komunikace v
rámci daného kontextu vytvořeného komunikátorem. Intrakomunikátor využívá jednu značku,
interkomunikátor dvě (pro každou z obou skupin procesů jednu). Tagy není vhodné používat, pokud
hrozí, že v rámci jednoho procesu může dojít k použití stejné značky pro různé komunikace. Naopak
tagy jsou výhodné v případě, kdy neznáme rank příjemce (např. při duplikování komunikátorů, kdy
dochází k přeuspořádání procesů a změně jejich ranků). Práce s komunikátorem zabere čas, vytvoření
nového komunikátoru konzumuje více prostředků, než označení zprávy značkou.

Je možné spustit nové procesy pomocí MPI_Comm_Spawn. Lze vytvořit interkomunikátor mezi skupinou již
běžících procesů a skupinou procesů, které budou spuštěny. Příkaz je kolektivní a blokující, dokud
všechny potomkovské procesy neprovedou inicializaci.

Máme skupiny procesů v komunikátorech. Tyto skupiny lze propojit Interkomunikátorem tak, že každá
skupina pasuje jeden ze svých procesů za ‘lídra’ pro interkomunikaci a vytvoří interkomunikátor
příkazem int MPI_Intercomm_create(lokální intrakomunikátor, pověřený lídr, partnerský
intrakomunikátor, lídr partnerské skupiny, tag, &výsledný interkomunikátor).

### Dvoubodová komunikace

Pro dvoubodový kooperativní spoj (Point-to-point, P2P) zasílají zprávu komunikační primitiva typu
Send a přijímají ji operace typu Receive.Nekooperativní komunikace probíhá uložením dat do paměti a
následným výběrem dat z paměti (jednostranné operace Put a Get).

Informace pro komunikaci tvoří: příjemnce, odesilatel, data (adresa, datový typ, počet), komunikátor
a značka.

### Synchronní komunikace

### MPI_Ssend, MPI_Srecv

- Operace jsou blokující, dokud nejsou dokončeny obě z nich.

### Asynchronní komunikace

### Blokující MPI_Send, MPI_Recv

- Operace je ukončena, pokud je buffer použitý ke komunikaci bezpečně k dispozici.
- int MPI_Recv(void *buf, int count, MPI_Datatype datatype, int source, int tag,

### MPI_Comm comm, MPI_Status *status)

    - Přijímají se data do vyrovnávací paměti (bufferu) daného typu a daného počtu
    - A to jen od odesilatele uvedeného pozicí v komunikátoru a odpovídající značce (pomocí
      komunikátoru a značek oddělujeme a abstrahujeme kontext komunikace)
- int MPI_Send(const void *buf, int count, MPI_Datatype datatype, int dest, int tag,

### MPI_Comm comm)

    - Zasílají se data z vyrovnávací paměti (bufferu) daného typu a daného počtu
    - Příjemce je uveden pozicí (rankem) v komunikátoru
    - Zpráva může být opatřena značkou
- Stav (v tomto případě po ukončení) komunikace lze vyčíst ze struktury status
- Výstupem je kód signalizující úspěch, nebo důvod neúspěchu operace

### Neblokující MPI_Isend, MPI_Irecv

- Operace zahájí zpracování komunikace a je ukončena.
- int MPI_Isend(const void *buf, int count, MPI_Datatype datatype, int dest, int tag,

### MPI_Comm comm, MPI_Request *request)

    - Položka Request identifikuje komunikaci zahájenou touto operací.
- int MPI_IRecv(void *buf, int count, MPI_Datatype datatype, int source, int tag,

### MPI_Comm comm, MPI_Status *status)

- Po zahájení asynchronní komunikace mohou procesy přizpůsobit svůj běh jejímu průběhu pomocí
  operací Wait a Test.
    - int MPI_Wait(MPI_Request *request, MPI_Status *status);

      - Operace čekání na zprávu.
      - Pozastaví činnost, než je komunikace dokončena a naplní status podle výsledku komunikace.
    - int MPI_Test( MPI_Request *request, int *flag, MPI_Status *status);
      - Testování stavu neblokuje činnost procesu, pouze naplní status podle výsledku komunikace.
    - Operace čekání mohou být použity ve formě, kdy čekají na ukončení skupiny asynchronních
      operacích, daných v poli ‘reqestů’. Mohou také čekat na ukončení jen jedné takové operace z
      uvedených
      - MPI_Waitall(count, array_of_requests, array_of_statuses)
      - MPI_Waitany(count, array_of_requests, &index, &status)
      - MPI_Waitsome(count, array_of_requests, array_of indices, array_of_statuses)

### Kolektivní komunikace

Kolektivní operace jsou blokující, dokud je neprovedou všechny procesy v uvedeném komunikátoru.
Stejně jako u P2P operacím je výstupem úspěch/neúspěch operace. Broadcast/Reduce model je
alternativou pro P2P Send/Receive.
- int MPI_Bcast( void *buffer, int count, MPI_Datatype datatype, int root, MPI_Comm comm )
      - Broadcast: kromě dat a obálky je třeba znát proces, který vysílá, tj. předá data všem
        ostatním procesům v komunikátoru.
- int MPI_Reduce(const void *sendbuf, void *recvbuf, int count, MPI_Datatype datatype,

### MPI_Op op, int root, MPI_Comm comm)

      - Reduce: uvedený proces provede redukci uvedenou operací nad daty – prvky z každého procesu v
        komunikátoru.
      - Operace pro redukci: MPI_MAX maximum, MPI_MIN minimum, MPI_SUM sum, MPI_PROD product,
        MPI_LAND logical and, MPI_BAND bit-wise and, MPI_LOR logical or, MPI_BOR bit-wise or,
        MPI_LXOR logical xor, MPI_BXOR bit-wise xor, MPI_MAXLOC max value and location, MPI_MINLOC
        min value and location, …
      - Je možné definovat vlastní uživatelskou operaci pro redukci.

- Gather
    - Data jsou sesbírána a seřazena do posloupnosti ze všech procesů v komunikátoru do kořenového
      procesu.
- Scatter
    - Data z kořenového procesu jsou rozprostřena mezi ostatní procesy v komunikátoru
- Alltoall
    - Všechny procesy v komunikátoru rozprostřou svá data navzájem mezi sebou.
- Scan
    - Provede operaci Scan, každý proces dostane svoji hodnotu podle uspořádání v komunikátoru.
- Varianty většiny těchto operací toAll (výsledek je distribuován všem procesům), I (asynchronní), V
  (pro Gather, Scatter, proměnná délka distribuovaných dat u každého z procesů).

Neblokující operace, stejně jako asynchronní P2P komunikace, je provedena bez dalšího čekání.
- MPI_IBCAST(buffer, count, datatype, root, comm, request)
- MPI_IREDUCE(sendbuf, recvbuf, count, datatype, op, root, comm, request)
    - Request identifikuje započatou operaci.
    - Pro řízení běhu na základě kolektivního dokončení těchto operací se opět používají Wait a
      Test.
- bariéra
    - Bariéra je synchronizační mechanismus, který je založen na tom, že všechny procesy / část
      procesů musí tuto operaci provést, než mohou pokračovat.
    - Operace pracuje pouze s jediným parametrem (komunikátorem).

    - Dokonce i bariéra má svojí neblokující verzi: int MPI_IBARRIER(comm, request).
