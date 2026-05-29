# Topic 07 Study Guide

- Otázka: Generativní modely a diskriminativní přístup ke klasifikaci
- Primary agent: SZZ SUI AI ML
- Primary courses: SUI
- Support courses: SUR, BAY(a)
- Generated from: studentské materiály + lokální mapy zdrojů v `context/`

## Zdrojové Odkazy

- Aktivní studentský soubor: [old-02--sui-generativni-modely-a-diskriminativni-pristup-ke-klasifikaci-gaussovsky-klasi.md](/#/topic/7?file=context%2Fsui-ai-ml%2Fincoming%2Fstudent-materials%2Fold-02--sui-generativni-modely-a-diskriminativni-pristup-ke-klasifikaci-gaussovsky-klasi.md)
- Původní studentský zdroj: [context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf](/#/topic/7?file=context%2Fshared%2Fincoming%2Fstudent-sources%2Favs_sui_upa_flp_msp_prl_tin-1.pdf)
- Globální výběr studentských zdrojů: [student-source-selection.md](/#/topic/7?file=context%2Fshared%2Fincoming%2Fstudent-source-selection.md)
- Manifest studentských materiálů: [student-materials manifest](/#/topic/7?file=context%2Fshared%2Fincoming%2Fstudent-materials%2Fmanifest.md)

## Doplnění Z Lokálních Materiálů

- exact: Old generative/discriminative classification matches current topic 7.

### Lokální README Mapy

- Source map: [context/sui-ai-ml/incoming/slides/README.md](/#/topic/7?file=context%2Fsui-ai-ml%2Fincoming%2Fslides%2FREADME.md)
- Source map: [context/sur-recognition-vision/incoming/slides/README.md](/#/topic/7?file=context%2Fsur-recognition-vision%2Fincoming%2Fslides%2FREADME.md)
- Source map: [context/bay-bayesian-models/incoming/slides/README.md](/#/topic/7?file=context%2Fbay-bayesian-models%2Fincoming%2Fslides%2FREADME.md)

## Topic 7: Generative and Discriminative Classification

- [SUI_BasicsInML.pdf](/#/topic/7?file=context%2Fsui-ai-ml%2Fincoming%2Fslides%2FSUI_BasicsInML.pdf): classifier framing and model comparison basics.
- [SUI - Introduction.pdf](/#/topic/7?file=context%2Fsui-ai-ml%2Fincoming%2Fslides%2FSUI%20-%20Introduction.pdf): broader AI/ML context.
- Use BAY support decks for deeper generative-model and Bayesian examples.

## Support for SUI Topics 6-9

- [SUR_uvod.pdf](/#/topic/7?file=context%2Fsur-recognition-vision%2Fincoming%2Fslides%2FSUR_uvod.pdf): recognition / machine-learning introduction.
- [bayesovska_teorie.pdf](/#/topic/7?file=context%2Fsur-recognition-vision%2Fincoming%2Fslides%2Fbayesovska_teorie.pdf): Bayesian decision theory.
- [lin_klasifikatory.pdf](/#/topic/7?file=context%2Fsur-recognition-vision%2Fincoming%2Fslides%2Flin_klasifikatory.pdf): linear classifiers.
- [NN_CNN_SVM.pdf](/#/topic/7?file=context%2Fsur-recognition-vision%2Fincoming%2Fslides%2FNN_CNN_SVM.pdf): neural networks, CNNs, and support vector machines.
- [EM-GMM.pdf](/#/topic/7?file=context%2Fsur-recognition-vision%2Fincoming%2Fslides%2FEM-GMM.pdf): EM-GMM intuition and mixture-model training.
- [statistical_models_for_automatic_speech_recognition (1).pdf](/#/topic/7?file=context%2Fsur-recognition-vision%2Fincoming%2Fslides%2Fstatistical_models_for_automatic_speech_recognition%20%281%29.pdf): statistical ASR models; use as sequence/probabilistic-model example.

## Support for SUI Topic 7: Generative vs Discriminative Classification

- [1-Generative models.pdf](/#/topic/7?file=context%2Fbay-bayesian-models%2Fincoming%2Fslides%2F1-Generative%20models.pdf): generative-model framing and examples.
- [3-EM algorithm.pdf](/#/topic/7?file=context%2Fbay-bayesian-models%2Fincoming%2Fslides%2F3-EM%20algorithm.pdf): GMM and EM; useful generative-model training example.


## Studentská Kostra

### Studentská kostra: old-2

### 24. Generativní modely a diskriminativní přístup ke klasifikaci (gaussovský klasifikátor, logistická regrese, ...).

Ve strojovém učení říkáme, že program se učí ze zkušenosti E s ohledem na vykonávání úlohy T měřené
výkonnostním kritériem P, jestliže jeho výkonnost měřená P na úlohách typu T se se zkušeností E
zlepšuje.

Typickým úkolem je vytrénovat model, který na základě nějakého vstupu dá nějaký výstup. Vstupem jsou
obvykle D-rozměrné vektory čísel. Pokud máme vstupních dat více (např. trénovací sadu), zapisujeme
jednotlivé vektory sloupcově do matice:

### Rozlišujeme následující typy učících algoritmů

- supervised learning (učení s učitelem) – trénovacím vstupem jsou dvojice (vstup, očekávaný výstup)
  – anotovaná data. Např. klasifikace (vstupy patří do nějakých tříd, chceme pro nový vstup nalézt,
  do které z tříd nejspíše patří), regrese (předpovídáme nejpravděpodobnější hodnotu nějaké funkce)
- unsupervised learning (učení bez učitele) – trénovacím vstupem jsou neanotovaná data (bez
  očekávaného výstupu ke každému trénovacímu datu), např. clustering, detekce anomálií.

- semi-supervised learning – některá data jsou anotovaná, ale máme velké množství trénovacích dat,
  která nejsou vůbec anotovaná

- reinforcement learning (posilované učení) – učení probíhá na základě pozitivních nebo negativních
  odměn na základě provedených akcí

### Klasifikace

Cílem klasifikace je najít rozhodovací hranici, která odděluje data jedné třídy od ostatních tříd.

Na následujícím obrázku jsme sice nalezli rozhodovací hranici, ta velmi přesně rozděluje trénovací
data. Problémem však je, že dobře negeneralizuje celková data. Data totiž byla vygenerována z 2D
Gaussovských rozložení a rozhodovací hranice je tedy příliš “agresivní” a snaží se zahrnout i
outliers (odchýlené hodnoty) vygenerované z rozložení. To znamená, že pokud by klasifikátor dostal
nová data pro klasifikaci, neklasifikoval by je velmi dobře, protože je přetrénovaný.

k-nejbližších sousedů Jedním z nejjednodušších algoritmů pro klasifikaci je algorithmus
k-nejbližších sousedů. Jedná se o neparametrický klasifikátor – neučíme se žádné parametry modelu,
efektivně jsou všemi parametry všechna trénovací data. To je zároveň jeho hlavním problémem –
klasifikátor si musí zapamatovat velké množství dat. Pro přiřazení třídy vstupu najde k nejbližších
sousedů (lze efektivně implementovat kD-stromem) a vybere nejvíce reprezentovanou třídu.
Klasifikátor je diskriminativní, není generativní – dokážeme pouze na základě vstupních dat přiřadit
třídu, nejsme však schopni generovat algoritmem nová data, jako je možné v případě třeba
Gaussovského klasifikátoru (viz dále).

Problémem je, že pokud máme více-dimenzionální data, kde každá dimenze reprezentuje nějaký příznak
objektu (např. jedna dimenze výška, druhá váha), nemusí být dimenze poměřitelné (např. z důvodu
různých jednotek) – při výpočtu vzdálenosti (např. Euklidovské vzdálenosti) by jedna dimenze mohla
druhou dominovat a mít zásadně větší vliv na výsledek klasifikátoru. Proto je typicky nutné data
nějak normalizovat (např. do rozsahu <0, 1>).

### Generativní klasifikátor

U generativního klasifikátoru modelujeme rozložení pravděpodobnosti sledovaných dat. Tím pádem pokud
bychom chtěli, mohli bychom vygenerovat nová data, která se podobají trénovacím datům (od toho název
generativní). POZOR! vygenerování dat nemá z pohledu trénování žádnou výhodu a nedostaneme vyšší
přesnost.

Nejprve budeme tvořit jednoduchý klasifikátor nad dvěma třídami, přičemž naše pozorování budou pouze
diskrétní. Např. podle váhové kategorie chceme klasifikovat, zda objekt je jablko nebo granát. Naše
testovací data by mohla vypadat třeba takto:

Protože chceme modelovat rozložení pravděpodobnosti dat, je důležitý výpočet některých
pravděpodobností:
- společná (joint) probability – pravděpodobnost, že dva jevy nastanou zároveň, typicky že objekt je
  nějaké třídy a zároveň má určitou vlastnost. Např. P(grenade, heavy) = 12/150
- marginální pravděpodobnost – apriorní pravděpodobnost třídy. Např. P(grenade) = 50/150
- podmíněná pravděpodobnost – aposteriorní pravděpodobnost třídy za předpokladu, že nastalo nějaké
  pozorování, např. P(grenade|heavy) = 12 / (12 + 6) = 12/18, protože je 18 vzorků s pozorováním
  heavy, ale pouze 12 z nich je zároveň granát. Základem je vzorec pro podmíněnou pravděpodobnost
  P(A|B) = P(A, B)/P(B). Klasifikátor maximum aposteriori vybírá třídu s nejvyšší aposteriorní
  pravděpodobností.

### Základní pravidla pro pravděpodobnosti

### Intuitivně

- sum rule říká, že pro celkovou pravděpodobnost řádku spočítáme jednotlivé společné
  pravděpodobnosti v řádku
- product rule vychází ze vzorce pro sdílenou pravděpodobnost. Intuitivně, aplikováno např. na
  P(grenade, heavy) = P(grenade|heavy)*P(heavy) – s pravděpodobností P(heavy) jsem ve sloupečku
  heavy a chci vědět, s jakou pravděpodobností jsem v prvním řádku, tzn. v políčku (grenade, heavy)
  – to odpovídá podmíněné pravděpodobnosti granátu, když jsem ve sloupečku heavy.
- Bayesovo pravidlo vychází z product rule, z části P(x|y)P(y)=P(y|x)P(x) a je základem pro
  aposteriorní odhady Pokud chceme postavit klasifikátor pro klasifikaci granátů a jablek na základě
  váhy, zajímá nás aposteriorní pravděpodobnost P(grenade|weight), resp. P(apple|weight) (protože
  klasifikujeme mezi dvěma třídami, jsou komplementem). Evidence slouží pro normalizaci výsledku,
  aby P(grenade|heavy) + P(apple|heavy) = 1.

Pro diskrétní vstup by klasifikace byla velmi jednoduchá, zajímavější je spojitý vstup. Vstupem už
tedy není váhová kategorie, ale např. váha a chceme opět odhadnout pravděpodobnost, že pro danou
váhu je objekt granát nebo jablko. Výše uvedené vztahy stále platí, operátor sumy však nahradíme
integrálem. Bayesův vzorec však normálně platí. Pro klasifikaci tedy musíme znát podmíněnou
pravděpodobnost P(observation|class) a apriorní pravděpodobnosti jednotlivých tříd:

Pokud bychom měli vícerozměrná data, modelovali bychom podmíněnou pravděpodobnost vektoru na třídě –
P(x | class), kde x = [x1, x2, … , xn]

### Odhad rozložení pravděpodobnosti p(observation|class) z testovacích dat

Jak bylo naznačeno výše, pro aposteriorní klasifikaci pomocí Bayesova vzorce musíme znát rozložení
pravděpodobnosti p(observation|class) a apriorní pravděpodobnosti. Rozložení pravděpodobnosti však
typicky přímo neznáme – máme pouze nějaká trénovací data, ze kterých jej musíme odhadnout.

Nejprve si vybereme nějaké rozložení, kterému si myslíme, že data odpovídají a následně se na
základě dat pokusíme odhadnout jeho parametry. Jedním z nejtypičtější příkladů je normální
(Gaussovské rozložení) – od toho je odvozen Gaussovský klasifikátor. Důvodem je, že jevy v přírodě
často odpovídají tomuto rozložení. Zároveň dle Centrální Limitní Věty pokud sečteme hodnoty mnoha
nezávislých náhodných proměnných, dostáváme Gaussovské rozložení. Abychom mohli využít Gaussovské
rozložení, musíme z trénovacích dat odhadnout střední hodnotu a rozptyl.

### Jednorozměrné normální rozložení

(Je dobré alespoň vědět, že vzorec má nějakou exponenciální část, která tvoří typický tvar
Gaussovské funkce a normalizační část, která tento “klobouk” normalizuje aby jeho integrál byla 1 -
rozdělení pravděpodobnosti.)

### Vícerozměrné normální rozložení

Vícerozměrné normální rozložení je zobecněním základního normálního rozložení. Tentokrát však
namísto skalární střední hodnoty máme vektor a namísto rozpytlu kovarianční matici sigma. V ní jsou
na diagonále odchylky v jednotlivých směrech a v ostatních prvcích korelace (matice je symetrická
dle diagonály)

Příklady různých rozložení. V prvním řádku a druhém sloupci můžeme vidět, že na ose x je větší
rozptyl, tedy rozložení je více rozpláclé. Ve druhém řádku a druhém sloupci vidíme, že x a y mají
pozitivní korelaci.

### Maximum Likelihood Estimation (ML)

Ukažme si nyní, jak se odvodí např. vzorec pro střední hodnotu Gaussovského rozložení. Odvození
Maximum Likelihood (ML) odhadů parametrů rozdělení vychází z nezávislosti výběru dat z náhodného
rozložení pravděpodobnosti, tzn. pokud máme trénovací data xi z nějakého (v našem případě
Gaussovského) rozložení, pak p(x1, x2, x3, …) = p(x1)p(x2)p(x3)... . S násobením se však pracuje
obtížně, proto budeme pracovat s logaritmy pravděpodobností – výsledek zůstane stejný, namísto
násobení však budeme pracovat se součty logaritmů.

Mějme tedy rozložení p(x | 𝜂) s parametry 𝜂 (střední hodnota a rozptyl pro normální rozložení) a
nějaká testovací data X = [x1, x2, …]. Maximum-likelihood odhad parametrů 𝜂 můžeme určit jako:

Jinými slovy hledáme parametry, pro které trénovací data maximalizují funkci hustoty
pravděpodobnosti. Úprava na násobení pravděpodobností vychází z nezávislosti, jak bylo

vysvětleno výše. Celý výraz můžeme zlogaritmovat (logaritmus zachovává maximum) a logaritmus součinu
převést na sumu logaritmů. Když zlogaritmujeme funkci hustoty pravděpodobnosti normálního rozdělení,
můžeme navíc přesunout exponent. Určeme nyní ("#$)& ("#$)& ! ! logaritmus normálního rozdělení log
p(x): 𝑙𝑛 (2𝜋𝜎)!"/$ 𝑒 &'& = 𝑙𝑛(2𝜋𝜎)!"/$ + 𝑙𝑛 𝑒 &'& = " (&!')& − $ 𝑙𝑛 (2𝜋𝜎) − 𝑙𝑛 𝑒 = $) & 1 1 = − 𝑙𝑛
(2𝜋𝜎) − $ (𝑥 $ − 2𝑥𝜇 + 𝜇$ ) 2 2𝜎

### Pokud dosadíme do vzorce pro ML odhad, dostáváme

Chceme určit, pro které parametry je výraz maximální – spočítáme parciální derivaci dle parametrů a
položíme rovno nule. Například pro odhad střední hodnoty (pro rozptyl by postup byl podobný, ovšem
derivovali bychom dle rozptylu):

### Kategorické rozložení

Dalším možným rozložením, kterým se data mohou řídit, je tzv. kategorické (diskrétní) rozložení, kdy
data spadají do nějaké kategorie. Z trénovacích dat tedy můžeme odvodit pravděpodobnost jednotlivých
kategorií, které definují chování (parametry) rozložení.

### Pravděpodobnost daných trénovacích dat můžeme spočítat jako

Např. pro výše uvedený příklad bychom dostali 𝜋*+,-./0. 1 ∗ 𝜋*+,-./2 $$ ∗. .. Maximální věrohodný
odhad parametrů 𝜋 je velmi jednoduchý – podělíme počet trénovacích dat každé kategorie celkovým
počtem trénovacích dat. Pro zadaný příklad bychom tedy měli 𝜋 = [4/100, 22/100, 50/100, 14/100,
6/100, 3/100, 1/100]

### Gaussovský klasifikátor

Spojme nyní vše výše uvedené do Gaussovského klasifikátoru. Pro Gaussovský klasifikátor musíme znát
apriorní pravděpodobnost jednotlivých tříd (tu můžeme odhadnout z trénovacích dat dle poměru tříd v
testovacích datech). Dále musíme pomocí Maximum Likelihood Estimation pro každou třídu určit
rozložení hustoty pravděpodobnosti – pro Gaussovský klasifikátor určíme pro každou třídu střední
hodnotu a rozptyl. Na základě Bayesova vzorce pak z těchto informací vypočítáme pro nové vstupní
dato hodnotu funkce hustoty pravděpodobnosti jednotlivých tříd, dle ní dopočítáme aposteriorní
pravděpodobnosti a vybereme třídu s maximální aposteriorní pravděpodobností (příp. necháme výstup
jako pravděpodobnost – výstupem může být pravděpodobnost nebo třída).

### Lineární regrese

V lineární regresi je cílem najít lineární funkci y = f(x) = 𝑤" 𝑥 + 𝑤3 , která co nejlépe odpovídá
trénovacím datům. POZOR: Nejedná se o algoritmus pro klasifikaci, nýbrž regresi. Ovšem zavádíme ji
zde kvůli naváznosti na lineární logistickou regresi a protože tato návaznost byla i v SUI
přednáškách (bližší info k regresi v otázce 51). Základním předpokladem je, že trénovací data mají
lineární trend, až na nějaký Gaussovský šum 𝜖, trénovací data t tedy mají formu 𝑡 = 𝑦 + 𝜖:

Hledáme parametry 𝑤" a 𝑤3 , které minimalizují součet objektivní funkce, pro Gaussovský šum
využíváme jako objektivní funkci střední kvadratickou chybu (sum-of-squares error), tzn. suma
čtverců odchylek:

Pro odvození ideálních vah w musíme minimalizovat chybu, musíme tedy určit derivaci dle vektoru vah
a položit ji rovnu 0:

Lineární regresi můžeme využít i k naučení se složitějších funkcí – polynomiální regrese je pouze
speciálním případem lineární regrese (název lineární vychází z toho, že funkce je lineární vzhledem
ke koeficientům – jedná se o lineární kombinaci funkcí s váhami). Obecně se tedy lineární regresí
můžeme naučit nějakou polynomiální funkci, příp. i složitější funkci, třeba y = w1log x + w0:

### Lineární logistická regrese

Logistická regrese je diskriminativní model, to znamená, že se snažíme přímo naučit funkci
p(class|x). To je rozdíl od generativních modelů, kde odhadujeme pravděpodobnosti p(x | class) a
p(class) a až na základě toho p(class | x). Pokud bychom chtěli srovnat diskriminativní a
generativní modely:
- generativní mají menší tendenci overfitovat při malém množství dat
- diskriminativní fungují lépe v případě dostatečného množství dat V rámci lineární logistické
  regrese aplikujeme na vstup ke klasifikaci funkci, která je podobně jako v lineární regresi
  vytvořena lineární kombinací natrénovaných vah a funkcí. Výstup této funkce poté za účelem binární
  klasifikace převedeme do rozsahu <0, 1>, abychom modelovali funkci p(class|x), např. funkcí
  logistické sigmoidy:

Pravděpodobnost druhé třídy je pak komplementem P(c = 1 | x). Podobně jako u lineární regrese musíme
natrénovat parametry w , tak abychom minimalizovali chybu. Můžeme opět použít střední kvadratickou
chybu, alternativně maximum likelihood estimation (𝑡4 je reálný label data – 0 nebo 1, sigmoida nám
vrací předpovídaný label. Pravděpodobnost správného data je v případě 𝑡4 = 1 výstup sigmoidy, v
případě 𝑡4 = 0 je to komplement – o to se stará umocnění na 𝑡4 ):

Alternativně je možné minimalizovat ekvivalentní chybu, zlogaritmováním a znegováním dostáváme tzv.
cross-entropii:

Pro tuto rovnici ovšem není možné nalézt optimální váhy w podobně jako v případě lineární regrese,
kdy pro výpočet ideálních parametrů máme vzorec. Je nutné využít numerickou

optimalizaci, např. pomocí metody gradientního sestupu (viz otázka 25). Využívá se následující
vzorec, kde 𝜂 je learning rate a 𝛥𝐸 je derivace cross-entropie:

Příklad iterativního trénování logistické regrese s jednoduchým polynomem, který má 3 parametry:

Pokud v textu najdete chybu, nebudete něčemu rozumět nebo budete mít dojem, že by bylo vhodné něco
doplnit, kontaktujte na discordu uživatele Fifinas.
