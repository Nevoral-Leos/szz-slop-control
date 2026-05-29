# Topic 52 Study Guide

- Otázka: Neuronové sítě: LBF, RBF, Hopfieldova síť, Boltzmannův stroj
- Primary agent: SZZ SFC Soft Computing
- Primary courses: SFC
- Support courses: SUR
- Generated from: studentské materiály + lokální mapy zdrojů v `context/`

## Zdrojové Odkazy

- Aktivní studentský soubor: [old-55--sfc-neuronove-site-klasicke-dopredne-site-boltzmannuv-stroj-konvolucni-site-ucen.md](/#/topic/52?file=context%2Fsfc-soft-computing%2Fincoming%2Fstudent-materials%2Fold-55--sfc-neuronove-site-klasicke-dopredne-site-boltzmannuv-stroj-konvolucni-site-ucen.md)
- Původní studentský zdroj: [SZZ – NISY.html](/#/topic/52?file=SZZ%20%E2%80%93%20NISY.html)
- Globální výběr studentských zdrojů: [student-source-selection.md](/#/topic/52?file=context%2Fshared%2Fincoming%2Fstudent-source-selection.md)
- Manifest studentských materiálů: [student-materials manifest](/#/topic/52?file=context%2Fshared%2Fincoming%2Fstudent-materials%2Fmanifest.md)

## Doplnění Z Lokálních Materiálů

- partial: Old SFC neural-net question spans current topics 52 and 53 but does not fully cover RNN topic 54.

### Lokální README Mapy

- Source map: [context/sfc-soft-computing/incoming/slides/README.md](/#/topic/52?file=context%2Fsfc-soft-computing%2Fincoming%2Fslides%2FREADME.md)
- Source map: [context/sur-recognition-vision/incoming/slides/README.md](/#/topic/52?file=context%2Fsur-recognition-vision%2Fincoming%2Fslides%2FREADME.md)

## Topic 52: LBF, RBF, Hopfield, Boltzmann

- [SFC-1.pdf](/#/topic/52?file=context%2Fsfc-soft-computing%2Fincoming%2Fslides%2FSFC-1.pdf): basic principles of artificial neural networks.
- [SFC-3.pdf](/#/topic/52?file=context%2Fsfc-soft-computing%2Fincoming%2Fslides%2FSFC-3.pdf): RBF/RCE networks, competitive networks, ART, Hopfield network, and Boltzmann machine.
- [SFC_24-25_merged.pdf](/#/topic/52?file=context%2Fsfc-soft-computing%2Fincoming%2Fslides%2FSFC_24-25_merged.pdf): merged deck; use as fallback or broad review.

## Support for SFC Topics 52-54

- [NN_CNN_SVM.pdf](/#/topic/52?file=context%2Fsur-recognition-vision%2Fincoming%2Fslides%2FNN_CNN_SVM.pdf): neural-network, CNN, and SVM comparisons.
- [POV-5.pdf](/#/topic/52?file=context%2Fsur-recognition-vision%2Fincoming%2Fslides%2FPOV-5.pdf): CNNs for computer vision.
- [POV_24-25_merged.pdf](/#/topic/52?file=context%2Fsur-recognition-vision%2Fincoming%2Fslides%2FPOV_24-25_merged.pdf): merged computer-vision deck; use as broad visual-recognition support.


## Studentská Kostra

### Studentská kostra: old-55

Jednovrstvé perceptronové či adalinové (adaptive linear neuron) sítě umí řešit pouze lineárně separovatelné úlohy, nevyřeší tedy ani jednoduchý XOR. Již dvouvrstvá síť však problém vyřeší.

Klasické dopředné neuronové sítě

Madaline sítě:

- Madaline I – Many adalines, má skokové binární aktivační funkce

- Madaline II – má skokové binární aktivační funkce

- Madaline III – má sigmoidové binární aktivační funkce

Síť BPN – Back Propagation Network

Klasická dopředná síť, ve které mají všechny neurony lineární bázové funkce a spojité aktivační funkce. Směr růstu každé funkce je určen jejím gradientem, stejně tak lze zjistit gradient chybové funkce při učení sítě. Základním přístupem k učení sítí BPN je pak minimalizace chyby E změnami vektoru vah ve směru záporného gradientu (Gradient Descent, GD).Přístup GD se dělí na:

- Dávkový přístup, Batch GD (BGD): změna vektoru vah se provádí až po zpracování všech vzorů trénovací množiny:

- Stochastický přístup, Stochastic GD (SGD): změna vektoru vah se provádí po zpracování každého jednotlivého vzoru z trénovací množiny:

- Mini-Batch GD (MBGD): změna vektoru vah se provádí po zpracování předem zvoleného počtu vzorů z trénovací množiny.

Pro všechny přístupy GD je společný následující postup:

- Z trénovací množiny se vybere prvek/dvojice vektorů .

- Vektor se přiloží na vstup sítě.

- Postupně (po vrstvách) se vypočítají výstupy jednotlivých neuronů (všechny neurony mají lineární bázové funkce a spojité aktivační funkce). Výstupní hodnoty poslední vrstvy představují aktuální odezvu sítě na daný vstupní vektor.

- Stanoví se chyba sítě

- Stanoví se gradient chyby (parciální derivace chyby podle jednotlivých vah).

- Stanoví se požadované změny vah.

Boltzmannův stroj (BM)

Hopfieldova síť je plně propojená rekurentní neuronová síť, ve které jsou vzájemné vazby symetrické. Je možné ji použít buď k auto-asociaci:

Síť se ve fázi trénování učí generovat výstup identický svému vstupu.

Používá se k úpravě vstupu na výstup odpovídající některému z trénovacích vzorků).

Boltzmannův stroj zvyšuje kapacitu Hopfieldovy neuronové sítě pro auto asociaci přidáním skrytých neuronů a současně řeší problém určení hodnot vah a prahů těchto skrytých neuronů. Při výpočtu se počítá s tím, že pravděpodobnosti rovnovážných stavů jsou v obou fázích učení stejné.

Fáze 1: pomocí algoritmu simulovaného žíhání se přepočítávají hodnoty pouze skrytých neuronů neuronů. Následně dojde k výpočtu pravděpodobností rovnovážných stavů.

Fáze 2: Výstup se nastaví roven vstupnímu vektoru, ale v průběhu výpočtu se hodnoty výstupních neuronů mění. Výstupy se vypočítají pomocí simulovaného žíhání, pak dojde k výpočtu pravděpodobností rovnovážných stavů a podle nich k úpravě vah neuronů. Toto se opakuje pokud dochází ke změně vah.

Existuje varianta Omezený BM:

Neurony rozděleny do dvou vrstev, v rámci vrstev nejsou mezi neurony vazby. Učení sítě je proto výrazně jednodušší a především rychlejší (odpadá použití algoritmu simulovaného žíhání).

RBM se používá pro přednastavování vah hlubokých neuronových sítí.

Vstup hluboké sítě se považuje za viditelnou vrstvu neuronů RBM a první vrstva hluboké sítě za skrytou vrstvu RBM. Pomocí algoritmu RBM se určí váhy neuronů, tj. váhy neuronů první vrstvy hluboké sítě. Tento krok se opakuje pro každou vrstvu.

BM a RBM:

![Image from original document](/api/files?path=context%2Fsfc-soft-computing%2Fincoming%2Fstudent-materials%2Fimages%2Fold-55-image-001.png)

![Image from original document](/api/files?path=context%2Fsfc-soft-computing%2Fincoming%2Fstudent-materials%2Fimages%2Fold-55-image-002.png)

Konvoluční neuronové sítě

Dopředné neuronové sítě, ve kterých se obvykle používají čtyři základní typy vrstev: - konvoluční vrstvy (Convolutional layers)

- aktivační vrstvy (Activation layers)

- seskupující vrstvy (Pooling/Subsampling layers)

- plně propojené vrstvy (Fully-connected layers)

Používají se především k rozpoznávání a klasifikaci obrázků a ke klasifikaci vět v textech

Operace konvoluce:

Nová jasová hodnota pixelu na pozici (u,v) se vypočítá z původních hodnot jasových funkcí tohoto pixelu a jeho sousedních pixelů v závislosti na hodnotách masky (též jádra nebo filtru). V praxi obvykle čtvercové masky s lichou délkou strany. Příklad pro masku 3x3:

![Image from original document](/api/files?path=context%2Fsfc-soft-computing%2Fincoming%2Fstudent-materials%2Fimages%2Fold-55-image-003.png)

Konvoluční vrstvy provádí operace konvoluce, se kterou souvisí dva parametry: Krok S (Stride - udává, zda se konvoluce provede pro každý pixel původního obrázku, nebo zda se budou pixely přeskakovat) a výplň P (Padding - udává jak provést kovoluci na okrajích obrázku, v praxi se přidává padding s hodnotami nula kolem původního obrázku.).

Aktivační vrstvy - masky v konvolučních vrstvách si lze snadno představit jako lineární aktivační funkce neuronů. Jednotlivé prvky aktivačních vrstev pak realizují nelineární aktivační funkce těchto neuronů. Nejčastěji se používá ReLU ReLU (Rectified Linear Units).

![Image from original document](/api/files?path=context%2Fsfc-soft-computing%2Fincoming%2Fstudent-materials%2Fimages%2Fold-55-image-004.png)

Seskupující vrstvy redukují rozměry obrazů. Obvykle se přitom používá buď vyhledávání maxim (max pooling), nebo průměrování (average pooling).

Plně propojené vrstvy představují standardní

dopřednou síť. Nové konvoluční sítě však téměř vždy

používají ve výstupní vrstvě jako aktivační funkci tzv.

softmax funkci, která vnitřní potenciály neuronů výstupní

vrstvy transformuje na reálné výstupní hodnoty neuronů

výstupní vrstvy z rozsahu 0,1 a navíc takové, že jejich

součet dává hodnotu 1.

Odezvy konvolučních neuronových sítí (odezvou se myslí výstup vygenerovaný z nějakého vstupu):

![Image from original document](/api/files?path=context%2Fsfc-soft-computing%2Fincoming%2Fstudent-materials%2Fimages%2Fold-55-image-005.png)

Učení:

1. Přiložte na vstup obrázek z trénovací množiny

2. Vypočtěte odezvu sítě – postupujte vrstvu po vrstvě podle předcházejících snímků 3. Vypočtěte chybu odezvy E = 0.5*∑(dj – oj)2, kde dj je pož. hodnota a oj skutečná na výstupu j-tého neuronu ve výstupní vrstvě.

4. Pomocí metody backpropagation propagujte tuto chybu k nižším vrstvám a počítejte požadované změny vah

5. Opakujte od bodu 1 pro celou trénovací množinu

Výpočet změn vah se provádí pomocí backpropagation (obvykle metodou SGD nebo MBGD): - v plně propojených vrstvách je postup zcela stejný, jako u BPN

- Váhy neuronů seskupujících vrstev jsou pevné

- V aktivačních vrstvách se postupuje opět standardně jako u BPN, v případě ReLU je derivace buď jedna (pro kladné vstupní hodnoty), nebo nula (pro záporné vstupní hodnoty)
- V konvolučních vrstvách se pro každý filtr vypočítá průměr požadovaných vah (pro každý vstup filtru přirozeně zvlášť) a o tento průměr se příslušné váhy upraví.

Aplikace - klasifikace, segmentace, generování obrazu...
