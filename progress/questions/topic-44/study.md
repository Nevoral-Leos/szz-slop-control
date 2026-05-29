# Topic 44 Study Guide

- Otázka: Klasifikace a predikce: fáze, stromy, naive Bayes, neuronové sítě, regrese a hodnocení
- Primary agent: SZZ ZZN Data Mining
- Primary courses: ZZN
- Support courses: SUI, SUR
- Generated from: studentské materiály + lokální mapy zdrojů v `context/`

## Zdrojové Odkazy

- Aktivní studentský soubor: [old-47--zzn-klasifikace-a-predikce-princip-a-faze-klasifikace-rozdil-mezi-klasifikaci-a.md](/#/topic/44?file=context%2Fzzn-data-mining%2Fincoming%2Fstudent-materials%2Fold-47--zzn-klasifikace-a-predikce-princip-a-faze-klasifikace-rozdil-mezi-klasifikaci-a.md)
- Původní studentský zdroj: [SZZ – NISY.html](/#/topic/44?file=SZZ%20%E2%80%93%20NISY.html)
- Globální výběr studentských zdrojů: [student-source-selection.md](/#/topic/44?file=context%2Fshared%2Fincoming%2Fstudent-source-selection.md)
- Manifest studentských materiálů: [student-materials manifest](/#/topic/44?file=context%2Fshared%2Fincoming%2Fstudent-materials%2Fmanifest.md)

## Doplnění Z Lokálních Materiálů

- exact: Old classification/prediction question maps to current topic 44.

### Lokální README Mapy

- Source map: [context/zzn-data-mining/incoming/slides/README.md](/#/topic/44?file=context%2Fzzn-data-mining%2Fincoming%2Fslides%2FREADME.md)
- Source map: [context/sur-recognition-vision/incoming/slides/README.md](/#/topic/44?file=context%2Fsur-recognition-vision%2Fincoming%2Fslides%2FREADME.md)

## Topic 44: Classification and Prediction

- [01_uvod_predzpracovani.pdf](/#/topic/44?file=context%2Fzzn-data-mining%2Fincoming%2Fslides%2F01_uvod_predzpracovani.pdf): data-mining introduction, basic terms, and preprocessing recap.
- [05_06_prediktivni_modelovani.pdf](/#/topic/44?file=context%2Fzzn-data-mining%2Fincoming%2Fslides%2F05_06_prediktivni_modelovani.pdf): predictive modeling, classification/regression framing, and evaluation.
- [ZZN_opora.pdf](/#/topic/44?file=context%2Fzzn-data-mining%2Fincoming%2Fslides%2FZZN_opora.pdf): broad support text when lecture slides are too terse.

## Support for ZZN Topics 44-46

- [extrakce_priznaku.pdf](/#/topic/44?file=context%2Fsur-recognition-vision%2Fincoming%2Fslides%2Fextrakce_priznaku.pdf): feature extraction.
- [bayesovska_teorie.pdf](/#/topic/44?file=context%2Fsur-recognition-vision%2Fincoming%2Fslides%2Fbayesovska_teorie.pdf): classifier assumptions and decision rules.
- [EM-GMM.pdf](/#/topic/44?file=context%2Fsur-recognition-vision%2Fincoming%2Fslides%2FEM-GMM.pdf): clustering / density-model example.
- [lin_klasifikatory.pdf](/#/topic/44?file=context%2Fsur-recognition-vision%2Fincoming%2Fslides%2Flin_klasifikatory.pdf): classification boundaries and linear models.


## Studentská Kostra

### Studentská kostra: old-47

Základní pojmy

- klasifikace = zařazení objektu do jisté třídy

- fáze klasifikace

- trénování: na základě trénovacích vzorů, vytvoření pravidel klasifikátoru

- testování: určení úspěšnosti klasifikátoru na jiných vzorech dat

- použití pro klasifikaci neznámých dat

- predikce = předpověď jisté hodnoty pro daný objekt (ze spojité funkce)

- před klasifikací se data vyčistí a transformují (normalizují, diskretizují)

- porovnávání klasifikačních metod - přesnost předpovědi, rychlost, robustnost (schopnost pracovat s šumem/chybějícími daty), škálovatelnost, interpretovatelnost (jak lze chápat)

Rozhodovací strom

- graf stromové struktury

- vnitřní uzel = test hodnoty nějakého atributu

- koncový uzel = třída, do které bude daný objekt

klasifikován

- atributy musí mít diskrétní charakter

- konstrukce stromu:

- postupně tvoříme uzly, k nimž vybíráme nejvhodnější atributy

- pro každou hodnotu vybraného atributu vytvoříme větev z daného uzlu a rekurzivně se zanořujeme, dokud nejsou všechny vzorky z jedné třídy

- nakonec vytvoříme list reprezentující danou třídu

![Image from original document](/api/files?path=context%2Fzzn-data-mining%2Fincoming%2Fstudent-materials%2Fimages%2Fold-47-image-001.png)

Výběr vhodného atributu:

Atribut s nejmenší pravděpodobností výskytu nese nejvíce informace.

=> použití tzv. entropie - průměrné množství informace atributu

![Image from original document](/api/files?path=context%2Fzzn-data-mining%2Fincoming%2Fstudent-materials%2Fimages%2Fold-47-image-002.png)

![Image from original document](/api/files?path=context%2Fzzn-data-mining%2Fincoming%2Fstudent-materials%2Fimages%2Fold-47-image-003.png)

- metoda ID3 - počítáme zisk v rámci rozdělení pomocí atributu A, Gain(A) = Info(S)

- InfoA(S), hledání atributu s nejvyšším Gain

- S: mn. vzorků, si- počet prvků z S ve třídě Ci

![Image from original document](/api/files?path=context%2Fzzn-data-mining%2Fincoming%2Fstudent-materials%2Fimages%2Fold-47-image-004.png)

- metoda C4.5

- nevýhoda ID3 - funkce Gain(A) je ovlivněna počtem hodnot atributu A, čím většího počtu hodnot atribut A nabývá, tím je Gain lepší a takovéto atributy jsou zvýhodněny (extrém - A je unikátní)

- vylepšení - hodnota Gain(A) je normalizována

- metoda Gini index

- nevýhoda ID3 - složitý výpočet logaritmu

- náhrada pomocí Gini indexu, který logaritmus nepočítá

- rozhodovací strom je nyní binární, z každého atributu A jsou vytvořeny všechny podmnožiny, pro všechny se vypočítá Gini index a vybere se ten

atribut A s podmnožinou SA, který má největší Gini

- rozhodování podle tohoto atributu pak probíhá tak, že se ptáme, zda daná hodnota atributu patří do množiny SA či nikoli

- ořezání stromu - rychlejší a přesnější klasifikace

- prepruning - v průběhu tvorby stromu nejsou generovány větvě s malým významem

- postpruning - nejdříve vytvořen strom jako celek, pak odstraněny nevýznamné větve

Random forests je metoda vytvoření mnoha rozhodovacích stronmů a následný výběr většinové hodnoty. Pro každý “strom” v “lese” dojde k náhodnému výběru vzorků a množiny uvažovaných atributů.

Naivní Bayesovská klasifikace

Podmíněná pravděpodobnost

- P(X) = pravděpodobnost jevu X

- P(X|Y) = pravděpodobnost jevu X, pokud víme, že nastal jev Y

- Platí vztah: P(X ⋂ Y ) = P(X | Y ) P(Y )

P(Y | X) P(X)

![Image from original document](/api/files?path=context%2Fzzn-data-mining%2Fincoming%2Fstudent-materials%2Fimages%2Fold-47-image-005.png)

Bayesovská klasifikace

- Máme dán vzorek dat X = (x1, …, xn) který má být zařazen do jedné ze tříd C1, …, Cn - zařadíme je do třídy, pro kterou platí: P(Ci| X) je maximální

- Jaká je pravděpodobnost výskytu vzorku X pokud plati třída Ci

- Víme že P(X) je konstantní, tudíž z Bayesova vzorce odvodíme, že hledáme maximální P(X | Ci) * P(Ci)

![Image from original document](/api/files?path=context%2Fzzn-data-mining%2Fincoming%2Fstudent-materials%2Fimages%2Fold-47-image-006.png)

problém se součinem

- pokud pro nějaké k platí P(xk| Ci) = 0, potom celkové P(X | Ci) = 0. Řešení: Laplaceova korekce (přidání jednoho prvku do všech množin)

- výhody - snadná implementace, dává dobré výsledky

- nevýhody - předpokládá, že atributy jsou na sobě nezávislé, což ale v praxi většinou není pravda

- řešení - použití bayesovských sítí

- bayesovské sítě - obsahují dvě části

- orientovaný acyklický graf (uzly jsou atributy, závislosti mezi atributy jsou hrany)

- tabulky podmíněných pravděpodobností

Neuronové sítě

Jeden perceptron má vstupy x1, ..., xn, s vahami w1, …, wn, bázovou funkci a aktivační funkci (skokovou nebo spojitou) a umí klasifikovat do dvou tříd {-1,1}, pouze lineárně separovatelná data.

![Image from original document](/api/files?path=context%2Fzzn-data-mining%2Fincoming%2Fstudent-materials%2Fimages%2Fold-47-image-007.png)

Neuronová síť s backpropagation

- výhody: Vysoká tolerance zašuměných dat, Přirozeně paralelní, Vhodné pro atributy spojitého charakteru, Nevyžadují analýzu vztahů mezi atributy

- nevýhody: Dlouhé trénovací časy, Nízká interpretovatelnost, Nutnost určit hodnoty mnoha parametrů a topologii sítě

Support vector machines (SVM) - klasifikuje lineární i nelineární

- základní verze je lineární, klasifikuje podobně jako perceptron, ale hranici se snaží nalézt tak, aby pás mezi separovanými daty byl co nejširší pás

- nelineárně separovatelná data se převádějí na lineárně separovatelná převedením do vícedimenzionálního prostoru (za cenu zvýšení počtu atributů) pomocí nelineárního mapování

Predikce: Lineární regrese

![Image from original document](/api/files?path=context%2Fzzn-data-mining%2Fincoming%2Fstudent-materials%2Fimages%2Fold-47-image-008.png)

Hledáme funkci Y = aX + b

- metoda nejmenších čtverců - hledáme hodnoty a, b tak, aby součet čtverců mezi vzorky a funkcí byl co nejmenší

Vícenásobná regrese

Výsledná hodnota y je závislá na více parametrech x1, x2, …, xn

![Image from original document](/api/files?path=context%2Fzzn-data-mining%2Fincoming%2Fstudent-materials%2Fimages%2Fold-47-image-009.png)

Nelineární regrese

- většinou transformujeme na lineární regresi

![Image from original document](/api/files?path=context%2Fzzn-data-mining%2Fincoming%2Fstudent-materials%2Fimages%2Fold-47-image-010.png)

Hodnocení kvality klasifikace

Základní metriky:

Přesnost (accuracy , recognition rate ) procento správně klasifikovaných vzorků.

Chybovost (error rate ) procento špatně klasifikovaných vzorků

![Image from original document](/api/files?path=context%2Fzzn-data-mining%2Fincoming%2Fstudent-materials%2Fimages%2Fold-47-image-011.png)

Z chybové matice můžeme získat následující metriky:

- Sensitivity, recall , true positive rate , hit rate TPR=𝑇𝑃/𝑃𝑂𝑆

- Jaké procento pozitivních případů dokáže klasifikátor podchytit?

- Specificity, selectivity, true negative rate: 𝑇𝑁𝑅=𝑇𝑁/𝑁𝐸𝐺

- Jaké procento negativních prvků detekujeme správně?

- Precision, positive predictive value: 𝑝𝑟𝑒𝑐𝑖𝑠𝑖𝑜𝑛=𝑇𝑃/(𝑇𝑃+𝐹𝑃)

- Jaké procento prvků označených jako pozitivní je skutečně pozitivních?

![Image from original document](/api/files?path=context%2Fzzn-data-mining%2Fincoming%2Fstudent-materials%2Fimages%2Fold-47-image-012.png)

![Image from original document](/api/files?path=context%2Fzzn-data-mining%2Fincoming%2Fstudent-materials%2Fimages%2Fold-47-image-013.png)

Shrnutí:

Klasifikace do více tříd: celková přesnost, chybovost, chybová matice.

Binární klasifikace (případně klasifikace do více tříd a jedné extra třídy nezařazeno): precision, recall , ROC křivka, Kumulativní/nekumulativní lift.

Pozor při nevyvážené datové sadě - je li jedna třída zastoupena pouze v jednotkách procent, pak celková přesnost přes 90 % neznamená , že klasifikátor se něco naučil.
