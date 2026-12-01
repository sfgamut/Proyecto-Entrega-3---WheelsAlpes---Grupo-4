// Wheels Alpes - Entrega 3 - Poblacion completa (datos extraidos de Oracle + generador)
// Pegar TODO este archivo en el shell de Compass, con la base del grupo en uso.
var DATOS = `
P|1000000001|Laura Morales|1|Universidad de Los Alpes|1|Chapinero
P|1000000002|Camila Arango|1|Universidad de Los Alpes|4|Teusaquillo
P|1000000003|Jose Jaramillo|2|Universidad Central|7|Fontibon
P|1000000004|Luis Gomez|2|Universidad Central|10|La Candelaria
P|1000000005|Luisa Castillo|3|Universidad de Colombia|3|Suba
P|1000000006|Carlos Sanchez|3|Universidad de Colombia|6|Engativa
P|1000000007|Luisa Fonseca|4|Universidad Mayor|9|Santa Fe
P|1000000008|Maria Martinez|4|Universidad Mayor|2|Usaquen
P|1000000009|Simon Londoño|5|Universidad de Catolica|5|Barrios Unidos
P|1000000010|Camilo Sanchez|5|Universidad de Catolica|8|Kennedy
P|1000000011|Estudiante11 Prueba11|1|Universidad de Los Alpes|1|Chapinero
P|1000000012|Estudiante12 Prueba12|1|Universidad de Los Alpes|4|Teusaquillo
P|1000000013|Estudiante13 Prueba13|2|Universidad Central|7|Fontibon
P|1000000014|Estudiante14 Prueba14|2|Universidad Central|10|La Candelaria
P|1000000015|Estudiante15 Prueba15|3|Universidad de Colombia|3|Suba
P|1000000016|Estudiante16 Prueba16|3|Universidad de Colombia|6|Engativa
P|1000000017|Estudiante17 Prueba17|4|Universidad Mayor|9|Santa Fe
P|1000000018|Estudiante18 Prueba18|4|Universidad Mayor|2|Usaquen
P|1000000019|Estudiante19 Prueba19|5|Universidad de Catolica|5|Barrios Unidos
P|1000000020|Estudiante20 Prueba20|5|Universidad de Catolica|8|Kennedy
P|1000000021|Estudiante21 Prueba21|1|Universidad de Los Alpes||
P|1000000022|Estudiante22 Prueba22|1|Universidad de Los Alpes||
P|1000000023|Estudiante23 Prueba23|2|Universidad Central||
P|1000000024|Estudiante24 Prueba24|2|Universidad Central||
P|1000000025|Estudiante25 Prueba25|3|Universidad de Colombia||
P|1000000026|Estudiante26 Prueba26|3|Universidad de Colombia||
P|1000000027|Estudiante27 Prueba27|4|Universidad Mayor||
P|1000000028|Estudiante28 Prueba28|4|Universidad Mayor||
P|1000000029|Estudiante29 Prueba29|5|Universidad de Catolica||
P|1000000030|Estudiante30 Prueba30|5|Universidad de Catolica||
P|1000000031|Estudiante31 Prueba31|1|Universidad de Los Alpes||
P|1000000032|Estudiante32 Prueba32|1|Universidad de Los Alpes||
P|1000000033|Estudiante33 Prueba33|2|Universidad Central||
P|1000000034|Estudiante34 Prueba34|2|Universidad Central||
P|1000000035|Estudiante35 Prueba35|3|Universidad de Colombia||
P|1000000036|Estudiante36 Prueba36|3|Universidad de Colombia||
P|1000000037|Estudiante37 Prueba37|4|Universidad Mayor||
P|1000000038|Estudiante38 Prueba38|4|Universidad Mayor||
P|1000000039|Estudiante39 Prueba39|5|Universidad de Catolica||
P|1000000040|Estudiante40 Prueba40|5|Universidad de Catolica||
P|1000000041|Estudiante41 Prueba41|1|Universidad de Los Alpes||
P|1000000042|Estudiante42 Prueba42|1|Universidad de Los Alpes||
P|1000000043|Estudiante43 Prueba43|2|Universidad Central||
P|1000000044|Estudiante44 Prueba44|2|Universidad Central||
P|1000000045|Estudiante45 Prueba45|3|Universidad de Colombia||
P|1000000046|Estudiante46 Prueba46|3|Universidad de Colombia||
P|1000000047|Estudiante47 Prueba47|4|Universidad Mayor||
P|1000000048|Estudiante48 Prueba48|4|Universidad Mayor||
P|1000000049|Estudiante49 Prueba49|5|Universidad de Catolica||
P|1000000050|Estudiante50 Prueba50|5|Universidad de Catolica||
P|1000000051|Estudiante51 Prueba51|1|Universidad de Los Alpes||
P|1000000052|Estudiante52 Prueba52|1|Universidad de Los Alpes||
P|1000000053|Estudiante53 Prueba53|2|Universidad Central||
P|1000000054|Estudiante54 Prueba54|2|Universidad Central||
P|1000000055|Estudiante55 Prueba55|3|Universidad de Colombia||
P|1000000056|Estudiante56 Prueba56|3|Universidad de Colombia||
P|1000000057|Estudiante57 Prueba57|4|Universidad Mayor||
P|1000000058|Estudiante58 Prueba58|4|Universidad Mayor||
P|1000000059|Estudiante59 Prueba59|5|Universidad de Catolica||
P|1000000060|Estudiante60 Prueba60|5|Universidad de Catolica||
P|1000000061|Estudiante61 Prueba61|1|Universidad de Los Alpes||
P|1000000062|Estudiante62 Prueba62|1|Universidad de Los Alpes||
P|1000000063|Estudiante63 Prueba63|2|Universidad Central||
P|1000000064|Estudiante64 Prueba64|2|Universidad Central||
P|1000000065|Estudiante65 Prueba65|3|Universidad de Colombia||
P|1000000066|Estudiante66 Prueba66|3|Universidad de Colombia||
P|1000000067|Estudiante67 Prueba67|4|Universidad Mayor||
P|1000000068|Estudiante68 Prueba68|4|Universidad Mayor||
P|1000000069|Estudiante69 Prueba69|5|Universidad de Catolica||
P|1000000070|Estudiante70 Prueba70|5|Universidad de Catolica||
P|1000000071|Estudiante71 Prueba71|1|Universidad de Los Alpes||
P|1000000072|Estudiante72 Prueba72|1|Universidad de Los Alpes||
P|1000000073|Estudiante73 Prueba73|2|Universidad Central||
P|1000000074|Estudiante74 Prueba74|2|Universidad Central||
P|1000000075|Estudiante75 Prueba75|3|Universidad de Colombia||
P|1000000076|Estudiante76 Prueba76|3|Universidad de Colombia||
P|1000000077|Estudiante77 Prueba77|4|Universidad Mayor||
P|1000000078|Estudiante78 Prueba78|4|Universidad Mayor||
P|1000000079|Estudiante79 Prueba79|5|Universidad de Catolica||
P|1000000080|Estudiante80 Prueba80|5|Universidad de Catolica||
P|1000000081|Estudiante81 Prueba81|1|Universidad de Los Alpes||
P|1000000082|Estudiante82 Prueba82|1|Universidad de Los Alpes||
P|1000000083|Estudiante83 Prueba83|2|Universidad Central||
P|1000000084|Estudiante84 Prueba84|2|Universidad Central||
P|1000000085|Estudiante85 Prueba85|3|Universidad de Colombia||
P|1000000086|Estudiante86 Prueba86|3|Universidad de Colombia||
P|1000000087|Estudiante87 Prueba87|4|Universidad Mayor||
P|1000000088|Estudiante88 Prueba88|4|Universidad Mayor||
P|1000000089|Estudiante89 Prueba89|5|Universidad de Catolica||
P|1000000090|Estudiante90 Prueba90|5|Universidad de Catolica||
P|1000000091|Estudiante91 Prueba91|1|Universidad de Los Alpes||
P|1000000092|Estudiante92 Prueba92|1|Universidad de Los Alpes||
P|1000000093|Estudiante93 Prueba93|2|Universidad Central||
P|1000000094|Estudiante94 Prueba94|2|Universidad Central||
P|1000000095|Estudiante95 Prueba95|3|Universidad de Colombia||
P|1000000096|Estudiante96 Prueba96|3|Universidad de Colombia||
P|1000000097|Estudiante97 Prueba97|4|Universidad Mayor||
P|1000000098|Estudiante98 Prueba98|4|Universidad Mayor||
P|1000000099|Estudiante99 Prueba99|5|Universidad de Catolica||
P|1000000100|Estudiante100 Prueba100|5|Universidad de Catolica||
P|1000000101|Estudiante101 Prueba101|1|Universidad de Los Alpes||
P|1000000102|Estudiante102 Prueba102|1|Universidad de Los Alpes||
P|1000000103|Estudiante103 Prueba103|2|Universidad Central||
P|1000000104|Estudiante104 Prueba104|2|Universidad Central||
P|1000000105|Estudiante105 Prueba105|3|Universidad de Colombia||
P|1000000106|Estudiante106 Prueba106|3|Universidad de Colombia||
P|1000000107|Estudiante107 Prueba107|4|Universidad Mayor||
P|1000000108|Estudiante108 Prueba108|4|Universidad Mayor||
P|1000000109|Estudiante109 Prueba109|5|Universidad de Catolica||
P|1000000110|Estudiante110 Prueba110|5|Universidad de Catolica||
P|1000000111|Estudiante111 Prueba111|1|Universidad de Los Alpes||
P|1000000112|Estudiante112 Prueba112|1|Universidad de Los Alpes||
P|1000000113|Estudiante113 Prueba113|2|Universidad Central||
P|1000000114|Estudiante114 Prueba114|2|Universidad Central||
P|1000000115|Estudiante115 Prueba115|3|Universidad de Colombia||
P|1000000116|Estudiante116 Prueba116|3|Universidad de Colombia||
P|1000000117|Estudiante117 Prueba117|4|Universidad Mayor||
P|1000000118|Estudiante118 Prueba118|4|Universidad Mayor||
P|1000000119|Estudiante119 Prueba119|5|Universidad de Catolica||
P|1000000120|Estudiante120 Prueba120|5|Universidad de Catolica||
P|1000000121|Estudiante121 Prueba121|1|Universidad de Los Alpes||
P|1000000122|Estudiante122 Prueba122|1|Universidad de Los Alpes||
P|1000000123|Estudiante123 Prueba123|2|Universidad Central||
P|1000000124|Estudiante124 Prueba124|2|Universidad Central||
P|1000000125|Estudiante125 Prueba125|3|Universidad de Colombia||
P|1000000126|Estudiante126 Prueba126|3|Universidad de Colombia||
P|1000000127|Estudiante127 Prueba127|4|Universidad Mayor||
P|1000000128|Estudiante128 Prueba128|4|Universidad Mayor||
P|1000000129|Estudiante129 Prueba129|5|Universidad de Catolica||
P|1000000130|Estudiante130 Prueba130|5|Universidad de Catolica||
P|1000000131|Estudiante131 Prueba131|1|Universidad de Los Alpes||
P|1000000132|Estudiante132 Prueba132|1|Universidad de Los Alpes||
P|1000000133|Estudiante133 Prueba133|2|Universidad Central||
P|1000000134|Estudiante134 Prueba134|2|Universidad Central||
P|1000000135|Estudiante135 Prueba135|3|Universidad de Colombia||
P|1000000136|Estudiante136 Prueba136|3|Universidad de Colombia||
P|1000000137|Estudiante137 Prueba137|4|Universidad Mayor||
P|1000000138|Estudiante138 Prueba138|4|Universidad Mayor||
P|1000000139|Estudiante139 Prueba139|5|Universidad de Catolica||
P|1000000140|Estudiante140 Prueba140|5|Universidad de Catolica||
P|1000000141|Estudiante141 Prueba141|1|Universidad de Los Alpes||
P|1000000142|Estudiante142 Prueba142|1|Universidad de Los Alpes||
P|1000000143|Estudiante143 Prueba143|2|Universidad Central||
P|1000000144|Estudiante144 Prueba144|2|Universidad Central||
P|1000000145|Estudiante145 Prueba145|3|Universidad de Colombia||
P|1000000146|Estudiante146 Prueba146|3|Universidad de Colombia||
P|1000000147|Estudiante147 Prueba147|4|Universidad Mayor||
P|1000000148|Estudiante148 Prueba148|4|Universidad Mayor||
P|1000000149|Estudiante149 Prueba149|5|Universidad de Catolica||
P|1000000150|Estudiante150 Prueba150|5|Universidad de Catolica||
P|1000000151|Estudiante151 Prueba151|1|Universidad de Los Alpes||
P|1000000152|Estudiante152 Prueba152|1|Universidad de Los Alpes||
P|1000000153|Estudiante153 Prueba153|2|Universidad Central||
P|1000000154|Estudiante154 Prueba154|2|Universidad Central||
P|1000000155|Estudiante155 Prueba155|3|Universidad de Colombia||
P|1000000156|Estudiante156 Prueba156|3|Universidad de Colombia||
P|1000000157|Estudiante157 Prueba157|4|Universidad Mayor||
P|1000000158|Estudiante158 Prueba158|4|Universidad Mayor||
P|1000000159|Estudiante159 Prueba159|5|Universidad de Catolica||
P|1000000160|Estudiante160 Prueba160|5|Universidad de Catolica||
P|1000000161|Estudiante161 Prueba161|1|Universidad de Los Alpes||
P|1000000162|Estudiante162 Prueba162|1|Universidad de Los Alpes||
P|1000000163|Estudiante163 Prueba163|2|Universidad Central||
P|1000000164|Estudiante164 Prueba164|2|Universidad Central||
P|1000000165|Estudiante165 Prueba165|3|Universidad de Colombia||
P|1000000166|Estudiante166 Prueba166|3|Universidad de Colombia||
P|1000000167|Estudiante167 Prueba167|4|Universidad Mayor||
P|1000000168|Estudiante168 Prueba168|4|Universidad Mayor||
P|1000000169|Estudiante169 Prueba169|5|Universidad de Catolica||
P|1000000170|Estudiante170 Prueba170|5|Universidad de Catolica||
P|1000000171|Pedro Ramirez|1|Universidad de Los Alpes||
R|1|1000000001|WHA001|2026-09-01T07:45:00|1000000021;1000000022;1000000023;1000000024
R|2|1000000001|WHA001|2026-09-02T07:45:00|1000000025;1000000026;1000000027;1000000028
R|3|1000000001|WHA001|2026-09-03T07:45:00|1000000029;1000000030;1000000031;1000000032
R|4|1000000001|WHA001|2026-09-04T07:45:00|1000000033;1000000034;1000000035
R|5|1000000002|WHA002|2026-09-01T07:45:00|1000000036;1000000037;1000000038;1000000039
R|6|1000000002|WHA002|2026-09-02T07:45:00|1000000040;1000000041;1000000042;1000000043
R|7|1000000002|WHA002|2026-09-03T07:45:00|1000000044;1000000045;1000000046;1000000047
R|8|1000000002|WHA002|2026-09-04T07:45:00|1000000048;1000000049;1000000050
R|9|1000000003|WHA003|2026-09-01T07:45:00|1000000051;1000000052;1000000053;1000000054
R|10|1000000003|WHA003|2026-09-02T07:45:00|1000000055;1000000056;1000000057;1000000058
R|11|1000000003|WHA003|2026-09-03T07:45:00|1000000059;1000000060;1000000061;1000000062
R|12|1000000003|WHA003|2026-09-04T07:45:00|1000000063;1000000064;1000000065
R|13|1000000004|WHA004|2026-09-01T07:45:00|1000000066;1000000067;1000000068;1000000069
R|14|1000000004|WHA004|2026-09-02T07:45:00|1000000070;1000000071;1000000072;1000000073
R|15|1000000004|WHA004|2026-09-03T07:45:00|1000000074;1000000075;1000000076;1000000077
R|16|1000000004|WHA004|2026-09-04T07:45:00|1000000078;1000000079;1000000080
R|17|1000000005|WHA005|2026-09-01T07:45:00|1000000081;1000000082;1000000083;1000000084
R|18|1000000005|WHA005|2026-09-02T07:45:00|1000000085;1000000086;1000000087;1000000088
R|19|1000000005|WHA005|2026-09-03T07:45:00|1000000089;1000000090;1000000091;1000000092
R|20|1000000005|WHA005|2026-09-04T07:45:00|1000000093;1000000094;1000000095
R|21|1000000006|WHA006|2026-09-01T07:45:00|1000000096;1000000097;1000000098;1000000099
R|22|1000000006|WHA006|2026-09-02T07:45:00|1000000100;1000000101;1000000102;1000000103
R|23|1000000006|WHA006|2026-09-03T07:45:00|1000000104;1000000105;1000000106;1000000107
R|24|1000000006|WHA006|2026-09-04T07:45:00|1000000108;1000000109;1000000110
R|25|1000000007|WHA007|2026-09-01T07:45:00|1000000111;1000000112;1000000113;1000000114
R|26|1000000007|WHA007|2026-09-02T07:45:00|1000000115;1000000116;1000000117;1000000118
R|27|1000000007|WHA007|2026-09-03T07:45:00|1000000119;1000000120;1000000121;1000000122
R|28|1000000007|WHA007|2026-09-04T07:45:00|1000000123;1000000124;1000000125
R|29|1000000008|WHA008|2026-09-01T07:45:00|1000000126;1000000127;1000000128;1000000129
R|30|1000000008|WHA008|2026-09-02T07:45:00|1000000130;1000000131;1000000132;1000000133
R|31|1000000008|WHA008|2026-09-03T07:45:00|1000000134;1000000135;1000000136;1000000137
R|32|1000000008|WHA008|2026-09-04T07:45:00|1000000138;1000000139;1000000140
R|33|1000000009|WHA009|2026-09-01T07:45:00|1000000141;1000000142;1000000143;1000000144
R|34|1000000009|WHA009|2026-09-02T07:45:00|1000000145;1000000146;1000000147;1000000148
R|35|1000000009|WHA009|2026-09-03T07:45:00|1000000149;1000000150;1000000151;1000000152
R|36|1000000009|WHA009|2026-09-04T07:45:00|1000000153;1000000154;1000000155
R|37|1000000010|WHA010|2026-09-01T07:45:00|1000000156;1000000157;1000000158;1000000159
R|38|1000000010|WHA010|2026-09-02T07:45:00|1000000160;1000000161;1000000162;1000000163
R|39|1000000010|WHA010|2026-09-03T07:45:00|1000000164;1000000165;1000000166;1000000167
R|40|1000000010|WHA010|2026-09-04T07:45:00|1000000168;1000000169;1000000170
R|41|1000000011|WHA011|2026-09-01T07:45:00|1000000021;1000000022;1000000023;1000000024
R|42|1000000011|WHA011|2026-09-02T07:45:00|1000000025;1000000026;1000000027;1000000028
R|43|1000000011|WHA011|2026-09-03T07:45:00|1000000029;1000000030;1000000031;1000000032
R|44|1000000011|WHA011|2026-09-04T07:45:00|1000000033;1000000034;1000000035
R|45|1000000012|WHA012|2026-09-01T07:45:00|1000000036;1000000037;1000000038;1000000039
R|46|1000000012|WHA012|2026-09-02T07:45:00|1000000040;1000000041;1000000042;1000000043
R|47|1000000012|WHA012|2026-09-03T07:45:00|1000000044;1000000045;1000000046;1000000047
R|48|1000000012|WHA012|2026-09-04T07:45:00|1000000048;1000000049;1000000050
R|49|1000000013|WHA013|2026-09-01T07:45:00|1000000051;1000000052;1000000053;1000000054
R|50|1000000013|WHA013|2026-09-02T07:45:00|1000000055;1000000056;1000000057;1000000058
R|51|1000000013|WHA013|2026-09-03T07:45:00|1000000059;1000000060;1000000061;1000000062
R|52|1000000013|WHA013|2026-09-04T07:45:00|1000000063;1000000064;1000000065
R|53|1000000014|WHA014|2026-09-01T07:45:00|1000000066;1000000067;1000000068;1000000069
R|54|1000000014|WHA014|2026-09-02T07:45:00|1000000070;1000000071;1000000072;1000000073
R|55|1000000014|WHA014|2026-09-03T07:45:00|1000000074;1000000075;1000000076;1000000077
R|56|1000000014|WHA014|2026-09-04T07:45:00|1000000078;1000000079;1000000080
R|57|1000000015|WHA015|2026-09-01T07:45:00|1000000081;1000000082;1000000083;1000000084
R|58|1000000015|WHA015|2026-09-02T07:45:00|1000000085;1000000086;1000000087;1000000088
R|59|1000000015|WHA015|2026-09-03T07:45:00|1000000089;1000000090;1000000091;1000000092
R|60|1000000015|WHA015|2026-09-04T07:45:00|1000000093;1000000094;1000000095
R|61|1000000016|WHA016|2026-09-01T07:45:00|1000000096;1000000097;1000000098;1000000099
R|62|1000000016|WHA016|2026-09-02T07:45:00|1000000100;1000000101;1000000102;1000000103
R|63|1000000016|WHA016|2026-09-03T07:45:00|1000000104;1000000105;1000000106;1000000107
R|64|1000000016|WHA016|2026-09-04T07:45:00|1000000108;1000000109;1000000110
R|65|1000000017|WHA017|2026-09-01T07:45:00|1000000111;1000000112;1000000113;1000000114
R|66|1000000017|WHA017|2026-09-02T07:45:00|1000000115;1000000116;1000000117;1000000118
R|67|1000000017|WHA017|2026-09-03T07:45:00|1000000119;1000000120;1000000121;1000000122
R|68|1000000017|WHA017|2026-09-04T07:45:00|1000000123;1000000124;1000000125
R|69|1000000018|WHA018|2026-09-01T07:45:00|1000000126;1000000127;1000000128;1000000129
R|70|1000000018|WHA018|2026-09-02T07:45:00|1000000130;1000000131;1000000132;1000000133
R|71|1000000018|WHA018|2026-09-03T07:45:00|1000000134;1000000135;1000000136;1000000137
R|72|1000000018|WHA018|2026-09-04T07:45:00|1000000138;1000000139;1000000140
R|73|1000000019|WHA019|2026-09-01T07:45:00|1000000141;1000000142;1000000143;1000000144
R|74|1000000019|WHA019|2026-09-02T07:45:00|1000000145;1000000146;1000000147;1000000148
R|75|1000000019|WHA019|2026-09-03T07:45:00|1000000149;1000000150;1000000151;1000000152
R|76|1000000019|WHA019|2026-09-04T07:45:00|1000000153;1000000154;1000000155
R|77|1000000020|WHA020|2026-09-01T07:45:00|1000000156;1000000157;1000000158;1000000159
R|78|1000000020|WHA020|2026-09-02T07:45:00|1000000160;1000000161;1000000162;1000000163
R|79|1000000020|WHA020|2026-09-03T07:45:00|1000000164;1000000165;1000000166;1000000167
R|80|1000000020|WHA020|2026-09-04T07:45:00|1000000168;1000000169;1000000170
`;
// Wheels Alpes - Entrega 3 - Poblacion de perfiles, recorridos, resenas y calificaciones
// Requiere haber pegado antes:  var DATOS = `...lineas P| y R| extraidas de Oracle...`;
// Borra y vuelve a llenar SOLO estas cuatro colecciones. Es reproducible (semilla fija).
{
const base = db;
print("Base en uso: " + base.getName());
if (typeof DATOS === "undefined") throw new Error("Falta DATOS: primero pega el bloque var DATOS = `...`;");

// ---------- numeros aleatorios reproducibles (mulberry32) ----------
let semilla = 20261130;
const rnd = () => {
  semilla = (semilla + 0x6D2B79F5) | 0;
  let t = Math.imul(semilla ^ (semilla >>> 15), 1 | semilla);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const entre = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const elegir = (lista) => lista[Math.floor(rnd() * lista.length)];
const acotar = (x) => Math.max(1, Math.min(5, Math.round(x)));
const HORA = 3600 * 1000, DIA = 24 * HORA;
const mas = (fecha, ms) => new Date(fecha.getTime() + ms);

// ---------- 1. leer las lineas de Oracle ----------
const perfiles = [], viajesBase = [];
for (const crudo of DATOS.split(/\r?\n/)) {
  const c = crudo.trim().replace(/^"|"$/g, "").split("|");
  if (c[0] === "P" && c.length >= 5) perfiles.push(c);
  if (c[0] === "R" && c.length >= 6) viajesBase.push(c);
}
print("Leidos: " + perfiles.length + " perfiles, " + viajesBase.length + " viajes base");
if (perfiles.length === 0 || viajesBase.length === 0) throw new Error("DATOS no tiene lineas P| o R|");

// ---------- 2. recorridos: 80 viajes base x 12 meses (misma formula que en Oracle) ----------
const correrMeses = (iso, k) => {
  let y = Number(iso.slice(0, 4)), m = Number(iso.slice(5, 7)) - k;
  while (m < 1) { m += 12; y--; }
  while (m > 12) { m -= 12; y++; }
  return new Date(y + "-" + String(m).padStart(2, "0") + iso.slice(7) + "-05:00");
};
const recorridos = [];
for (const [, id, conductor, placa, llegada, pasajeros] of viajesBase) {
  const lista = pasajeros.split(";").filter(Boolean);
  if (lista.length === 0) continue;
  for (let k = -2; k <= 9; k++) {
    recorridos.push({
      _id: k === 0 ? Number(id) : 100000 + (k + 10) * 1000 + Number(id),
      conductor_cedula: conductor, vehiculo_placa: placa,
      pasajeros: lista, fecha: correrMeses(llegada, k)
    });
  }
}

// ---------- 3. perfiles (activo = recorrido en los ultimos 90 dias) ----------
const hace90 = new Date(Date.now() - 90 * DIA);
const ultimo = {};
for (const r of recorridos) {
  if (!ultimo[r.conductor_cedula] || r.fecha > ultimo[r.conductor_cedula]) ultimo[r.conductor_cedula] = r.fecha;
}
const nombre = {};
const docsPerfiles = perfiles.map(([, ced, nom, uid, unom, zid, znom]) => {
  nombre[ced] = nom;
  const d = { _id: ced, nombre: nom, universidad: { id: Number(uid), nombre: unom } };
  if (zid) d.conductor = { activo: (ultimo[ced] || new Date(0)) >= hace90, zona: { id: Number(zid), nombre: znom } };
  return d;
});
const persona = (ced) => ({ cedula: ced, nombre: nombre[ced] || "Estudiante " + ced });

// ---------- 4. resenas y calificaciones ----------
// Cada conductor tiene un nivel, una tendencia en el ano y una tasa de respuesta propias,
// para que RFC1, RFC2 y RFC3 muestren diferencias reales.
const PERFIL_COND = {}, PERFIL_PAS = {};
for (const ced of Object.keys(ultimo).sort()) {
  PERFIL_COND[ced] = { nivel: 2.6 + rnd() * 2.2, tendencia: (rnd() - 0.5) * 1.8, responde: 0.05 + rnd() * 0.65 };
}
const nivelPasajero = (ced) => (PERFIL_PAS[ced] = PERFIL_PAS[ced] || 3 + rnd() * 2);
const INICIO = new Date("2025-12-01T00:00:00-05:00");
const COMENTARIOS = {
  1: ["Llego muy tarde y no aviso.", "Manejo de forma imprudente.", "No respeto la parada acordada."],
  2: ["Retraso largo en la salida.", "El carro estaba desordenado.", "Poca comunicacion durante el viaje."],
  3: ["Viaje normal, sin novedades.", "Cumplio, aunque salio un poco tarde.", "Bien en general."],
  4: ["Puntual y manejo tranquilo.", "Buen viaje, recomendado.", "Amable y respeto la ruta."],
  5: ["Excelente, muy puntual y amable.", "El mejor viaje de la semana.", "Impecable, lo recomiendo."]
};
const RESPUESTAS = ["Gracias por el comentario.", "Lo tendre en cuenta para el proximo viaje.", "Gracias por viajar conmigo.", "Disculpa el inconveniente."];
const COM_PASAJERO = ["Puntual en el punto de recogida.", "Muy amable.", "Llego un poco tarde.", "Respetuoso durante el viaje."];

const resenas = [], calificaciones = [];
for (const r of recorridos) {
  const pc = PERFIL_COND[r.conductor_cedula];
  const mes = (r.fecha.getFullYear() - INICIO.getFullYear()) * 12 + r.fecha.getMonth() - INICIO.getMonth();
  for (const pas of r.pasajeros) {
    if (rnd() < 0.85) {
      const nota = acotar(pc.nivel + pc.tendencia * (mes - 5.5) / 11 + (rnd() - 0.5) * 1.6);
      const creada = mas(r.fecha, entre(1, 72) * HORA);
      const d = {
        viaje_id: r._id, conductor: persona(r.conductor_cedula), pasajero: persona(pas),
        calificacion: nota, comentario: elegir(COMENTARIOS[nota]),
        estado: "publicada", votos_utiles: entre(0, 12), fecha_creacion: creada
      };
      if (rnd() < 0.05) d.fecha_edicion = mas(creada, entre(1, 5) * DIA);
      if (rnd() < pc.responde) d.respuesta = { texto: elegir(RESPUESTAS), fecha_creacion: mas(creada, entre(1, 3) * DIA) };
      const azar = rnd();
      if (azar < 0.04) {
        d.estado = "eliminada";
        const porConductor = rnd() < 0.8;
        d.eliminacion = { por: porConductor ? "conductor" : "pasajero", fecha: mas(creada, entre(2, 10) * DIA) };
        if (porConductor) d.eliminacion.motivo = "Incumple las normas de convivencia digital";
      } else if (nota >= 4 && azar < 0.10) {
        d.estado = "destacada";
      }
      resenas.push(d);
    }
    if (rnd() < 0.8) {
      const c = {
        viaje_id: r._id, conductor: persona(r.conductor_cedula), pasajero: persona(pas),
        puntuacion: acotar(nivelPasajero(pas) + (rnd() - 0.5) * 1.5),
        fecha_creacion: mas(r.fecha, entre(1, 48) * HORA)
      };
      if (rnd() < 0.5) c.comentario = elegir(COM_PASAJERO);
      calificaciones.push(c);
    }
  }
}

// ---------- 5. guardar (borra solo estas cuatro colecciones) ----------
const guardar = (nombreCol, docs) => {
  const col = base.getCollection(nombreCol);
  col.deleteMany({});
  for (let i = 0; i < docs.length; i += 500) col.insertMany(docs.slice(i, i + 500));
  print(nombreCol + ": " + col.countDocuments() + " documentos");
};
guardar("perfiles", docsPerfiles);
guardar("recorridos", recorridos);
guardar("resenas", resenas);
guardar("calificaciones", calificaciones);
print("Conductores activos: " + docsPerfiles.filter(p => p.conductor && p.conductor.activo).length +
      " de " + docsPerfiles.filter(p => p.conductor).length);
}
