/* Capítulos 4 a 8: biomoléculas, célula, enzimas, metabolismo y genes */
(function () {
  const { box, table, cards, x, ul, ol, lab, fig, mol } = CA.H, D = CA.D, L = CA.L, G = 'La vida por dentro';

  const figProt = D.stack('Los cuatro niveles de una proteína', [['Primaria: la secuencia', 'c', 'cuentas en un collar'], ['Secundaria: hélices y láminas', 'v', 'dobleces locales'], ['Terciaria: la forma 3D', 'a', 'el collar hecho bola'], ['Cuaternaria: varias cadenas', 'y', 'varias bolas juntas']], { w: 250, side: 170, h: 44 });
  const figMembrana = D.svg(440, 250, 'Membrana celular', () => { let o = ''; for (let i = 0; i < 13; i++) { if (i > 4 && i < 8) continue; const c = 25 + i * 32; o += D.circ(c, 72, 11, '', 'c') + `<path class="tail" d="M${c - 4} 83 v36 M${c + 4} 83 v36"/>` + D.circ(c, 172, 11, '', 'c') + `<path class="tail" d="M${c - 4} 161 v-36 M${c + 4} 161 v-36"/>`; }
    return o + D.box(178, 58, 78, 128, 'Proteína\ncanal', 'a') + D.txt(220, 24, 'Afuera (agua)', 'muted') + D.txt(220, 226, 'Adentro (agua)', 'muted') + D.txt(345, 124, '', ''); });
  const figSenal = D.svg(400, 330, 'De la señal a la respuesta', () => { const s = [['Señal: hormona, fármaco', 'c'], ['Receptor en la membrana', 'a'], ['Mensajeros internos (AMPc, Ca²⁺)', 'v'], ['Enzimas que se activan', 'y'], ['Respuesta de la célula', 'g']]; return s.map(([t, c], i) => D.box(70, 10 + i * 64, 260, 40, t, c) + (i < 4 ? D.arrow(200, 52 + i * 64, 200, 72 + i * 64) : '')).join(''); });

  CA.chapter({ id: 'bio', icon: '🧱', title: 'Las moléculas de la vida', short: 'Moléculas de la vida', group: G, color: '#f6c453', labs: ['moleculas'],
    desc: 'Azúcares, grasas, proteínas y ácidos nucleicos: las cuatro familias que forman todo ser vivo, más las vitaminas que las ayudan.' },
  { horas: 3, pre: ['carbono'], analogia: 'Imagina una ciudad: los azúcares son la gasolina, las grasas son bodegas y paredes, las proteínas son los trabajadores y el ADN es el archivo con los planos.',
    obj: ['Distinguir las cuatro familias de biomoléculas.', 'Explicar por qué la forma de una proteína decide su función.', 'Diferenciar ADN y ARN.', 'Entender para qué sirven las vitaminas.'],
    resumen: ['Carbohidratos: energía rápida y estructura.', 'Lípidos: reserva, membranas y hormonas.', 'Proteínas: hacen casi todo el trabajo, y su forma es su función.', 'Ácidos nucleicos: guardan y copian la información.'],
    fuentes: [['Protein Data Bank (PDB-101, educativo)', 'https://pdb101.rcsb.org/'], ['OpenStax: Biology 2e (inglés)', 'https://openstax.org/details/books/biology-2e'], ['NIH: hojas informativas de vitaminas en español', 'https://ods.od.nih.gov/factsheets/list-all/']] },
  [
    L('bi-azucares', 1, 'Carbohidratos: energía y estructura', 'Son azúcares sueltos o encadenados. La cadena puede ser comida, como el almidón, o pared, como la celulosa: depende de cómo se unen.',
      `${mol('glucosa', 'La glucosa, el azúcar que circula en tu sangre.')}
      ${table(['Tipo', 'Qué es', 'Ejemplos'], [['Monosacárido', 'Un azúcar solo', 'Glucosa, fructosa, galactosa'], ['Disacárido', 'Dos unidos', 'Azúcar de mesa (glucosa + fructosa), lactosa'], ['Polisacárido', 'Cientos o miles', 'Almidón, glucógeno, celulosa']])}
      <h3>La misma pieza, dos destinos</h3>
      <p>El almidón de la papa y la celulosa de la madera son <b>puras glucosas</b>. Solo cambia el ángulo de la unión: alfa en el almidón, beta en la celulosa. Tus enzimas cortan la unión alfa, pero no la beta. Por eso una papa te da energía y la fibra pasa casi intacta, lo cual también te hace bien: alimenta a tus bacterias intestinales.</p>
      ${box('salud', 'Intolerancia a la lactosa', '<p>La lactosa se corta con una enzima, la <b>lactasa</b>. Muchas personas dejan de fabricarla en suficiente cantidad al crecer. El azúcar llega entero al colon, las bacterias lo fermentan y aparecen gases y diarrea. La leche deslactosada ya trae la enzima agregada.</p>')}
      <p>Los azúcares también son <b>etiquetas</b>: tu tipo de sangre (A, B, AB u O) depende de qué azúcares cuelgan de tus glóbulos rojos.</p>`,
      ['Glucosa: combustible principal.', 'Almidón y celulosa difieren solo en el ángulo de la unión.', 'Los azúcares también identifican a las células.'],
      ['¿Por qué no podemos digerir la celulosa?', ['No tenemos la enzima que corta su unión beta', 'No contiene glucosa', 'Es una grasa', 'Es demasiado ácida'], 'La celulosa es glucosa pura, pero su enlace beta no encaja en nuestras enzimas.']),
    L('bi-lipidos', 1, 'Lípidos: grasas, membranas y hormonas', 'Son moléculas que evitan el agua. Guardan energía, forman la piel de cada célula y sirven para fabricar hormonas.',
      `<p>Una <b>grasa</b> (triglicérido) es una glicerina con tres ácidos grasos. Guarda unas 9 kcal por gramo, más del doble que un azúcar.</p>
      ${mol(['palmitico', 'oleico'], 'Cola recta (saturada) y cola doblada (insaturada).')}
      ${table(['Tipo', 'Cola', 'A temperatura ambiente', 'Dónde'], [['Saturada', 'Recta, se empaca bien', 'Sólida', 'Manteca, mantequilla, coco'], ['Insaturada', 'Con doblez', 'Líquida', 'Oliva, aguacate, pescado'], ['Trans', 'Doble enlace, pero recta', 'Sólida', 'Aceites parcialmente hidrogenados']])}
      <h3>Fosfolípidos</h3><p>Cambia una de las tres colas por un fosfato y obtienes una molécula con cabeza que ama el agua y dos colas que la evitan. Solas, sin que nadie las ordene, forman una doble capa: la ${x('l/ce-membrana', 'membrana celular')}.</p>
      <h3>Esteroles</h3>${mol('colesterol', 'El colesterol: cuatro anillos rígidos y un solo grupo OH.')}
      <p>El colesterol no es un veneno: lo necesitas para tus membranas, la vitamina D, la bilis, el cortisol, el estrógeno y la testosterona. Tu hígado fabrica la mayor parte. El problema aparece cuando hay demasiado LDL circulando durante años (${x('l/sa-corazon', 'corazón y arterias')}).</p>`,
      ['Una grasa = glicerina + 3 ácidos grasos.', 'El doblez de la cola explica por qué el aceite es líquido.', 'El colesterol es materia prima de hormonas.'],
      ['¿Por qué el aceite de oliva es líquido y la mantequilla sólida?', ['Sus colas tienen dobleces que impiden que se empaquen', 'Tiene más agua', 'Sus moléculas son más ligeras', 'Tiene más colesterol'], 'El doble enlace dobla la cola; las colas dobladas no se acomodan juntas y la grasa queda líquida.']),
    L('bi-proteinas', 1, 'Proteínas: las que hacen el trabajo', 'Una proteína es un collar de aminoácidos que se dobla sobre sí mismo. Su forma final decide qué trabajo hace.',
      `<p>Hay <b>20 aminoácidos</b> comunes. Todos tienen la misma base y una pieza distinta que cuelga (la cadena lateral). Se unen en fila con <b>enlaces peptídicos</b>, que son amidas. Con 20 letras y cientos de posiciones, las combinaciones son prácticamente infinitas.</p>
      ${fig(figProt, 'De una cadena a una máquina.')}
      <h3>¿Por qué se dobla?</h3><p>Porque vive en agua. Los aminoácidos que evitan el agua se esconden en el centro y los que la aman quedan afuera. La secuencia contiene casi toda la información para el doblez.</p>
      ${cards([['Enzimas', 'Aceleran reacciones: amilasa, lactasa.'], ['Transporte', 'Hemoglobina, que lleva oxígeno.'], ['Defensa', 'Anticuerpos.'], ['Estructura', 'Colágeno, queratina.'], ['Señales', 'Insulina y sus receptores.'], ['Movimiento', 'Actina y miosina del músculo.']])}
      <h3>Desnaturalizar</h3><p>Calor, ácido o alcohol pueden <b>desdoblar</b> una proteína. Sigue teniendo los mismos aminoácidos, pero ya no funciona. Es lo que ves al cocer un huevo o hacer ceviche, y es también como el alcohol mata a una bacteria.</p>
      ${box('info', 'Una sola letra importa', `<p>En la <b>anemia falciforme</b> cambia un aminoácido de los 146 de una cadena de la hemoglobina. Ese cambio hace que las moléculas se peguen entre sí y el glóbulo rojo tome forma de hoz. Pruébalo en el ${x('lab/adn', 'laboratorio de ADN')}.</p>`)}`,
      ['20 aminoácidos en distinto orden.', 'La forma es la función.', 'Desnaturalizar = perder la forma y, con ella, la función.'],
      ['Al cocinar un huevo, ¿qué les pasa a sus proteínas?', ['Pierden su forma y se enredan entre sí', 'Se convierten en grasa', 'Se rompen en átomos', 'Cambian sus aminoácidos por otros'], 'El calor deshace el doblez. La cadena sigue ahí: por eso el huevo cocido alimenta igual.']),
    L('bi-nucleicos', 1, 'ADN y ARN: la información', 'El ADN es el libro de instrucciones guardado bajo llave. El ARN es la fotocopia de una página que se lleva al taller.',
      `<p>Los dos son cadenas de <b>nucleótidos</b>: un azúcar, un fosfato y una <b>base</b>. La base es la letra.</p>
      ${table(['', 'ADN', 'ARN'], [['Letras', 'A, T, G, C', 'A, <b>U</b>, G, C'], ['Forma', 'Doble hélice', 'Casi siempre una cadena'], ['Azúcar', 'Desoxirribosa', 'Ribosa (menos estable)'], ['Trabajo', 'Guardar', 'Copiar, traducir, regular'], ['Duración', 'Toda la vida', 'De minutos a horas o días']])}
      <h3>La regla de las parejas</h3><div class="eq">A con T (o U) · G con C</div>
      <p>Por eso una cadena basta para reconstruir la otra. Así se copia el ADN antes de que una célula se divida, y así funciona una prueba PCR.</p>
      <h3>Tamaño</h3><p>Tu genoma tiene unos 3 200 millones de letras. Estirado, el ADN de una sola célula mide cerca de 2 metros, guardado en un núcleo de unas milésimas de milímetro.</p>
      ${mol('atp', 'El ATP, la moneda de energía, es un nucleótido: la misma letra A de tu ARN con dos fosfatos extra.')}`,
      ['A–T (o U) y G–C.', 'El ADN guarda; el ARN copia y ejecuta.', 'El ATP es pariente de las letras del ADN.'],
      ['Si una cadena de ADN dice ATGC, ¿qué dice la pareja, letra por letra?', ['TACG', 'ATGC', 'UACG', 'CGTA'], 'A↔T, T↔A, G↔C, C↔G.']),
    L('bi-vitaminas', 1, 'Vitaminas y minerales: ayudantes indispensables', 'Las enzimas a veces necesitan una herramienta extra para trabajar. Las vitaminas y los minerales son esas herramientas, y muchas no las puedes fabricar.',
      `${table(['Nutriente', 'Para qué se usa', 'Si falta'], [['Vitamina C', 'Fabricar colágeno', 'Escorbuto: encías que sangran'], ['Vitamina D', 'Absorber calcio', 'Raquitismo, huesos débiles'], ['Vitamina B12', 'ADN y nervios', 'Anemia, hormigueo'], ['Ácido fólico (B9)', 'Copiar ADN', 'Defectos del tubo neural en el embarazo'], ['Vitamina K', 'Coagular la sangre', 'Sangrados'], ['Hierro', 'Cargar oxígeno', 'Anemia y cansancio'], ['Yodo', 'Hormonas tiroideas', 'Bocio']])}
      ${mol('vitc', 'Vitamina C: muchos grupos OH, así que ama el agua.')}
      <h3>Solubles en agua o en grasa</h3>
      ${cards([['En agua: C y grupo B', 'El exceso suele salir por la orina, aunque dosis muy altas también pueden dañar.'], ['En grasa: A, D, E, K', 'Se acumulan en el cuerpo: un exceso prolongado puede intoxicar.']])}
      ${box('warn', 'Más no es mejor', '<p>Si no tienes una deficiencia, tomar megadosis rara vez ayuda y a veces hace daño. Un suplemento conviene elegirlo con un profesional de la salud, sobre todo en embarazo o si tomas anticoagulantes: la vitamina K interfiere con la warfarina.</p>')}`,
      ['Muchas vitaminas son ayudantes de enzimas (coenzimas).', 'A, D, E y K se acumulan.', 'La vitamina C hace falta para el colágeno.'],
      ['¿Qué grupo de vitaminas se acumula más fácilmente en el cuerpo?', ['A, D, E y K', 'Solo la C', 'Las del grupo B', 'Ninguna se acumula'], 'Son solubles en grasa: se guardan en el hígado y el tejido graso.']),
  ]);

  CA.chapter({ id: 'celula', icon: '🔬', title: 'La célula y los microbios', short: 'Célula y microbios', group: G, color: '#5fd39a', labs: ['resistencia'],
    desc: 'La célula es la fábrica donde ocurre la bioquímica. Conoce sus partes, su frontera, cómo recibe mensajes y en qué se distingue de bacterias, hongos y virus.' },
  { horas: 2, pre: ['bio'], analogia: 'Una célula es una fábrica con puertas vigiladas, planos en la oficina central, máquinas que arman piezas, una planta de energía y un equipo de reciclaje.',
    obj: ['Nombrar las partes de una célula y su función.', 'Explicar cómo entran y salen las moléculas.', 'Distinguir bacterias, virus y hongos.', 'Seguir una señal desde el receptor hasta la respuesta.'],
    resumen: ['La membrana decide qué entra y qué sale.', 'Los receptores traducen mensajes de afuera.', 'Bacteria, virus y hongo necesitan tratamientos distintos.'],
    fuentes: [['NCBI Bookshelf: Molecular Biology of the Cell (inglés)', 'https://www.ncbi.nlm.nih.gov/books/NBK21054/'], ['Khan Academy: Biología', 'https://es.khanacademy.org/science/biology']] },
  [
    L('ce-partes', 1, 'Un recorrido por la célula', 'Tu cuerpo tiene unos 30 billones de células. Cada una es una fábrica con departamentos llamados organelos.',
      `${table(['Parte', 'Qué hace', 'En la fábrica sería…'], [['Membrana', 'Controla el paso', 'La puerta con guardia'], ['Núcleo', 'Guarda el ADN', 'La oficina de planos'], ['Ribosomas', 'Arman proteínas', 'Las líneas de ensamble'], ['Retículo endoplásmico', 'Dobla proteínas, fabrica lípidos', 'El taller'], ['Aparato de Golgi', 'Etiqueta y envía', 'Paquetería'], ['Mitocondria', 'Produce la mayor parte del ATP', 'La planta de energía'], ['Lisosoma', 'Digiere desechos', 'Reciclaje'], ['Citoesqueleto', 'Da forma y mueve carga', 'Vigas y bandas']])}
      <h3>Dos grandes diseños</h3>
      ${cards([['Procariota', 'Sin núcleo, pequeña y simple. Bacterias y arqueas.'], ['Eucariota', 'Con núcleo y organelos. Animales, plantas, hongos y protozoarios.']])}
      <p>Las plantas agregan <b>cloroplastos</b> (fotosíntesis) y una <b>pared de celulosa</b>. Las bacterias tienen una pared de <b>peptidoglucano</b>. Los hongos, una de <b>quitina</b>. Tus células no tienen pared.</p>
      ${box('cruce', 'La clave para atacar sin dañarte', `<p>Un buen antibiótico, herbicida o fungicida apunta a algo que el enemigo tiene y tú no. Por eso la penicilina ataca la pared bacteriana. A esto se le llama <b>toxicidad selectiva</b> y lo verás en ${x('s/farmacos', 'medicamentos')} y en ${x('s/plaguicidas', 'plaguicidas')}.</p>`)}`,
      ['Núcleo: planos. Ribosoma: ensamble. Mitocondria: energía.', 'Las bacterias no tienen núcleo.', 'Lo que ellas tienen y tú no es el mejor blanco.'],
      ['¿Dónde se fabrican las proteínas?', ['En los ribosomas', 'En el núcleo', 'En los lisosomas', 'En la membrana'], 'Los ribosomas leen el ARN mensajero y unen los aminoácidos.']),
    L('ce-membrana', 1, 'La membrana: una frontera inteligente', 'La membrana es una doble capa de grasa con puertas de proteína. Lo pequeño y graso pasa solo; lo demás necesita una puerta.',
      `${fig(figMembrana, 'Doble capa de fosfolípidos con una proteína canal. Las colas que evitan el agua quedan en medio.')}
      ${table(['Forma de cruzar', '¿Gasta energía?', 'Ejemplo'], [['Difusión simple', 'No', 'Oxígeno, CO₂, alcohol, muchos fármacos'], ['Canal', 'No', 'Agua, sodio, potasio'], ['Transportador', 'No', 'Glucosa entrando al músculo'], ['Bomba', 'Sí, ATP', 'Bomba de sodio y potasio'], ['Vesículas', 'Sí', 'Insulina que sale del páncreas']])}
      <h3>Ósmosis</h3><p>El agua va hacia donde hay <b>más cosas disueltas</b>. Si pones una célula en agua pura, se hincha y puede reventar; en agua muy salada, se arruga. Por eso el suero intravenoso lleva 0.9 % de sal, y por eso la sal y el azúcar conservan alimentos: deshidratan a los microbios.</p>
      <h3>La bomba de sodio y potasio</h3><p>Saca 3 sodios y mete 2 potasios en cada vuelta. Gasta una parte enorme de tu energía en reposo y mantiene a tus nervios "cargados", listos para disparar.</p>
      ${box('casa', 'Compruébalo', '<p>Pon una rebanada de papa en agua con mucha sal y otra en agua sola. En media hora la primera estará flácida: perdió agua por ósmosis.</p>')}`,
      ['Doble capa de fosfolípidos con proteínas.', 'A favor del gradiente es gratis; en contra cuesta ATP.', 'El agua va hacia donde hay más soluto.'],
      ['¿Cuál de estos cruza la membrana sin ayuda?', ['Oxígeno', 'Glucosa', 'Sodio', 'Una proteína'], 'Es pequeño y sin carga. La glucosa necesita transportador y el sodio, un canal.']),
    L('ce-microbios', 1, 'Bacteria, virus, hongo: no son lo mismo', 'Una bacteria es una célula viva. Un virus es un paquete de instrucciones que necesita una célula ajena. Por eso los antibióticos no sirven contra la gripe.',
      `${table(['', 'Bacteria', 'Virus', 'Hongo'], [['¿Es una célula?', 'Sí, sin núcleo', 'No', 'Sí, con núcleo'], ['Tamaño típico', '1–5 µm', '0.02–0.3 µm', '3–10 µm o más'], ['¿Se reproduce solo?', 'Sí', 'No, usa tu célula', 'Sí'], ['Ejemplos', 'Salmonela, tuberculosis', 'Influenza, VIH, dengue', 'Cándida, pie de atleta'], ['Se trata con', 'Antibióticos', 'Antivirales o vacunas', 'Antifúngicos']])}
      ${box('peligro', 'Antibióticos para un catarro: no', `<p>El catarro, la gripe y la mayoría de los dolores de garganta son virales. El antibiótico no los toca, y sí entrena a tus bacterias para ${x('l/fa-antibioticos', 'resistir')}.</p>`)}
      <h3>También hay bacterias que te ayudan</h3><p>Llevas encima tantas bacterias como células humanas, en su mayoría en el intestino. Fabrican vitamina K, digieren fibra y ocupan el lugar que quisieran los patógenos.</p>
      <h3>Virus con y sin envoltura</h3><p>Algunos virus, como los de la influenza y la covid, llevan una capa de grasa robada a la célula. El <b>jabón</b> la desarma. Otros, como el norovirus, no la tienen y resisten más: el gel de alcohol les hace poco y hay que lavar con agua y jabón o desinfectar con cloro.</p>`,
      ['Los virus no son células y no responden a antibióticos.', 'La envoltura de grasa hace a un virus vulnerable al jabón.', 'La mayoría de tus bacterias no te daña.'],
      ['¿Por qué un antibiótico no cura la influenza?', ['El virus no tiene las piezas bacterianas que ataca el antibiótico', 'La influenza es un hongo', 'El virus es más grande que el fármaco', 'Los antibióticos solo actúan en la piel'], 'Un virus no tiene pared ni ribosomas propios: no hay blanco que atacar.']),
    L('ce-senales', 2, 'Receptores y señales: cómo se entera la célula', 'Afuera llega un mensaje, un receptor lo recibe y adentro se desata una cadena de efectos. Buena parte de los medicamentos trabaja en ese paso.',
      `${fig(figSenal, 'Una señal pequeña se amplifica en cada paso.')}
      <h3>Tipos de receptor</h3>
      ${table(['Receptor', 'Cómo actúa', 'Rapidez', 'Ejemplo'], [['Canal iónico', 'Se abre y pasan iones', 'Milisegundos', 'Acetilcolina en el músculo'], ['Acoplado a proteína G (GPCR)', 'Avisa a un mensajero interno', 'Segundos', 'Adrenalina, histamina, opioides'], ['Con enzima', 'Pega fosfatos a otras proteínas', 'Minutos', 'Insulina'], ['Nuclear', 'Enciende o apaga genes', 'Horas', 'Cortisol, estrógeno']])}
      <h3>Agonista y antagonista</h3>
      ${cards([['Agonista', 'Encaja y <b>activa</b>. El salbutamol imita a la adrenalina y abre los bronquios.'], ['Antagonista', 'Encaja y <b>estorba</b>. Un antihistamínico ocupa el lugar de la histamina y calma la alergia. La cafeína hace eso con la adenosina.']])}
      ${mol(['cafeina', 'salbutamol'], 'Un antagonista y un agonista de uso cotidiano.')}
      <p>Cerca de un tercio de los medicamentos aprobados actúa sobre GPCR. Si un receptor recibe demasiada señal por mucho tiempo, la célula retira receptores: así nace la <b>tolerancia</b>.</p>`,
      ['Señal → receptor → mensajeros → respuesta.', 'Agonista activa; antagonista bloquea.', 'El exceso de señal produce tolerancia.'],
      ['Un fármaco ocupa el receptor de histamina sin activarlo. ¿Qué es?', ['Un antagonista', 'Un agonista', 'Una enzima', 'Una hormona'], 'Ocupa el sitio y no enciende nada: bloquea.']),
  ]);

  const figEnz = D.svg(440, 270, 'Energía de activación con y sin enzima', () => `<line x1="40" y1="240" x2="425" y2="240" class="axl"/><line x1="40" y1="240" x2="40" y2="15" class="axl"/><path class="curve r" d="M50 150 C120 150 150 30 210 30 C270 30 290 205 410 205"/><path class="curve g" d="M50 150 C120 150 160 100 210 100 C260 100 290 205 410 205"/>` + D.txt(210, 17, 'sin enzima', 'bad small') + D.txt(210, 122, 'con enzima', 'small') + D.txt(75, 134, 'sustrato', 'muted small') + D.txt(385, 188, 'producto', 'muted small') + D.txt(235, 258, 'avance de la reacción →', 'muted small') + D.txt(48, 28, 'energía', 'muted small', 'start'));
  CA.chapter({ id: 'enzimas', icon: '🗝️', title: 'Enzimas', short: 'Enzimas', group: G, color: '#f58bb0', labs: ['cinetica'],
    desc: 'Las enzimas aceleran las reacciones de la vida. Frenar la enzima correcta es la base de muchos medicamentos y plaguicidas.' },
  { horas: 2, pre: ['bio', 'agua'], analogia: 'Una enzima es como un túnel en una montaña: el punto de salida y el de llegada son los mismos, pero ya no tienes que subir hasta la cima.',
    obj: ['Explicar qué hace una enzima y por qué es selectiva.', 'Leer una curva de velocidad con Vmax y Km.', 'Distinguir tipos de inhibidores.', 'Relacionar enzimas con medicamentos y detergentes.'],
    resumen: ['La enzima baja la energía de activación y no se gasta.', 'Km: concentración para llegar a media velocidad.', 'Un competitivo se vence con más sustrato; uno irreversible no.'],
    fuentes: [['BRENDA: base de datos de enzimas (inglés)', 'https://www.brenda-enzymes.org/'], ['LibreTexts: Biochemistry (inglés)', 'https://bio.libretexts.org/Bookshelves/Biochemistry']] },
  [
    L('en-que', 1, '¿Qué es una enzima?', 'Es una proteína que acelera una reacción sin gastarse. Sin enzimas, digerir una comida tardaría años.',
      `${fig(figEnz, 'La enzima no cambia el inicio ni el final: baja la cima que hay que cruzar.')}
      <p>Cada enzima tiene un hueco llamado <b>sitio activo</b>. Ahí entra el <b>sustrato</b>, se transforma en <b>producto</b> y sale. La enzima queda libre para la siguiente vuelta. Algunas hacen miles o hasta millones de vueltas por segundo.</p>
      ${ul(['<b>Selectiva:</b> la lactasa corta lactosa, no almidón.', '<b>Eficiente:</b> puede acelerar una reacción millones de veces.', '<b>Sensible:</b> tiene temperatura y pH preferidos. La pepsina trabaja en el ácido del estómago; la tripsina, en el intestino.'])}
      <h3>Llave, cerradura y guante</h3><p>Se suele decir que el sustrato entra como una llave. Es más exacto pensar en un <b>guante</b>: la enzima se ajusta un poco al recibirlo. Se llama ajuste inducido.</p>
      <h3>Las encuentras en casa</h3>
      ${table(['Dónde', 'Enzima', 'Qué hace'], [['Detergente "biológico"', 'Proteasas, lipasas, amilasas', 'Cortan manchas de sangre, grasa y salsa'], ['Ablandador de carne', 'Papaína (papaya)', 'Corta proteínas'], ['Leche deslactosada', 'Lactasa', 'Corta la lactosa'], ['Queso', 'Quimosina (cuajo)', 'Corta la leche']])}
      ${box('casa', 'Compruébalo', '<p>Pon un trozo de papa cruda en agua oxigenada de botiquín: sale espuma. La enzima <b>catalasa</b> rompe el H₂O₂ en agua y oxígeno. Repítelo con papa cocida: casi no hay burbujas, porque el calor desdobló la enzima.</p>')}`,
      ['Baja la energía de activación.', 'No se consume.', 'Funciona en cierto rango de pH y temperatura.'],
      ['¿Qué hace una enzima con la energía de activación?', ['La reduce', 'La aumenta', 'La elimina del todo', 'Cambia la energía del producto'], 'Ofrece un camino con una cima más baja; el inicio y el final siguen iguales.']),
    L('en-cinetica', 2, 'Velocidad de una enzima: Vmax y Km', 'Con poco sustrato la enzima espera; con mucho, trabaja a tope. Vmax es su velocidad máxima y Km cuánto sustrato necesita para llegar a la mitad.',
      `<p>Piensa en una caja de supermercado. Con pocos clientes, llegan más y cobra más. Pero hay un límite: cuando la fila no se acaba, cobra a su máxima velocidad aunque entren cien personas más.</p>
      <div class="eq">v = Vmax × [S] ÷ (Km + [S])</div>
      ${table(['Símbolo', 'Qué es', 'Cómo leerlo'], [['[S]', 'Concentración de sustrato', 'Cuántos clientes hay'], ['Vmax', 'Velocidad máxima', 'Todas las enzimas ocupadas'], ['Km', '[S] a la mitad de Vmax', '<b>Km bajo</b>: le basta poco sustrato'], ['kcat', 'Vueltas por segundo de cada enzima', 'Qué tan rápida es una sola']])}
      <h3>Ejemplo con números</h3><p>Vmax = 100, Km = 5. Con [S] = 5: v = 100 × 5 ÷ 10 = <b>50</b>, justo la mitad. Con [S] = 45: v = 100 × 45 ÷ 50 = <b>90</b>. Multiplicaste por nueve el sustrato y ni siquiera duplicaste la velocidad.</p>
      ${box('salud', 'Un caso real: el alcohol', '<p>La enzima del hígado que procesa el alcohol se satura con muy poco. Después de la primera o segunda copa ya va a tope, así que eliminas una cantidad casi fija por hora. Ni el café ni el agua fría la aceleran: solo el tiempo.</p>')}${lab('cinetica', 'Mover Vmax y Km')}`,
      ['A [S] = Km, la velocidad es Vmax/2.', 'Km bajo indica alta afinidad aparente.', 'Saturada, más sustrato ya no ayuda.'],
      ['Si [S] es igual a Km, ¿a qué velocidad va la enzima?', ['A la mitad de Vmax', 'A Vmax', 'A cero', 'Al doble de Vmax'], 'v = Vmax × Km ÷ (Km + Km) = Vmax ÷ 2.']),
    L('en-inhibidores', 2, 'Inhibidores: cómo se apaga una enzima', 'Un inhibidor es algo que estorba a la enzima. Puede tapar el hueco, deformarla o pegarse para siempre.',
      `${table(['Tipo', 'Qué hace', 'Vmax', 'Km aparente', 'Ejemplo'], [['Competitivo', 'Ocupa el sitio activo', 'Igual', 'Sube', 'Ibuprofeno, estatinas'], ['No competitivo', 'Se pega en otro lado y la frena', 'Baja', 'Igual', 'Algunos metales pesados'], ['Acompetitivo', 'Se pega al complejo ya formado', 'Baja', 'Baja', 'Litio sobre una fosfatasa'], ['Irreversible', 'Enlace covalente', 'Baja', 'Depende', 'Aspirina, penicilina, organofosforados']])}
      ${mol(['ibuprofeno', 'aspirina'], 'Ambos frenan la enzima COX: el ibuprofeno se va; la aspirina le deja pegado un acetilo.')}
      <h3>Por qué la aspirina protege el corazón y el ibuprofeno no</h3>
      <p>Las <b>plaquetas</b> no tienen núcleo, así que no pueden fabricar otra enzima. Una vez apagada por la aspirina, la plaqueta queda así toda su vida, unos 7 a 10 días. Eso reduce los coágulos y también aumenta el riesgo de sangrado; por eso solo se usa de forma diaria si un médico lo indica.</p>
      ${box('cruce', 'La misma idea en el campo', `<p>Los insecticidas organofosforados se pegan de forma casi permanente a la enzima que limpia la acetilcolina. El nervio no deja de disparar. Es el mismo tipo de química que la aspirina, en otra enzima: ${x('l/pl-insecticidas', 'cómo actúan los insecticidas')}.</p>`)}${lab('cinetica', 'Comparar inhibidores')}`,
      ['Competitivo: sube Km, misma Vmax.', 'No competitivo: baja Vmax.', 'Irreversible: hay que fabricar enzima nueva.'],
      ['Agregas mucho sustrato y la enzima recupera su Vmax. ¿Qué inhibidor era?', ['Competitivo', 'No competitivo', 'Irreversible', 'Acompetitivo'], 'El sustrato le gana el lugar al inhibidor, porque ambos compiten por el mismo sitio.']),
    L('en-regulacion', 3, 'Regulación: cómo se controla una fábrica de enzimas', 'La célula no deja todas sus enzimas encendidas. Usa interruptores para producir solo lo que hace falta.',
      `${table(['Mecanismo', 'Cómo funciona', 'Tiempo'], [['Alosterismo', 'Una molécula se pega lejos del sitio activo y cambia la forma', 'Milisegundos'], ['Fosforilación', 'Una cinasa pega un fosfato; una fosfatasa lo quita', 'Segundos a minutos'], ['Zimógeno', 'Se fabrica apagada y se activa al cortarla', 'Una sola vez'], ['Compartimentos', 'La enzima y su sustrato están en lugares distintos', 'Variable'], ['Expresión génica', 'Se fabrica más o menos enzima', 'Horas a días']])}
      <h3>Retroalimentación negativa</h3><p>En una ruta A → B → C → D, el producto final D suele frenar la primera enzima. Si hay suficiente D, la fábrica se detiene sola. Las células cancerosas suelen perder estos frenos.</p>
      <h3>Cooperatividad: el caso de la hemoglobina</h3><p>La hemoglobina no es enzima, pero ilustra bien el alosterismo: al unir el primer oxígeno, los otros tres sitios lo atrapan más fácil. Su curva tiene forma de <b>S</b>, lo que le permite cargarse en el pulmón y soltarlo donde falta. El CO₂ y el ácido la ayudan a soltarlo: es el <b>efecto Bohr</b>.</p>
      <div class="eq">v = Vmax × [S]ⁿ ÷ (K₀.₅ⁿ + [S]ⁿ)</div><p>La <b>n</b> es el coeficiente de Hill. n = 1 da la curva normal; n mayor que 1 indica cooperatividad positiva (cerca de 2.8 en la hemoglobina).</p>
      ${box('info', 'Cinasas y cáncer', '<p>El <b>imatinib</b> (2001) bloquea una cinasa que quedó encendida por error en la leucemia mieloide crónica. Convirtió un cáncer con mal pronóstico en una enfermedad que muchas personas controlan durante años con pastillas.</p>')}`,
      ['El producto final suele frenar la ruta.', 'Las cinasas encienden o apagan pegando fosfatos.', 'Curva en S = cooperatividad.'],
      ['¿Qué pasa cuando el producto final frena la primera enzima de su ruta?', ['Se evita fabricar de más', 'Se acumula el doble', 'La ruta se vuelve irreversible', 'La enzima se convierte en sustrato'], 'Es retroalimentación negativa, el mismo principio de un termostato.']),
  ]);

  const figMet = D.svg(420, 390, 'De la glucosa al ATP', () => D.box(110, 10, 200, 40, 'Glucosa (6 C)', 'c') + D.arrow(210, 52, 210, 82) + D.box(60, 86, 300, 52, 'Glucólisis (citoplasma)\n2 ATP netos', 'y') + D.arrow(210, 140, 210, 168) + D.box(110, 172, 200, 36, '2 piruvatos (3 C)', 'c') + D.arrow(210, 210, 210, 236) + D.box(60, 240, 300, 52, 'Ciclo de Krebs (mitocondria)\nsuelta CO₂, carga NADH', 'v') + D.arrow(210, 294, 210, 320) + D.box(60, 324, 300, 56, 'Cadena respiratoria\nusa O₂ · unos 26–28 ATP', 'g'));
  CA.chapter({ id: 'metabolismo', icon: '🔥', title: 'Metabolismo: de la comida a la energía', short: 'Metabolismo', group: G, color: '#ff9f6b', labs: ['cinetica'],
    desc: 'Qué pasa con lo que comes: cómo se convierte en energía, cómo se guarda y qué hormonas dan las órdenes.' },
  { horas: 3, pre: ['enzimas', 'celula'], analogia: 'El metabolismo es la economía del cuerpo: el ATP es el efectivo, el glucógeno es la cuenta corriente y la grasa es el ahorro a largo plazo.',
    obj: ['Explicar qué es el ATP.', 'Seguir la glucosa hasta el CO₂ y el agua.', 'Describir qué hacen la insulina y el glucagón.', 'Entender qué cambia entre comer y no comer.'],
    resumen: ['Catabolismo rompe y libera; anabolismo construye y gasta.', 'La mitocondria produce la mayor parte del ATP con oxígeno.', 'La insulina guarda; el glucagón libera.'],
    fuentes: [['KEGG: mapa de rutas metabólicas', 'https://www.genome.jp/kegg/pathway.html'], ['NCBI Bookshelf (inglés)', 'https://www.ncbi.nlm.nih.gov/books/']] },
  [
    L('me-energia', 1, 'ATP: la moneda de la célula', 'Tus células no pueden usar la comida directamente. Primero la cambian por ATP, que se gasta en todo: moverte, pensar, crecer.',
      `${mol('atp', 'ATP: los tres fosfatos con carga se repelen, como un resorte comprimido.')}
      <div class="eq">ATP + H₂O → ADP + fosfato + energía útil</div>
      <p>Un ATP se gasta segundos después de fabricarse. Tienes unos cuantos gramos en cualquier momento, pero lo reciclas tantas veces que en un día procesas una cantidad parecida a <b>tu propio peso</b>.</p>
      <h3>Dos direcciones</h3>${cards([['Catabolismo', 'Romper moléculas grandes para obtener energía. Ejemplo: quemar glucosa.'], ['Anabolismo', 'Gastar energía para construir. Ejemplo: fabricar músculo.']])}
      <h3>Transportar electrones</h3><p>Al romper comida, los electrones se cargan en "camiones" llamados <b>NADH</b> y <b>FADH₂</b>. Los fabricas con vitaminas B3 y B2. En la mitocondria descargan y con eso se produce ATP.</p>
      ${box('info', 'Oxidar y reducir', '<p><b>Oxidarse</b> es perder electrones; <b>reducirse</b> es ganarlos. Quemar gasolina, oxidar un clavo y respirar son el mismo tipo de reacción a distinta velocidad.</p>')}`,
      ['ATP = energía lista para usar.', 'Catabolismo libera; anabolismo gasta.', 'NADH y FADH₂ transportan electrones.'],
      ['¿Qué es el anabolismo?', ['Construir moléculas gastando energía', 'Romper moléculas para obtener energía', 'Respirar más rápido', 'Eliminar desechos'], 'Fabricar músculo, ADN o grasa de reserva cuesta ATP.']),
    L('me-glucosa', 2, 'El viaje de la glucosa', 'La glucosa se parte en dos, los pedazos entran a la mitocondria y ahí se exprimen hasta quedar en CO₂ y agua. En el camino se carga el ATP.',
      `${fig(figMet, 'Rendimiento aproximado por glucosa: de 30 a 32 ATP en total.')}
      <div class="eq">C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + energía</div>
      ${ol(['<b>Glucólisis.</b> Diez pasos en el citoplasma. No necesita oxígeno. Deja 2 ATP y 2 piruvatos.', '<b>Ciclo de Krebs.</b> El piruvato pierde un carbono y entra al ciclo. El <b>CO₂ que exhalas</b> sale de aquí.', '<b>Cadena respiratoria.</b> Los electrones bajan por una serie de proteínas y bombean H⁺ fuera. Al regresar, los H⁺ hacen <b>girar</b> una proteína (ATP sintasa) que fabrica ATP. El oxígeno recibe los electrones al final y forma agua.'])}
      <h3>¿Y si no hay oxígeno?</h3><p>El piruvato se convierte en <b>lactato</b> en tus músculos, o en <b>alcohol y CO₂</b> en la levadura. Así se hacen el pan y la cerveza. Solo se obtienen 2 ATP.</p>
      ${box('warn', 'Mito: el ácido láctico causa el dolor del día siguiente', '<p>El lactato desaparece en una o dos horas y además sirve de combustible. El dolor del día siguiente viene de pequeñas lesiones en el músculo y de la inflamación que las repara.</p>')}
      ${box('peligro', 'Por qué mata el monóxido de carbono', '<p>El CO se pega a la hemoglobina mucho más fuerte que el oxígeno y también frena la cadena respiratoria. No huele. Nunca uses anafres, generadores o boilers en lugares cerrados.</p>')}`,
      ['Glucólisis, Krebs y cadena respiratoria.', 'El oxígeno es el receptor final de electrones.', 'Sin oxígeno solo se obtienen 2 ATP por glucosa.'],
      ['¿Para qué sirve el oxígeno que respiras?', ['Para recibir los electrones al final de la cadena y formar agua', 'Para convertirse en CO₂ directamente', 'Para partir la glucosa en dos', 'Para fabricar glucosa'], 'Sin él la cadena se atasca. El CO₂ sale del carbono de tu comida.']),
    L('me-grasas', 2, 'Grasas y proteínas como combustible', 'Cuando se acaba el azúcar guardado, el cuerpo abre la bodega de grasa. La proteína se usa menos, porque es parte de tu estructura.',
      `${table(['Reserva', 'Duración aproximada', 'Dónde'], [['Glucosa en sangre', 'Minutos', 'Sangre'], ['Glucógeno', 'Alrededor de un día', 'Hígado y músculo'], ['Grasa', 'Semanas', 'Tejido adiposo']])}
      <h3>Beta-oxidación</h3><p>Los ácidos grasos se cortan de <b>dos en dos carbonos</b>. Cada pedazo (acetil-CoA) entra al ciclo de Krebs. Un ácido palmítico, de 16 carbonos, deja alrededor de 106 ATP.</p>
      <h3>Cuerpos cetónicos</h3><p>El cerebro casi no usa grasas directamente. Si falta glucosa por mucho tiempo, el hígado convierte grasa en <b>cetonas</b>, que sí puede usar. Es normal en un ayuno; en la diabetes tipo 1 sin insulina suben sin control y acidifican la sangre: es una <b>urgencia médica</b> (cetoacidosis).</p>
      <h3>Aminoácidos y urea</h3>${mol('urea', 'Urea: la forma segura de sacar nitrógeno.')}
      <p>Al usar proteína como energía sobra nitrógeno en forma de amoniaco, que es tóxico. El hígado lo convierte en <b>urea</b> y el riñón la elimina. Por eso la urea en sangre ayuda a evaluar al riñón.</p>
      ${box('info', 'Cuando adelgazas, ¿a dónde se va la grasa?', '<p>La mayor parte sale por tu nariz. Al oxidarla, sus átomos terminan como CO₂ y agua: cerca de cuatro quintas partes de la masa se exhalan.</p>')}`,
      ['La grasa se corta de dos en dos carbonos.', 'Las cetonas alimentan al cerebro cuando falta glucosa.', 'La urea elimina el nitrógeno sobrante.'],
      ['Cuando pierdes grasa, ¿cómo sale la mayor parte de su masa?', ['Como CO₂ al respirar', 'Como sudor', 'Convertida en músculo', 'Como calor'], 'Los átomos no se destruyen: el carbono sale unido a oxígeno en cada exhalación.']),
    L('me-hormonas', 2, 'Insulina y glucagón: las órdenes', 'Después de comer, la insulina dice "guarda". Entre comidas, el glucagón dice "saca". El equilibrio entre ambas mantiene estable tu glucosa.',
      `${table(['', 'Insulina', 'Glucagón'], [['Cuándo sube', 'Al comer', 'Entre comidas'], ['Hígado', 'Guarda glucosa como glucógeno', 'Libera y fabrica glucosa'], ['Músculo', 'Abre la puerta a la glucosa (GLUT4)', 'Casi sin efecto'], ['Grasa', 'Guarda', 'Favorece su liberación'], ['Resultado', 'Baja la glucosa', 'Sube la glucosa']])}
      <h3>Otras voces en la conversación</h3>
      ${ul(['<b>Adrenalina:</b> libera glucosa de emergencia.', '<b>Cortisol:</b> eleva la glucosa cuando hay estrés prolongado.', '<b>GLP-1:</b> sale del intestino al comer, ayuda a la insulina, frena el vaciado del estómago y da saciedad. Los fármacos como la semaglutida lo imitan.', '<b>Leptina:</b> sale de la grasa y avisa que hay reservas.'])}
      <h3>Resistencia a la insulina</h3><p>Si la célula recibe la señal pero responde poco, el páncreas compensa fabricando más. Cuando ya no alcanza, la glucosa sube: es el camino a la diabetes tipo 2 (${x('l/sa-diabetes', 'ver tratamiento')}).</p>
      ${box('tip', 'Por qué ayuda moverse', '<p>Al contraerse, el músculo mete glucosa <b>sin necesitar insulina</b>. Por eso caminar después de comer reduce el pico de azúcar.</p>')}`,
      ['Insulina guarda; glucagón libera.', 'El ejercicio mete glucosa al músculo sin insulina.', 'Resistencia: hay señal, pero poca respuesta.'],
      ['¿Qué hace la insulina en el músculo?', ['Permite que entre glucosa', 'Rompe músculo', 'Libera glucosa a la sangre', 'Fabrica glucagón'], 'Hace que los transportadores GLUT4 lleguen a la membrana.']),
    L('me-foto', 1, 'Fotosíntesis: donde empieza todo', 'Las plantas hacen lo contrario que tú: toman CO₂, agua y luz, y fabrican azúcar y oxígeno.',
      `<div class="eq">6 CO₂ + 6 H₂O + luz → C₆H₁₂O₆ + 6 O₂</div>
      <p>Compárala con la respiración: es la misma ecuación al revés. Casi toda la energía de tu comida fue, primero, luz del sol.</p>
      ${ol(['<b>Fase luminosa.</b> La clorofila captura luz y rompe agua. Se libera el oxígeno y se cargan ATP y NADPH.', '<b>Ciclo de Calvin.</b> Con esa energía, la enzima <b>rubisco</b> pega el CO₂ del aire a un azúcar. Es una de las proteínas más abundantes del planeta.'])}
      ${box('info', 'Un árbol está hecho de aire', '<p>La madera no sale de la tierra. Casi toda su masa seca viene del <b>CO₂ del aire</b>; del suelo toma agua y minerales.</p>')}
      ${box('cruce', 'Un blanco perfecto para herbicidas', `<p>Como los animales no hacemos fotosíntesis, varios ${x('l/pl-herbicidas', 'herbicidas')} la bloquean. También atacan rutas con las que la planta fabrica aminoácidos que nosotros obtenemos de la comida.</p>`)}`,
      ['La fotosíntesis es la respiración al revés.', 'El oxígeno sale del agua, no del CO₂.', 'La masa de un árbol viene sobre todo del aire.'],
      ['¿De dónde sale la mayor parte de la masa seca de un árbol?', ['Del CO₂ del aire', 'De la tierra', 'Del agua de lluvia solamente', 'Del fertilizante'], 'El carbono de la celulosa entró por las hojas como CO₂.']),
  ]);

  const figDogma = D.svg(400, 250, 'Del ADN a la proteína', () => D.box(90, 10, 220, 44, 'ADN (núcleo)', 'c') + D.arrow(200, 56, 200, 96) + D.txt(215, 76, 'transcripción: copiar', 'muted small', 'start') + D.box(90, 100, 220, 44, 'ARN mensajero', 'v') + D.arrow(200, 146, 200, 186) + D.txt(215, 166, 'traducción: ensamblar', 'muted small', 'start') + D.box(90, 190, 220, 44, 'Proteína', 'a'));
  CA.chapter({ id: 'genes', icon: '🧬', title: 'Genes: del ADN a la proteína', short: 'Genes y ADN', group: G, color: '#8ed0ff', labs: ['adn'],
    desc: 'Cómo una secuencia de letras se convierte en una proteína, qué pasa cuando hay un error y cómo aprendimos a leer y editar ese texto.' },
  { horas: 2, pre: ['bio', 'celula'], analogia: 'El genoma es un recetario que no sale de la biblioteca. Copias una receta en un papel (ARN) y la llevas a la cocina (ribosoma), donde se prepara el platillo (proteína).',
    obj: ['Explicar transcripción y traducción.', 'Usar el código genético para traducir una secuencia.', 'Clasificar mutaciones.', 'Entender PCR, secuenciación y CRISPR.'],
    resumen: ['ADN → ARN → proteína.', 'Tres letras forman un codón; un codón, un aminoácido.', 'Una mutación puede no hacer nada o cambiarlo todo.', 'PCR copia, la secuenciación lee, CRISPR edita.'],
    fuentes: [['Genoma.gov: glosario en español', 'https://www.genome.gov/es/genetics-glossary'], ['Learn.Genetics, Universidad de Utah', 'https://learn.genetics.utah.edu/es/'], ['Innovative Genomics Institute: CRISPR (inglés)', 'https://innovativegenomics.org/education/']] },
  [
    L('ge-dogma', 1, 'De gen a proteína', 'Un gen es una receta. Primero se copia a ARN y luego el ribosoma la lee de tres en tres letras para armar la proteína.',
      `${fig(figDogma, 'El flujo de la información en la célula.')}
      <h3>Leer de tres en tres</h3><p>Cada grupo de tres letras es un <b>codón</b>. Hay 64 codones posibles para 20 aminoácidos, así que varios significan lo mismo. <b>AUG</b> es el inicio; <b>UAA, UAG y UGA</b> son el alto.</p>
      ${table(['Paso', 'Secuencia'], [['ADN (cadena codificante)', '<code>ATG GTG CAT CTG ACT</code>'], ['ARN mensajero (T → U)', '<code>AUG GUG CAU CUG ACU</code>'], ['Proteína', 'Met – Val – His – Leu – Thr']])}
      <p>Son las primeras letras de una de las cadenas de tu hemoglobina.</p>
      <h3>Solo una parte del ADN es receta</h3><p>Tienes cerca de 20 000 genes que codifican proteínas, y ocupan entre 1 y 2 % del genoma. Del resto, una parte regula cuándo y dónde se encienden los genes. Todas tus células tienen casi el mismo ADN: una neurona y una célula de piel se distinguen por <b>qué genes usan</b>.</p>${lab('adn', 'Traducir una secuencia')}`,
      ['Transcripción: ADN a ARN. Traducción: ARN a proteína.', 'Un codón son tres letras.', 'Las células se distinguen por los genes que encienden.'],
      ['¿Cuántas letras de ARN hacen falta para un aminoácido?', ['Tres', 'Una', 'Dos', 'Veinte'], 'Con dos letras habría 16 combinaciones, insuficientes para 20 aminoácidos; con tres hay 64.']),
    L('ge-mutaciones', 2, 'Mutaciones: cuando cambia una letra', 'Una mutación es un cambio en el texto. A veces no se nota, a veces cambia una palabra y a veces arruina toda la frase.',
      `<p>Toma la frase <code>SOL SIN MAR</code>, que se lee de tres en tres:</p>
      ${table(['Tipo', 'Qué pasa', 'En la frase'], [['Silenciosa', 'Otro codón, mismo aminoácido', 'Se lee igual'], ['De sentido erróneo', 'Cambia un aminoácido', 'SOL <b>FIN</b> MAR'], ['Sin sentido', 'Aparece un alto', 'SOL ■'], ['Corrimiento', 'Se inserta o borra una letra', 'SO<b>S INM AR</b>']])}
      <p>El corrimiento suele ser el peor: altera todo lo que sigue.</p>
      <h3>¿De dónde vienen?</h3>${ul(['Errores al copiar: muy pocos, porque la enzima corrige.', 'Radiación ultravioleta del sol.', 'Sustancias como las del humo del tabaco.', 'Algunos virus.'])}
      <p>Tus células reparan miles de daños al día. El <b>cáncer</b> aparece cuando se acumulan errores en genes que controlan el crecimiento y la reparación.</p>
      ${box('info', 'También son la materia prima de la evolución', `<p>Una mutación al azar que permite a una bacteria sobrevivir a un antibiótico, o a un insecto a un plaguicida, se vuelve común en pocas generaciones. Míralo en el ${x('lab/resistencia', 'simulador de resistencia')}.</p>`)}${lab('adn', 'Provocar mutaciones')}`,
      ['Silenciosa, sentido erróneo, sin sentido, corrimiento.', 'La mayoría se repara o no tiene efecto.', 'La resistencia surge de mutaciones seleccionadas.'],
      ['¿Qué mutación suele causar más daño?', ['Borrar una sola letra al inicio del gen', 'Una silenciosa', 'Cambiar la última letra de un codón', 'Insertar tres letras juntas'], 'Desplaza la lectura de todo lo que sigue. Insertar tres letras agrega un aminoácido, pero conserva el marco.']),
    L('ge-herramientas', 2, 'Leer, copiar y editar: PCR, secuenciación y CRISPR', 'PCR es una fotocopiadora de ADN, la secuenciación es un lector y CRISPR son unas tijeras con GPS.',
      `<h3>PCR: copiar</h3>${ol(['Calentar (~95 °C): las dos cadenas se separan.', 'Enfriar (~55–60 °C): unos fragmentos guía (cebadores) se pegan al inicio y al final.', 'Templar (~72 °C): una enzima resistente al calor completa la copia.'])}
      <p>Cada ciclo duplica. En 30 ciclos una molécula se vuelve más de mil millones (2³⁰). Sirve para detectar virus, resolver crímenes y diagnosticar enfermedades.</p>
      <h3>Secuenciación: leer</h3><p>El primer genoma humano tomó más de una década y miles de millones de dólares. Hoy se lee uno en alrededor de un día, por cientos de dólares.</p>
      <h3>CRISPR: editar</h3><p>Es un sistema de defensa de las bacterias. Una <b>guía de ARN</b> busca la secuencia y la proteína <b>Cas9</b> corta ahí. La célula repara el corte y en ese momento se puede apagar o corregir un gen.</p>
      ${table(['Año', 'Avance'], [['2012', 'Charpentier y Doudna muestran que Cas9 se puede programar (Nobel 2020)'], ['2023', 'Se aprueba la primera terapia con CRISPR, para anemia falciforme (Casgevy)'], ['2025', 'Se reporta el primer tratamiento de edición diseñado para un solo bebé, con una enfermedad metabólica']])}
      ${box('warn', 'Preguntas éticas abiertas', '<p>Editar células de un paciente afecta solo a esa persona. Editar embriones cambia también a sus descendientes, y hoy está prohibido o rechazado en la mayoría de los países.</p>')}`,
      ['PCR duplica en cada ciclo.', 'CRISPR = guía de ARN + proteína que corta.', 'Ya hay terapias aprobadas con CRISPR.'],
      ['Después de 10 ciclos ideales de PCR, ¿cuántas copias salen de una molécula?', ['1 024', '10', '20', '100'], 'Se duplica cada vez: 2¹⁰ = 1 024.']),
    L('ge-expresion', 3, 'Encender y apagar genes', 'Tener una receta no significa cocinarla. La célula decide qué genes usar, cuánto y cuándo.',
      `${table(['Nivel de control', 'Qué ocurre', 'Fármacos que lo usan'], [['Cromatina', 'El ADN enrollado o suelto (metilación, acetilación)', 'Azacitidina en ciertos cánceres'], ['Transcripción', 'Factores que se pegan al promotor', 'Corticoides, tamoxifeno'], ['Maduración del ARN', 'Cortar y empalmar de distintas formas', 'Nusinersén, en atrofia muscular espinal'], ['ARN mensajero', 'Micro-ARN y ARN de interferencia lo destruyen', 'Inclisirán, para el colesterol'], ['Proteína', 'Se etiqueta con ubiquitina y se destruye', 'Bortezomib, en mieloma']])}
      <h3>Micro-ARN</h3><p>Son fragmentos de unas 22 letras que silencian mensajes. Su descubrimiento recibió el <b>Nobel de Medicina 2024</b> (Ambros y Ruvkun).</p>
      <h3>Epigenética, sin exagerar</h3><p>Las marcas químicas sobre el ADN cambian con la edad, la dieta o el tabaco y afectan qué genes se usan, sin cambiar la secuencia. Muchas se borran al formarse un embrión, así que las afirmaciones de que "heredas los traumas de tus abuelos" van más lejos de lo que la evidencia en humanos permite asegurar.</p>
      <h3>Vacunas de ARN mensajero</h3><p>Entregan una receta temporal en una burbuja de lípidos. Tus ribosomas fabrican la proteína, tu sistema inmune la aprende y el ARN se degrada. No entra al núcleo ni modifica tu ADN.</p>`,
      ['La expresión se regula en cinco niveles.', 'Un micro-ARN silencia mensajes.', 'El ARN mensajero de una vacuna se degrada y no toca el ADN.'],
      ['¿Qué hace un micro-ARN?', ['Silencia ARN mensajeros', 'Copia el ADN', 'Fabrica lípidos', 'Corta proteínas'], 'Se empareja con el mensajero y evita que se traduzca o promueve su destrucción.']),
  ]);
})();
