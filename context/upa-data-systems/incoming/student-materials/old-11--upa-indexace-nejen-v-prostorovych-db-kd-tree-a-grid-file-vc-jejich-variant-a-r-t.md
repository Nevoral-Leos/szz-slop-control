# Selected Student SZZ Source: Prostorové databáze a indexace: mapování prostoru, kD-Tree, Grid File, R-Tree

- Current topic mapping: 15: Prostorové databáze a indexace: mapování prostoru, kD-Tree, Grid File, R-Tree
- Primary agent: szz-upa-data-systems
- Selected source: `context/shared/incoming/student-sources/avs_sui_upa_flp_msp_prl_tin-1.pdf`, PDF section(s) 37
- Replaced source: old student HTML split file `old-11--upa-indexace-nejen-v-prostorovych-db-kd-tree-a-grid-file-vc-jejich-variant-a-r-t.md` from `SZZ – NISY.html`
- Selection result: PDF kept because it is more detailed for this mapped SZZ context (1804 words vs 1116 words in the previous split).
- Scope note: this PDF comes from a different specialization, so use it as general/student context and prefer local course materials for specialization-specific wording.

## Selected Text

### 37. Indexace (nejen) v prostorových DB (kD-Tree a Grid File vč. jejich variant a R-Tree).

Jak bylo naznačeno v otázce 36, indexace slouží k zefektivnění dotazování nad databázemi, v případě
prostorových databází nás typicky zajímají sousedé různých bodů, případně vzájemné vztahy více
prostorových objektů (překryv apod.).

### Indexace bodů

Základní myšlenkou indexace bodů v prostoru je dekompozice prostoru na menší úseky, dokud počet bodů
v každém podprostoru neklesne pod určitou mez, kterou již považujeme za přijatelnou k efektivnímu
průchodu při hledání např. sousedních bodů aj.

kD-Tree Algoritmus spočívá v dělení prostoru hyperplochami (v 2D jsou to úsečky rovnoběžné s osami),
přičemž každá hyperplocha musí obsahovat alespoň 1 bod.

### Algoritmus pracuje následovně

1. Nastav počáteční dimenzi (např. podle osy X)
2. Pokud je vstup prázdný, vrať prázdný strom
3. Seřaď body podle aktuální dimenze a vyber prostřední bod(y) a ulož je do stromového uzlu
4. Posuň se do další dimenze a a. Pro všechny body, které jsou menší než střední bod proveď znovu
   (2) a připoj výsledek jako levou větev b. Pro všechny body, které jsou větší než střední bod
   proveď znovu (2) a připoj výsledek jako pravou větev

5. Vrať vytvořený uzel

Můžeme vidět, že postupně se střídají dimenze, podle kterých probíhá půlení prostoru. Vzhledem k
tomu, že prostor vždy půlíme, dosáhneme vyváženého stromu, což zajistí efektivní vyhledávání O(log
n). Vyhledávání konkrétního bodu (kontrolu existence) můžeme provést následujícím algoritmem:
1. Nastav počáteční dimenzi
2. Když je strom prázdný, vrať False
3. Pokud body uložené v kořeni stromu mají stejnou současnou dimenzi jako vstupní bod, porovnej bod
   ve všech dimenzích s kořenem. Pokud se shoduje, vrať True, jinak False.
4. Pokud je v současné dimenzi hledaný bod menší než bod v kořeni, nastav další dimenzi a pokračuj
   bodem (2), ovšem zaměř se už jen na levý podstrom
5. Jinak (hledaný bod je větší než bod v kořeni) nastav další dimenzi a pokračuj bodem (2), ovšem
   zaměř se už jen na pravý podstrom Velmi podobně pak funguje i vkládání, kdy nejprve hledáme místo
   ve stromě, kam nový bod máme vložit:
1. Nastav počáteční dimenzi
2. Pokud je strom prázdný, vytvoř nový uzel a ulož v něm zadaný bod, vrať True a ten uzel
3. Pokud v současné dimenzi má vkládaný bod stejnou hodnotu jako bod v kořeni, porovnej vkládaný bod
   s kořenovými body ve všech dimenzích. Pokud se shoduje, vrať False a kořen (uzel už je vložený),
   jinak přidej vkládaný bod do kořene a vrať True kořen
4. Pokud má vkládaný uzel v současné dimenzi větší hodnotu než kořenový uzel, zvol pravý podstrom,
   jinak zvol levý podstrom. Posuň se na další dimenzi
5. Zavolej rekurzivně (2) na vybraný podstrom v nové dimenzi:
  - pokud vrátí True + strom, nahraď príslušný podstrom navráceným stromem a vrať True + kořen
  - pokud vrátí False, vrať False + kořen Odstranění uzlu ze stromu je poměrně problematická
    operace. Triviálním případem je, pokud odstraňovaný uzel je listovým, pak jej můžeme jednoduše
    odstranit. Pokud je vnitřním, musíme na zbylých bodech v daném podstromu vybudovat novou
    stromovou strukturu dle algoritmu pro tvorbu kD-stromu.

### Adaptivní kD-Tree

Tato varianta se snaží eliminovat problém nevyváženosti, který vzniká v závislosti na pořadí
vkládání dat. Problém odstraňuje tak, že data (body) jsou rozmístěna v listech napříč celým stromem,
namísto ve vnitřních uzlech stromů, jak bylo vidět u základní varianty kD-stromu. Hyperplochy
(vnitřní body) dělí prostor tak, aby počet bodů na každé straně byl stejný.

### Algoritmus pro vytvoření stromu

1. Nastav počáteční dimenzi
2. Pokud je vstup prázdný, vytvoř prázdný strom
3. Pokud vstup obsahuje jeden bod, vytvoř uzlový strom, ulož do něj bod a vrať jej jako výsledek
4. Najdi minimální a maximální hodnotu vstupních bodu v současné dimenzi
5. Pokud je minimum a maximum stejné, vytvoř uzel, ulož do něj všechny body a vrať výsledek
6. Spočítej střední hodnotu mezi minimem a maximem, ulož ji jako vnitřní uzel
7. Posuň se do další dimenze a a. GOTO (3) pro všechny uzly, jejichž hodnota v současné dimenzi je
   menší nebo rovna střední hodnotě. Připoj výsledek jako levý podstrom b. GOTO (3) pro všechny
   uzly, jejichž hodnota v současné dimenzi je větší než střední hodnota. Připoj výsledek jako pravý
   podstrom
8. Vrať vytvořený stromový uzel
