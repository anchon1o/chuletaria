// Chuletas curtas: CHU["curso/materia|aval|tema"] = {s: frase do tema, r: [[etiqueta, dato], …]}
// Cada texto é unha cadea (igual en todas as linguas) ou [gl, es, ca, eu].
// SUB["…"] = frase curta para os temas que xa teñen esquema debuxado (ESQ en figs.js).
const CHU={
"1eso/mat|0|0":{s:["Primos, múltiplos e divisores","Primos, múltiplos y divisores","Primers, múltiples i divisors","Lehenak, multiploak eta zatitzaileak"],r:[
 [["Primo","Primo","Primer","Lehena"],["só ÷1 e ÷ si mesmo: 2, 3, 5, 7, 11 (o 1 non)","solo ÷1 y ÷ sí mismo: 2, 3, 5, 7, 11 (el 1 no)","només ÷1 i ÷ si mateix: 2, 3, 5, 7, 11 (l'1 no)","1ez eta bere buruaz soilik: 2, 3, 5, 7, 11 (1a ez)"]],
 [["mcm","mcm","mcm","mkt"],["1º múltiplo común: mcm(4, 6) = 12","1.er múltiplo común: mcm(4, 6) = 12","1r múltiple comú: mcm(4, 6) = 12","lehen multiplo komuna: mkt(4, 6) = 12"]],
 [["mcd","mcd","mcd","zkh"],["maior divisor común: mcd(12, 18) = 6","mayor divisor común: mcd(12, 18) = 6","divisor comú més gran: mcd(12, 18) = 6","zatitzaile komun handiena: zkh(12, 18) = 6"]],
 ["÷ 3",["a suma das cifras é ÷3: 123 → 6","la suma de las cifras es ÷3: 123 → 6","la suma de les xifres és ÷3: 123 → 6","zifren batura ÷3 da: 123 → 6"]],
 [["Potencia","Potencia","Potència","Berretura"],"2³ = 2 · 2 · 2 = 8"]]},
"1eso/mat|0|1":{s:["Sumar e multiplicar con negativos","Sumar y multiplicar con negativos","Sumar i multiplicar amb negatius","Negatiboekin batu eta biderkatu"],r:[
 [["Signos","Signos","Signes","Zeinuak"],"(+)(+)\u00a0=\u00a0+ ; (−)(−)\u00a0=\u00a0+ ; (+)(−)\u00a0=\u00a0−"],
 ["− + −","−3 + (−5) = −8"],
 [["Recta","Recta","Recta","Zuzena"],["máis á esquerda, máis pequeno: −5 < −2","más a la izquierda, más pequeño: −5 < −2","més a l'esquerra, més petit: −5 < −2","ezkerrerago, txikiagoa: −5 < −2"]],
 [["Exemplos","Ejemplos","Exemples","Adibideak"],"−2\u00a0+\u00a05\u00a0=\u00a03 ; (−2)(−3)\u00a0=\u00a06 ; −4·3\u00a0=\u00a0−12"]]},
"1eso/mat|1|0":{s:["Operar e comparar fraccións","Operar y comparar fracciones","Operar i comparar fraccions","Zatikiekin kalkulatu eta konparatu"],r:[
 [["Sumar","Sumar","Sumar","Batu"],["mesmo denominador: 2/4 + 1/4 = 3/4","mismo denominador: 2/4 + 1/4 = 3/4","mateix denominador: 2/4 + 1/4 = 3/4","izendatzaile bera: 2/4 + 1/4 = 3/4"]],
 [["Equivalentes","Equivalentes","Equivalents","Baliokideak"],"1/2 = 2/4 = 3/6"],
 [["Fracción de","Fracción de","Fracció de","Zatikia"],"3/4 · 20 → 20 : 4 · 3 = 15"],
 [["Decimais","Decimales","Decimals","Hamartarrak"],"0,25 = 1/4 ; 1/2 = 0,5 ; 0,5 · 0,2 = 0,1"],
 [["Comparar","Comparar","Comparar","Konparatu"],["mesmo denominador: gaña o numerador maior","mismo denominador: gana el numerador mayor","mateix denominador: guanya el numerador més gran","izendatzaile bera: zenbakitzaile handiena"]]]},
"1eso/mat|1|1":{s:["Porcentaxes e descontos","Porcentajes y descuentos","Percentatges i descomptes","Ehunekoak eta deskontuak"],r:[
 ["10 %","50 · 10 : 100 = 5"],
 ["50 %",["a metade (1/2)","la mitad (1/2)","la meitat (1/2)","erdia (1/2)"]],
 [["Desconto","Descuento","Descompte","Deskontua"],"80 € − 20 % → 80 − 16 = 64 €"],
 [["Directa","Directa","Directa","Zuzena"],["o dobre de lapis, o dobre de prezo","el doble de lápices, el doble de precio","el doble de llapis, el doble de preu","arkatz bikoitza, prezio bikoitza"]],
 ["+10 % −10 %",["100 → 110 → 99 (non volve a 100)","100 → 110 → 99 (no vuelve a 100)","100 → 110 → 99 (no torna a 100)","100 → 110 → 99 (ez da 100era itzultzen)"]]]},
"1eso/mat|2|0":{s:["Despexar a x","Despejar la x","Aïllar la x","x bakandu"],r:[
 [["Suma → resta","Suma → resta","Suma → resta","Batu → kendu"],"x + 5 = 12 → x = 7"],
 [["Multiplica → divide","Multiplica → divide","Multiplica → divideix","Biderkatu → zatitu"],"2x = 18 → x = 9"],
 [["Dous pasos","Dos pasos","Dos passos","Bi urrats"],"3x − 4 = 8 → 3x = 12 → x = 4"],
 [["Comproba","Comprueba","Comprova","Egiaztatu"],["pon o valor no lugar da x","pon el valor en lugar de la x","posa el valor en lloc de la x","jarri balioa x-ren lekuan"]]]},
"1eso/mat|2|1":{s:["Perímetros e áreas","Perímetros y áreas","Perímetres i àrees","Perimetroak eta azalerak"],r:[
 [["Perímetro","Perímetro","Perímetre","Perimetroa"],["suma dos lados: 3 + 4 + 3 + 4 = 14","suma de los lados: 3 + 4 + 3 + 4 = 14","suma dels costats: 3 + 4 + 3 + 4 = 14","aldeen batura: 3 + 4 + 3 + 4 = 14"]],
 [["Cadrado","Cuadrado","Quadrat","Karratua"],"A = l · l → 5 · 5 = 25 cm²"],
 [["Rectángulo","Rectángulo","Rectangle","Laukizuzena"],"A = b · a → 2 · 5 = 10 cm²"],
 [["Triángulo","Triángulo","Triangle","Triangelua"],"A = b · a : 2 → 6 · 4 : 2 = 12 cm²"]]},
"1eso/mat|2|2":{s:["Media, moda e mediana","Media, moda y mediana","Mitjana, moda i mediana","Batez bestekoa, moda eta mediana"],r:[
 [["Media","Media","Mitjana","Batez bestekoa"],["suma : número de datos","suma : número de datos","suma : nombre de dades","batura : datu kopurua"]],
 [["Moda","Moda","Moda","Moda"],["o dato que máis se repite","el dato que más se repite","la dada que més es repeteix","gehien errepikatzen den datua"]],
 [["Mediana","Mediana","Mediana","Mediana"],["o do medio, cos datos ordenados","el del medio, con los datos ordenados","la del mig, amb les dades ordenades","erdikoa, datuak ordenatuta"]],
 [["Exemplo","Ejemplo","Exemple","Adibidea"],["1, 2, 9 → media 4 · mediana 2","1, 2, 9 → media 4 · mediana 2","1, 2, 9 → mitjana 4 · mediana 2","1, 2, 9 → batez bestekoa 4 · mediana 2"]]]},

"1eso/td|0|0":{s:["As fases dun proxecto","Las fases de un proyecto","Les fases d'un projecte","Proiektu baten faseak"],r:[
 [["Fases","Fases","Fases","Faseak"],["problema → ideas → deseño → planificación → construción → avaliación","problema → ideas → diseño → planificación → construcción → evaluación","problema → idees → disseny → planificació → construcció → avaluació","arazoa → ideiak → diseinua → plangintza → eraikuntza → ebaluazioa"]],
 [["Ao final","Al final","Al final","Amaieran"],["avaliar: funciona? como mellorar?","evaluar: ¿funciona? ¿cómo mejorar?","avaluar: funciona? com millorar-ho?","ebaluatu: badabil? nola hobetu?"]]]},
"1eso/td|0|1":{s:["Materiais e ferramentas","Materiales y herramientas","Materials i eines","Materialak eta tresnak"],r:[
 [["Madeira","Madera","Fusta","Egurra"],["do tronco · aglomerado = anacos + cola","del tronco · aglomerado = trozos + cola","del tronc · aglomerat = trossos + cola","enborretik · aglomeratua = zatiak + kola"]],
 [["Férricos","Férricos","Fèrrics","Burdinazkoak"],["aceiro = ferro + carbono","acero = hierro + carbono","acer = ferro + carboni","altzairua = burdina + karbonoa"]],
 [["Non férricos","No férricos","No fèrrics","Ez-burdinazkoak"],["cobre conduce · aluminio lixeiro","cobre conduce · aluminio ligero","coure condueix · alumini lleuger","kobrea eroalea · aluminioa arina"]],
 [["Propiedades","Propiedades","Propietats","Propietateak"],["dúctil: fíos · maleable: láminas","dúctil: hilos · maleable: láminas","dúctil: fils · mal·leable: làmines","harikorra: hariak · xaflakorra: xaflak"]],
 [["Outros","Otros","Altres","Besteak"],["plástico: do petróleo · vidro: illante","plástico: del petróleo · vidrio: aislante","plàstic: del petroli · vidre: aïllant","plastikoa: petroliotik · beira: isolatzailea"]],
 [["Ferramentas","Herramientas","Eines","Tresnak"],["serra corta · lima rebaixa · martelo crava","sierra corta · lima rebaja · martillo clava","serra talla · llima rebaixa · martell clava","zerrak moztu · karrakak leundu · mailuak iltzatu"]]]},
"1eso/td|1|0":{s:["Vistas dun obxecto e escalas","Vistas de un objeto y escalas","Vistes d'un objecte i escales","Objektu baten bistak eta eskalak"],r:[
 [["Alzado","Alzado","Alçat","Altxaera"],["de fronte","de frente","de cara","aurretik"]],
 [["Planta","Planta","Planta","Oinplanoa"],["desde arriba","desde arriba","des de dalt","goitik"]],
 [["Perfil","Perfil","Perfil","Profila"],["de lado","de lado","de costat","albotik"]],
 [["Escala","Escala","Escala","Eskala"],["1:100 → 1 cm = 1 m · 2:1 amplía · 1:1 real","1:100 → 1 cm = 1 m · 2:1 amplía · 1:1 real","1:100 → 1 cm = 1 m · 2:1 amplia · 1:1 real","1:100 → 1 cm = 1 m · 2:1 handitu · 1:1 benetakoa"]]]},
"1eso/td|1|1":{s:["Esforzos e estruturas ríxidas","Esfuerzos y estructuras rígidas","Esforços i estructures rígides","Esfortzuak eta egitura zurrunak"],r:[
 [["Tracción","Tracción","Tracció","Trakzioa"],["estirar","estirar","estirar","tiratu"]],
 [["Compresión","Compresión","Compressió","Konpresioa"],["aplastar (patas da mesa)","aplastar (patas de la mesa)","aixafar (potes de la taula)","zapaldu (mahai-hankak)"]],
 [["Flexión","Flexión","Flexió","Makurdura"],["dobrar (viga con peso)","doblar (viga con peso)","doblegar (biga amb pes)","tolestu (habea pisuarekin)"]],
 [["Torsión","Torsión","Torsió","Bihurdura"],["xirar (chave)","girar (llave)","girar (clau)","biratu (giltza)"]],
 [["Triángulo","Triángulo","Triangle","Triangelua"],["non se deforma: torres eléctricas","no se deforma: torres eléctricas","no es deforma: torres elèctriques","ez da deformatzen: dorre elektrikoak"]]]},
"1eso/td|2|0":{s:["Partes do ordenador e redes","Partes del ordenador y redes","Parts de l'ordinador i xarxes","Ordenagailuaren atalak eta sareak"],r:[
 ["Hardware / software",["o que se toca / os programas","lo que se toca / los programas","el que es toca / els programes","ukitzen dena / programak"]],
 [["CPU","CPU","CPU","PUZ"],["executa as instrucións","ejecuta las instrucciones","executa les instruccions","aginduak exekutatzen ditu"]],
 [["RAM / disco","RAM / disco","RAM / disc","RAM / diskoa"],["temporal / garda os datos","temporal / guarda los datos","temporal / desa les dades","aldi baterako / datuak gorde"]],
 [["Entrada / saída","Entrada / salida","Entrada / sortida","Sarrera / irteera"],["teclado, rato / pantalla, impresora","teclado, ratón / pantalla, impresora","teclat, ratolí / pantalla, impressora","teklatua, sagua / pantaila, inprimagailua"]],
 [["Router","Router","Router","Bideratzailea"],["casa ↔ internet (cable ou wifi)","casa ↔ internet (cable o wifi)","casa ↔ internet (cable o wifi)","etxea ↔ internet (kablea edo wifia)"]]]},
"1eso/td|2|1":{s:["Algoritmos, bucles e condicionais","Algoritmos, bucles y condicionales","Algorismes, bucles i condicionals","Algoritmoak, begiztak eta baldintzak"],r:[
 [["Algoritmo","Algoritmo","Algorisme","Algoritmoa"],["receita de pasos en orde","receta de pasos en orden","recepta de passos en ordre","urratsen errezeta ordenatua"]],
 [["Bucle","Bucle","Bucle","Begizta"],["repetir · por sempre","repetir · por siempre","repetir · per sempre","errepikatu · betiko"]],
 [["Condicional","Condicional","Condicional","Baldintza"],["se… entón","si… entonces","si… aleshores","baldin… orduan"]],
 [["Orde","Orden","Ordre","Ordena"],["se cambia, cambia o resultado","si cambia, cambia el resultado","si canvia, canvia el resultat","aldatuz gero, emaitza aldatzen da"]]]},

"1eso/ef|0|0":{s:["Capacidades físicas e saúde","Capacidades físicas y salud","Capacitats físiques i salut","Gaitasun fisikoak eta osasuna"],r:[
 [["Capacidades","Capacidades","Capacitats","Gaitasunak"],["resistencia, forza, velocidade, flexibilidade","resistencia, fuerza, velocidad, flexibilidad","resistència, força, velocitat, flexibilitat","erresistentzia, indarra, abiadura, malgutasuna"]],
 [["Resistencia","Resistencia","Resistència","Erresistentzia"],["correr moito tempo a ritmo suave","correr mucho tiempo a ritmo suave","córrer molt de temps a ritme suau","denbora luzez korrika erritmo leunean"]],
 [["Pulso","Pulso","Pols","Pultsua"],["boneca (radial) ou pescozo (carótida)","muñeca (radial) o cuello (carótida)","canell (radial) o coll (caròtide)","eskumuturra (erradiala) edo lepoa (karotida)"]],
 [["Estirar","Estirar","Estirar","Luzatu"],["suave e mantido, sen rebotes","suave y mantenido, sin rebotes","suau i mantingut, sense rebots","leun eta mantendua, errebote gabe"]],
 [["Saúde","Salud","Salut","Osasuna"],["60 min ao día · auga · durmir","60 min al día · agua · dormir","60 min al dia · aigua · dormir","60 min egunean · ura · lo egin"]]]},
"1eso/ef|0|1":{s:["Para que serve quecer","Para qué sirve calentar","Per a què serveix escalfar","Zertarako den beroketa"],r:[
 [["Prepara","Prepara","Prepara","Prestatzen ditu"],["músculos, corazón e articulacións","músculos, corazón y articulaciones","músculs, cor i articulacions","giharrak, bihotza eta artikulazioak"]],
 [["Para","Para","Per a","Zertarako"],["subir a temperatura e evitar lesións","subir la temperatura y evitar lesiones","pujar la temperatura i evitar lesions","tenperatura igo eta lesioak saihestu"]]]},
"1eso/ef|1|0":{s:["Xogadores e regras básicas","Jugadores y reglas básicas","Jugadors i regles bàsiques","Jokalariak eta oinarrizko arauak"],r:[
 [["Xogadores","Jugadores","Jugadors","Jokalariak"],["basket e fútbol sala 5 · voli 6 · balonmán 7 · fútbol 11","básquet y fútbol sala 5 · vóley 6 · balonmano 7 · fútbol 11","bàsquet i futbol sala 5 · vòlei 6 · handbol 7 · futbol 11","saskia eta areto-futbola 5 · boleibola 6 · eskubaloia 7 · futbola 11"]],
 [["Voleibol","Voleibol","Voleibol","Boleibola"],["3 toques · ninguén repite · recepción co antebrazo","3 toques · nadie repite · recepción con el antebrazo","3 tocs · ningú repeteix · recepció amb l'avantbraç","3 ukitu · inork ez errepikatu · harrera besaurrearekin"]],
 [["Baloncesto","Baloncesto","Bàsquet","Saskibaloia"],["tiro libre 1 · dentro 2 · fóra 3 · pasos e dobres = falta","tiro libre 1 · dentro 2 · fuera 3 · pasos y dobles = falta","tir lliure 1 · dins 2 · fora 3 · passes i dobles = falta","jaurtiketa librea 1 · barruan 2 · kanpoan 3 · urratsak eta bikoitzak = falta"]],
 [["Balonmán","Balonmano","Handbol","Eskubaloia"],["área de 6 m só para o porteiro","área de 6 m solo para el portero","àrea de 6 m només per al porter","6 m-ko area atezainarentzat soilik"]],
 [["Xogo limpo","Juego limpio","Joc net","Joko garbia"],["respecto por riba do resultado","respeto por encima del resultado","respecte per sobre del resultat","errespetua emaitzaren gainetik"]]]},
"1eso/ef|1|1":{s:["Moverse e manexar a pelota","Moverse y manejar la pelota","Moure's i manejar la pilota","Mugitu eta pilota erabili"],r:[
 [["Básicas","Básicas","Bàsiques","Oinarrizkoak"],["desprazarse, saltar, xirar, lanzar, recibir","desplazarse, saltar, girar, lanzar, recibir","desplaçar-se, saltar, girar, llançar, rebre","lekualdatu, jauzi egin, biratu, jaurti, jaso"]],
 [["Coa pelota","Con la pelota","Amb la pilota","Pilotarekin"],["lanzar, recibir, botar, conducir","lanzar, recibir, botar, conducir","llançar, rebre, botar, conduir","jaurti, jaso, botatu, gidatu"]]]},
"1eso/ef|2|0":{s:["Comunicar co corpo","Comunicar con el cuerpo","Comunicar amb el cos","Gorputzarekin komunikatu"],r:[
 [["Expresión","Expresión","Expressió","Adierazpena"],["xestos, posturas e movementos","gestos, posturas y movimientos","gestos, postures i moviments","keinuak, jarrerak eta mugimenduak"]],
 [["Mímica","Mímica","Mímica","Mimika"],["sen palabras","sin palabras","sense paraules","hitzik gabe"]],
 [["Cara","Cara","Cara","Aurpegia"],["a parte máis expresiva","la parte más expresiva","la part més expressiva","atalik adierazkorrena"]]]},
"1eso/ef|2|1":{s:["Orientarse no monte","Orientarse en el monte","Orientar-se a la muntanya","Mendian orientatu"],r:[
 [["Brúxula","Brújula","Brúixola","Iparrorratza"],["apunta ao norte · mapa co norte arriba","apunta al norte · mapa con el norte arriba","apunta al nord · mapa amb el nord a dalt","iparraldera · mapa iparraldea goian"]],
 [["Sol","Sol","Sol","Eguzkia"],["sae no leste, ponse no oeste · ao mediodía, ao sur","sale por el este, se pone por el oeste · a mediodía, al sur","surt per l'est, es pon per l'oest · al migdia, al sud","ekialdean atera, mendebaldean sartu · eguerdian, hegoan"]],
 [["Sinais","Señales","Senyals","Seinaleak"],["PR branco-amarelo · GR branco-vermello · X = por aí non","PR blanco-amarillo · GR blanco-rojo · X = por ahí no","PR blanc-groc · GR blanc-vermell · X = per aquí no","PR zuri-horia · GR zuri-gorria · X = hortik ez"]],
 [["Orientación","Orientación","Orientació","Orientazioa"],["todas as balizas, en orde e rápido","todas las balizas, en orden y rápido","totes les fites, en ordre i ràpid","baliza guztiak, ordenan eta azkar"]],
 [["Normas","Normas","Normes","Arauak"],["non deixar rastro · avisar da ruta","no dejar rastro · avisar de la ruta","no deixar rastre · avisar de la ruta","arrastorik ez utzi · ibilbidea jakinarazi"]]]},

"1eso/xh|1|0":{s:["Paleolítico, Neolítico e Metais","Paleolítico, Neolítico y Metales","Paleolític, Neolític i Metalls","Paleolitoa, Neolitoa eta Metalak"],r:[
 [["Paleolítico","Paleolítico","Paleolític","Paleolitoa"],["nómades · caza e recolección · pedra tallada","nómadas · caza y recolección · piedra tallada","nòmades · caça i recol·lecció · pedra tallada","nomadak · ehiza eta bilketa · harri landua"]],
 [["Neolítico","Neolítico","Neolític","Neolitoa"],["sedentarios · agricultura e gandaría","sedentarios · agricultura y ganadería","sedentaris · agricultura i ramaderia","sedentarioak · nekazaritza eta abeltzaintza"]],
 [["Metais","Metales","Metalls","Metalak"],["cobre → bronce → ferro","cobre → bronce → hierro","coure → bronze → ferro","kobrea → brontzea → burdina"]]]},
"1eso/xh|1|1":{s:["As primeiras civilizacións","Las primeras civilizaciones","Les primeres civilitzacions","Lehen zibilizazioak"],r:[
 ["Mesopotamia",["«entre ríos»: Tigris e Éufrates · escritura cuneiforme","«entre ríos»: Tigris y Éufrates · escritura cuneiforme","«entre rius»: Tigris i Eufrates · escriptura cuneïforme","«ibaien artean»: Tigris eta Eufrates · idazkera kuneiformea"]],
 ["Hammurabi",["código de leis (Babilonia)","código de leyes (Babilonia)","codi de lleis (Babilònia)","lege-kodea (Babilonia)"]],
 [["Exipto","Egipto","Egipte","Egipto"],["o Nilo fertiliza · xeroglíficos","el Nilo fertiliza · jeroglíficos","el Nil fertilitza · jeroglífics","Niloak ongarritzen du · hieroglifikoak"]],
 [["Faraón","Faraón","Faraó","Faraoia"],["rei e deus · pirámides = tumbas","rey y dios · pirámides = tumbas","rei i déu · piràmides = tombes","errege eta jainko · piramideak = hilobiak"]]]},
"1eso/xh|2|0":{s:["Democracia, xogos e deuses","Democracia, juegos y dioses","Democràcia, jocs i déus","Demokrazia, jokoak eta jainkoak"],r:[
 [["Atenas","Atenas","Atenes","Atenas"],["democracia: votan os cidadáns (non mulleres nin escravos)","democracia: votan los ciudadanos (no mujeres ni esclavos)","democràcia: voten els ciutadans (no dones ni esclaus)","demokrazia: hiritarrek bozkatu (ez emakumeek, ez esklaboek)"]],
 [["Olimpíadas","Olimpiadas","Olimpíades","Olinpiadak"],["en Olimpia · cada 4 anos · desde o 776 a. C.","en Olimpia · cada 4 años · desde el 776 a. C.","a Olímpia · cada 4 anys · des del 776 aC","Olinpian · 4 urtean behin · K.a. 776tik"]],
 [["Deuses","Dioses","Déus","Jainkoak"],["Zeus (Olimpo) · Poseidón (mar) · Hades (inframundo)","Zeus (Olimpo) · Poseidón (mar) · Hades (inframundo)","Zeus (Olimp) · Posidó (mar) · Hades (inframón)","Zeus (Olinpo) · Poseidon (itsasoa) · Hades (lurpekoa)"]]]},
"1eso/xh|2|1":{s:["Etapas, emperadores e latín","Etapas, emperadores y latín","Etapes, emperadors i llatí","Aroak, enperadoreak eta latina"],r:[
 [["Etapas","Etapas","Etapes","Aroak"],["monarquía → república → imperio","monarquía → república → imperio","monarquia → república → imperi","monarkia → errepublika → inperioa"]],
 [["Augusto","Augusto","August","Augusto"],["1º emperador (27 a. C.) · César foi ditador","1.er emperador (27 a. C.) · César fue dictador","1r emperador (27 aC) · Cèsar va ser dictador","1. enperadorea (K.a. 27) · Zesar diktadorea"]],
 [["Latín","Latín","Llatí","Latina"],["→ galego, castelán, catalán, portugués…","→ gallego, castellano, catalán, portugués…","→ gallec, castellà, català, portuguès…","→ galiziera, gaztelania, katalana, portugesa…"]]]},
"1eso/xh|2|2":{s:["Castros e restos romanos en Galicia","Castros y restos romanos en Galicia","Castres i restes romanes a Galícia","Kastroak eta erromatar aztarnak Galizian"],r:[
 [["Castros","Castros","Castres","Kastroak"],["en outeiros · murallas · casas circulares de pedra","en colinas · murallas · casas circulares de piedra","en turons · muralles · cases circulars de pedra","muinoetan · harresiak · harrizko etxe biribilak"]],
 [["Torre de Hércules","Torre de Hércules","Torre d'Hèrcules","Herkulesen dorrea"],["único faro romano que funciona","único faro romano que funciona","únic far romà que funciona","martxan dagoen erromatar itsasargi bakarra"]],
 ["Lugo",["muralla romana enteira · Patrimonio","muralla romana entera · Patrimonio","muralla romana sencera · Patrimoni","erromatar harresi osoa · Ondarea"]],
 [["Cidades","Ciudades","Ciutats","Hiriak"],"Brigantium (A Coruña) · Iria Flavia (Padrón)"]]},

"1eso/lcl|0|0":{s:"Quién habla, a quién y cómo",r:[["Emisor","envía el mensaje"],["Receptor","lo recibe"],["Canal","el medio: aire, papel, pantalla"],["Código","los signos (deben compartirlo)"]]},
"1eso/lcl|0|1":{s:"Para qué sirve cada palabra",r:[["Sustantivo","nombra: casa · propio con mayúscula: Lucía"],["Adjetivo","dice cómo es y concuerda: casas blancas"],["Verbo","acción: correr (infinitivo)"],["Demostrativo","distancia: este, ese, aquel"],["Adverbio -mente","modo · no varía"]]},
"1eso/lcl|0|2":{s:"Contar, sentir o representar",r:[["Narrativa","cuenta historias con un narrador"],["Lírica","expresa sentimientos"],["Teatro","dramático: para representar"]]},
"1eso/lcl|1|0":{s:"Tiempos y personas del verbo",r:[["Pret. perf. simple","comí, comiste, comió…"],["Futuro","cantaré, cantarás, cantará…"],["Personas","vosotros cantáis = 2.ª plural"],["Irregular","tener: tengo, tuve, tendré"]]},
"1eso/lcl|1|1":{s:"Cuándo lleva tilde",r:[["Agudas","tilde si acaban en vocal, -n o -s: canción"],["Llanas","tilde si NO acaban así: árbol, lápiz"],["Esdrújulas","siempre: música, pájaro"],["Ojo","examen sin tilde · exámenes con tilde"]]},
"1eso/lcl|1|2":{s:"Quién cuenta y en qué orden",r:[["Narrador","voz inventada por el autor"],["Omnisciente","lo sabe todo · 3.ª persona"],["Estructura","planteamiento → nudo → desenlace"]]},
"1eso/lcl|2|0":{s:"Sujeto, predicado y verbo",r:[["Oración","sujeto + predicado (con verbo)"],["Núcleo","del predicado: el verbo"],["Concordancia","sujeto y verbo: número y persona"],["Frase","sin verbo no es oración"]]},
"1eso/lcl|2|1":{s:"Describir, narrar y dialogar",r:[["Describir","cómo es algo"],["Narrar","lo que pasa"],["Diálogo","hablan dos o más"],["Monólogo","habla uno solo"]]},
"1eso/lcl|2|2":{s:"Versos, rimas y figuras",r:[["Rima","asonante: vocales (casa/mala) · consonante: todo (canción/corazón)"],["Medida","arte menor ≤ 8 · mayor ≥ 9 · octosílabo: romances"],["Símil / metáfora","como estrellas / son estrellas"],["Personificación","cosas con rasgos humanos"],["Teatro","monólogo: uno · diálogo: varios"]]},

"1eso/lgl|0|0":{s:"Quen fala, a quen e como",r:[["Emisor","envía a mensaxe"],["Receptor","recíbea"],["Canal","o medio: aire, papel, pantalla"],["Código","os signos (compártense)"]]},
"1eso/lgl|0|1":{s:"Para que serve cada palabra",r:[["Substantivo","nomea: casa, can"],["Adxectivo","di como é e concorda: casas brancas"],["Verbo","acción: correr (infinitivo)"],["Xénero","can → cadela"],["Plural -al","animal → animais"]]},
"1eso/lgl|0|2":{s:"Contar, sentir ou representar",r:[["Lírica","sentimentos"],["Narrativa","contar historias"],["Dramática","teatro, para representar"]]},
"1eso/lgl|1|0":{s:"Tempos verbais e irregulares",r:[["Copretérito","cantaba, cantabas, cantaba…"],["Pretérito","facer: fixen, fixeches, fixo…"],["Ter","teño, tes, ten · tiven, tivo"],["Futuro","cantarei, cantarás, cantará…"]]},
"1eso/lgl|1|1":{s:"Til e palabras que se escriben distinto",r:[["Agudas","til se rematan en vogal, -n, -s, -ns"],["Esdrúxulas","sempre: música, páxaro"],["-cc-","acción, lección, colección"],["Ollo","exame, imaxe (sen -n nin til)"]]},
"1eso/lgl|1|2":{s:"Quen conta e en que orde",r:[["Narrador","voz creada polo autor"],["Tipos","interno (1ª persoa) · externo (3ª)"],["Estrutura","presentación → nó → desenlace"]]},
"1eso/lgl|2|0":{s:"Suxeito, predicado e tipos",r:[["Oración","suxeito + predicado (con verbo)"],["Núcleo","do predicado: o verbo"],["Concordancia","suxeito e verbo: número e persoa"],["Exhortativa","ordes e pedimentos"]]},
"1eso/lgl|2|1":{s:"Os falares do galego",r:[["Variedades","todas igual de válidas"],["Gheada","occidente e centro"],["Seseo","sobre todo no occidente"],["Orixe","galego-portugués (Idade Media)"],["Onde","Galicia + zonas de Asturias, León e Zamora"]]},
"1eso/lgl|2|2":{s:"Versos, estrofas e teatro",r:[["Verso","cada liña"],["Estrofa","grupo de versos"],["Rima","sons iguais ao final"],["Acoutacións","en cursiva ou entre parénteses"]]},

"1eso/le|0|0":{s:"What you do vs what you're doing",r:[["Present simple","routines: I play · he plays (+s)"],["Not / questions","don't, doesn't · Do…? Does…? + base form"],["Present continuous","now: am / is / are + -ing"],["Clues","now, at the moment → continuous"]]},
"1eso/le|0|1":{s:"Family words",r:[["Grandparents","your parents' parents"],["Uncle / aunt","your parent's brother / sister"],["Cousins","your uncle's and aunt's children"],["Niece / nephew","your sister's daughter / son"]]},
"1eso/le|1|0":{s:"Talking about the past",r:[["Regular","+ -ed: played"],["Irregular","go → went · eat → ate · buy → bought · bring → brought"],["Questions","Did + subject + base form?"],["Negative","didn't + base form"]]},
"1eso/le|1|1":{s:"Shops and food",r:[["Baker's","bread, cakes"],["Butcher's","meat"],["Greengrocer's","fruit, vegetables (carrots, onions)"],["Library / bookshop","borrow / buy books"],["Post office","stamps"]]},
"1eso/le|2|0":{s:"Comparing things",r:[["Short","big → bigger → the biggest"],["Long","more / the most + adjective"],["Irregular","good → better → best · bad → worse → worst"],["Equal","as + adjective + as"]]},
"1eso/le|2|1":{s:"Plans for the future",r:[["Form","am / is / are going to + base form"],["Use","plans and intentions"],["Also","predictions you can see coming"]]},

"1eso/le2|0|0":{s:"Saluer et se présenter",r:[["S'appeler","je m'appelle, tu t'appelles"],["L'âge","j'ai douze ans (avoir)"],["Saluer","bonjour · bonsoir · bonne nuit · au revoir"],["Politesse","merci · s'il vous plaît"],["Pays","en Espagne · au Portugal · à Paris"]]},
"1eso/le2|0|1":{s:"Le, la, un, une",r:[["Définis","le (m) · la (f) · l' (voyelle) · les (pl)"],["Indéfinis","un · une · des"],["Pluriel","les maisons (+ -s)"]]},
"1eso/le2|1|0":{s:"Conjuguer les verbes en -er",r:[["Parler","je parle, tu parles, il parle"],["Pluriel","nous -ons · vous -ez · ils -ent (muet)"],["Négation","ne + verbe + pas"]]},
"1eso/le2|1|1":{s:"La famille et la maison",r:[["Famille","grands-parents · oncle, tante · cousin, cousine"],["Pièces","chambre : dormir · cuisine : cuisiner · salle de bains : se laver"]]},
"1eso/le2|2|0":{s:"Dire ce qu'on va faire",r:[["Futur proche","aller + infinitif"],["Aller","je vais, tu vas, il va, nous allons, vous allez, ils vont"],["Exemple","nous allons manger"]]},
"1eso/le2|2|1":{s:"Loisirs et magasins",r:[["Jouer","à + sport (au foot) · de + instrument (du piano)"],["Magasins","boulangerie : pain · pharmacie : médicaments"],["Gare","on y prend le train"]]}
};
const SUB={
"1eso/bx|0|0":["Os planetas e a súa orde","Los planetas y su orden","Els planetes i el seu ordre","Planetak eta haien ordena"],
"1eso/bx|0|1":["As capas da Terra","Las capas de la Tierra","Les capes de la Terra","Lurraren geruzak"],
"1eso/bx|0|2":["Dureza e tipos de rochas","Dureza y tipos de rocas","Duresa i tipus de roques","Gogortasuna eta arroka motak"],
"1eso/bx|1|0":["As partes da célula","Las partes de la célula","Les parts de la cèl·lula","Zelularen atalak"],
"1eso/bx|1|1":["Os reinos dos seres vivos","Los reinos de los seres vivos","Els regnes dels éssers vius","Izaki bizidunen erreinuak"],
"1eso/bx|1|2":["Bacterias, virus e fungos","Bacterias, virus y hongos","Bacteris, virus i fongs","Bakterioak, birusak eta onddoak"],
"1eso/bx|2|0":["Partes da planta e fotosíntese","Partes de la planta y fotosíntesis","Parts de la planta i fotosíntesi","Landarearen atalak eta fotosintesia"],
"1eso/bx|2|1":["Vertebrados e invertebrados","Vertebrados e invertebrados","Vertebrats i invertebrats","Ornodunak eta ornogabeak"],
"1eso/bx|2|2":["Quen come a quen","Quién come a quién","Qui es menja qui","Nork nor jaten duen"],
"1eso/xh|0|0":["Paralelos, meridianos e coordenadas","Paralelos, meridianos y coordenadas","Paral·lels, meridians i coordenades","Paraleloak, meridianoak eta koordenatuak"],
"1eso/xh|0|1":["Ríos, montañas e océanos","Ríos, montañas y océanos","Rius, muntanyes i oceans","Ibaiak, mendiak eta ozeanoak"],
"1eso/xh|0|2":["Os climas de España","Los climas de España","Els climes d'Espanya","Espainiako klimak"],
"1eso/epva|0|0":["Cos que se fai unha imaxe","Con qué se hace una imagen","Amb què es fa una imatge","Zerekin egiten den irudi bat"],
"1eso/epva|0|1":["Primarias, mesturas e círculo cromático","Primarios, mezclas y círculo cromático","Primaris, mescles i cercle cromàtic","Primarioak, nahasketak eta kolore-zirkulua"],
"1eso/epva|1|0":["Mediatriz, bisectriz e paralelas","Mediatriz, bisectriz y paralelas","Mediatriu, bisectriu i paral·leles","Erdibitzailea, erdikaria eta paraleloak"],
"1eso/epva|1|1":["Simetría e texturas","Simetría y texturas","Simetria i textures","Simetria eta testurak"],
"1eso/epva|2|0":["Cómic: bocadillos e cartelas","Cómic: bocadillos y cartelas","Còmic: bafarades i cartel·les","Komikia: bunbuiloak eta kartelak"],
"1eso/epva|2|1":["Planos e ángulos de cámara","Planos y ángulos de cámara","Plans i angles de càmera","Planoak eta kamera-angeluak"]
};
const CLI={gl:0,es:1,ca:2,eu:3};
const cpick=(v,lg)=>typeof v==='string'?v:v[CLI[lg]??0];
const chuSub=(key,lg)=>{const c=CHU[key];if(c)return cpick(c.s,lg);const s=SUB[key];return s?cpick(s,lg):''};
const chuRows=(key,lg)=>{const c=CHU[key];return c?`<div class="crows">${c.r.map(([l,v])=>`<div class="crow"><b>${cpick(l,lg)}</b><span>${cpick(v,lg)}</span></div>`).join('')}</div>`:''};
