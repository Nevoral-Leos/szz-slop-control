# Topic 08 Study Guide

- Otázka: Neuronové sítě a jejich trénování
- Primary agent: SZZ SUI AI ML
- Primary courses: SUI
- Support courses: SFC, SUR
- Generated from: studentské materiály + lokální mapy zdrojů v `context/`

## Zdrojové Odkazy

- Aktivní studentský soubor: [old-03--sui-neuronove-site-a-jejich-trenovani-metoda-gradientniho-sestupu-ucelova-loss-f.md](/#/topic/8?file=context%2Fsui-ai-ml%2Fincoming%2Fstudent-materials%2Fold-03--sui-neuronove-site-a-jejich-trenovani-metoda-gradientniho-sestupu-ucelova-loss-f.md)
- Původní studentský zdroj: [context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf](/#/topic/8?file=context%2Fshared%2Fincoming%2Fstudent-sources%2Favs_sui_upa_flp_msp_prl_tin-1.pdf)
- Globální výběr studentských zdrojů: [student-source-selection.md](/#/topic/8?file=context%2Fshared%2Fincoming%2Fstudent-source-selection.md)
- Manifest studentských materiálů: [student-materials manifest](/#/topic/8?file=context%2Fshared%2Fincoming%2Fstudent-materials%2Fmanifest.md)

## Doplnění Z Lokálních Materiálů

- exact: Old neural-network training question matches current topic 8.

### Lokální README Mapy

- Source map: [context/sui-ai-ml/incoming/slides/README.md](/#/topic/8?file=context%2Fsui-ai-ml%2Fincoming%2Fslides%2FREADME.md)
- Source map: [context/sur-recognition-vision/incoming/slides/README.md](/#/topic/8?file=context%2Fsur-recognition-vision%2Fincoming%2Fslides%2FREADME.md)

## Topic 8: Neural Networks and Training

- [SUI - Neural Networks.pdf](/#/topic/8?file=context%2Fsui-ai-ml%2Fincoming%2Fslides%2FSUI%20-%20Neural%20Networks.pdf): neural-network models, training, optimization, and practical issues.
- [SUI_BasicsInML.pdf](/#/topic/8?file=context%2Fsui-ai-ml%2Fincoming%2Fslides%2FSUI_BasicsInML.pdf): ML fundamentals needed before the neural-network details.

## Support for SUI Topics 6-9

- [SUR_uvod.pdf](/#/topic/8?file=context%2Fsur-recognition-vision%2Fincoming%2Fslides%2FSUR_uvod.pdf): recognition / machine-learning introduction.
- [bayesovska_teorie.pdf](/#/topic/8?file=context%2Fsur-recognition-vision%2Fincoming%2Fslides%2Fbayesovska_teorie.pdf): Bayesian decision theory.
- [lin_klasifikatory.pdf](/#/topic/8?file=context%2Fsur-recognition-vision%2Fincoming%2Fslides%2Flin_klasifikatory.pdf): linear classifiers.
- [NN_CNN_SVM.pdf](/#/topic/8?file=context%2Fsur-recognition-vision%2Fincoming%2Fslides%2FNN_CNN_SVM.pdf): neural networks, CNNs, and support vector machines.
- [EM-GMM.pdf](/#/topic/8?file=context%2Fsur-recognition-vision%2Fincoming%2Fslides%2FEM-GMM.pdf): EM-GMM intuition and mixture-model training.
- [statistical_models_for_automatic_speech_recognition (1).pdf](/#/topic/8?file=context%2Fsur-recognition-vision%2Fincoming%2Fslides%2Fstatistical_models_for_automatic_speech_recognition%20%281%29.pdf): statistical ASR models; use as sequence/probabilistic-model example.


## Studentská Kostra

### Studentská kostra: old-3

### 25. Neuronové sítě a jejich trénování (metoda gradientního sestupu, účelová (loss) funkce, výpočetní graf, aktivační funkce, zápis pomocí maticového násobení, ...).

(Sources: SUI, KNN přednášky a internet)

### Neuronová síť obecně

### Zobecněný popis neuronové sítě

Jedná se o komplexní a flexibilní funkci (i z hlediska matematické definice), která transformuje
vstupní data na výstupní veličiny - Pozor obojí musí být floaty kvůli tomu, aby šly derivovat.

### Základní vlastnosti (výhody) neuronové sítě

- Dá se přizpůsobit pro široký rozsah různých úloh (zpracování obrazu, přirozeného jazyka, …)
- Oproti ostatním metodám se neuronové sítě dobře škálují (více dat + větší model = lepší výsledky)
- S dostatečným množstvím trénovacích dat zvládne svou komplexitou aproximovat téměř jakoukoliv
  funkci (i když se jedná např. o transformaci fotografie na pravděpodobnost přítomnosti daného
  objektu v obraze apod.)

### Příklady typů neuronových sítí (detailněji v otázce 26 a 24)

  - Konvoluční sítě
  - Transformery
  - Logistická/lineární regrese

Základní ideou, ze které vychází koncept neuronových sítí je perceptron:

xi = vstupní data (jeden float) wi = parametr/váha (to, co se snažím učit/optimalizovat během
trénování)

Celá neuronová síť je potom změť těchto “neuronů” uspořádaných do vrstev jdoucích za sebou. Většinou
se jedná o specializované vrstvy s konkrétními názvy, ale nejobecnější koncept se nazývá MLP
(Multilayer Perceptron). MLP se skládá z více vrstev FC (dense/fully connected layer), kde každý
neuron vrstvy je spojen s každým neuronem předchozí vrstvy.

### Interpretace pomocí maticového násobení

### Vzorec pro výpočet výstupu jednoho neuronu jde reprezentovat jako maticové násobení

Když vezmeme v potaz celou jednu vrstvu neuronů (v obrázku jde o tu s označením Hidden), jedná se o
složení více matic (každá reprezentuje jeden neuron té jediné vrstvy). Toto složení matic je možné
složit do jedné velké matice.

(na obrázku je násobení vyznačené chybně opačně v rovnicové formě) Maticový zápis pro aplikaci jedné
vrstvy neuronové sítě je na obrázku výše. Kombinace faktu, že princip neuronových sítí spočívá v
aplikaci stejných operací nad velkým množstvím dat a že výpočet je realizovatelný maticovým
násobením, vede k vysoké efektivitě při využití výpočtů na GPU.

### Aktivační funkce/nelinearita

Dnešní neuronové sítě uvažují neuron (základní stavební jednotku) jako aplikace lineární funkce y =
wx + b (w = váhy; b = bias). Seskupení více vrstev sítě za sebou by ale nevedlo k ničemu jinému než
opět lineární funkci. Chceme ale modelovat složitější funkce než jen lineární závislosti, a proto se
zavádí aktivační funkce/nelinearita. Ta zpracovává každý neuron (každý float) samostatně a aplikuje
se na výstup každého jednotlivého neuronu v celé vrstvě. Pro každý typ vrstvy/sítě je vhodný jiný
typ aktivační funkce. Mezi nejznámější aktivační funkce patří:
  - ReLU (vhodná pro hluboké sítě, konvoluční a rekurentní sítě)

  - Sigmoid (vhodná pro mělké sítě [vanishing gradient problem] a pro úlohy binární klasifikace)

  - Tanh (vhodná pro rekurentní sítě a případy, kdy je vhodné pracovat se zápornými hodnotami)

### Trénování neuronové sítě

Jedná se o optimalizační postup (konkrétně různé varianty gradient descent kvůli dobré
paralelizovatelnosti), který optimalizuje parametry neuronové sítě (typicky váhy u jednotlivých
neuronů a bias hodnoty) na základě trénovacích dat. Cílem je podle trénovacích dat co nejlépe
odhadnout parametry neuronové sítě.

### Obecný trénovací loop se skládá z

- Dopředného průchodu (aplikace výpočtu neuronové sítě na vstup)
- Spočtením loss na základě anotací správných hodnot
- Spočítání gradientů (zpětný průchod)
- Úprava parametrů

### Co k natrénování neuronové sítě potřebuji definovat

- Model neuronové sítě
- Loss funkci
- Optimalizátor (optimalizační algoritmus)
- Data

### Jaké druhy trénování jsou (obecně, nejen neuronové sítě)

- Učení s učitelem (u neuronových sítí se bavíme většinou o tomhle - učitel jsou poskytnutá data a
  vzorové výstupy, tedy anotovaná data)

- Učení bez učitele (shlukování, detekce anomálií, apod.)
- Posilované učení

### Účelová/loss funkce

Jedná se o funkci, která měří rozdíl výstupů neuronové sítě od požadované podoby výstupu. Její
podoba je úzce spjata s úlohou, kterou chceme trénovat. Její design je nutné volit pečlivě, jako u
každého optimalizačního algoritmu se i neuronové sítě budou snažit “najít zkratky”. Loss funkce
slouží pro účely trénování a má za úkol hodnotit kvalitu výstupu způsobem, který: 1) Dostatečně
reprezentuje danou úlohu a hodnotí, co od modelu očekáváme 2) Je derivovatelný

Loss funkce neslouží k ohodnocení kvality natrénované neuronové sítě. Pouze ho má navést správným
směrem.

### Matematická definice učení/optimalizace

Hledáme tedy parametry θ takové, že ∀p∈P: loss(f(x, θ), y) ≤ loss(f(x, p), y), kde P je množina
všech možných parametrů.

### Příklady loss funkcí můžou být

  - Cross entropie (používá se pro binární klasifikaci)

- Suma čtverců (Mean Squared Error)

### Výpočetní graf a derivace

Dopředný průchod (výpočet celé neuronové sítě včetně aktivací a dodatečných výpočtů) jde
reprezentovat výpočetním grafem. Tento graf zobrazuje tok dat systémem. Jediná podmínka tohoto grafu
je, že musí být acyklický. Tento graf se na přednáškách vždy používal v kontextu počítání
gradientů/derivací. Gradienty jsou následně využity pro účely optimalizace s využitím některé z
variant algoritmu gradientního sestupu.

Principu derivace a upravování parametrů/vah v neuronových sítí se říká zpětný průchod. Ve zpětném
průchodu jde už ale pouze o maticové násobení dle výstupů neuronové sítě (derivace funkcí jsou
předem spočtené). Jde o maticové násobení díky faktu, že výpočty neuronové sítě lze reprezentovat
jako tento acyklický výpočetní graf. Jedná se tedy o vnořené funkce f1(f2(f3(x))), na které lze při
derivování aplikovat chain rule. Tudíž ono násobení se bere odtud:

- V případě trénování je součástí zpětné propagace i derivace loss funkce, bez toho bychom síť nic
  nenaučili.
- Nesmíme zapomenout, že aplikace jednotlivých vrstev jsou maticová násobení, tudíž i jejich
  derivace bude zahrnovat matice.
- Při zpětném průchodu se počítají derivace pro každý parametr každé vrstvy sítě.
- Díky vlastnostem výpočetního grafu je ale možné výpočty z posledních vrstev sítě recyklovat při
  postupném zpětném průchodu.

### Příklad derivace na základě výpočetního grafu

V každém kroku se provede substituce za část grafu “kam chci jít” při zpětném průchodu a vzhledem k
té substituci derivuju (viz. substituce c). Zbytek je otázka chain rule. Takto spočítaná a dosazená
derivace/gradient následně udává směr kroku algoritmu Gradient descent – parciální derivace vzhledem
k w1 a w2 protože chci znát směr kroku v prostoru parametrů neuronové sítě.

### Gradient descent

K učení neuronové sítě (hledání vhodných parametrů) se využívají různé varianty algoritmu
gradientního sestupu. Jde o algoritmy, kde se v každém kroku provádí posun v prostoru parametrů na
základě spočítaného gradientu (derivace). Jak je ukázáno taky na vzorci (“běžný” gradient descent),
jde vždy o krok z původního bodu v prostoru parametrů o nějakou vzdálenost. Tento algoritmus se může
zaseknout v lokálním minimu. Důvod volby zrovna tohoto algoritmu je jednoduchá implementace a
paralelizovatelnost. Metody založené na GD počítají s tím, že se budou počítat nad celou trénovací
sadou dat, což je nereálné. Využívá se proto nejvhodnější možná aproximace - trénování po dávkách
(mini-batch + stochastic mini-batch gradient descent).

Délka kroku se určuje konstantou (learning rate) a závisí na volbě vývojáře. S velkou hodnotou
konstanty učení může dojít k “přeskakování” hledaného optima. S malými kroky může naopak docházet k
zaseknutí v lokálním optimu. Různé další implementace GD se pokouší tyto problémy řešit. Příklady
takovýchto adaptivních implementací optimalizačního algoritmu:
  - Adam
  - AdamW
  - SGD

Pokud v textu najdete chybu, nebudete něčemu rozumět nebo budete mít dojem, že by bylo vhodné něco
doplnit, kontaktujte na discordu uživatele no.body.the.sad.slider.boy.
