/* Capítulos 1 a 3: química desde cero, agua y pH, química del carbono */
(function () {
  const { box, table, cards, x, ul, ol, tl, lab, fig, mol } = CA.H, D = CA.D, L = CA.L;

  const figAtomo = D.svg(420, 300, 'Átomo de carbono', () => `<circle cx="210" cy="150" r="70" class="orb"/><circle cx="210" cy="150" r="125" class="orb"/>` + D.circ(210, 150, 34, '6 p⁺\n6 n⁰', 'a') +
    [[210, 80], [210, 220], [85, 150], [335, 150], [210, 25], [210, 275]].map(([a, b]) => D.circ(a, b, 9, '', 'c')).join('') + D.txt(268, 92, 'capa 1: 2', 'muted small', 'start') + D.txt(312, 52, 'capa 2: 4', 'muted small', 'start'));
  const figEnlaces = D.svg(440, 300, 'Tres formas de unirse', () =>
    D.txt(10, 24, 'Iónico: uno regala, otro recibe', 'big', 'start') + D.circ(90, 72, 26, 'Na⁺', 'c') + D.circ(330, 72, 32, 'Cl⁻', 'g') + D.arrow(122, 72, 292, 72, '1 electrón') +
    D.txt(10, 132, 'Covalente: comparten', 'big', 'start') + D.circ(180, 180, 30, 'H', 'a') + D.circ(225, 180, 30, 'H', 'a') + D.txt(300, 180, 'H–H', 'mono', 'start') +
    D.txt(10, 240, 'Puente de hidrógeno: atracción débil', 'big', 'start') + D.box(70, 258, 110, 34, 'H–O–H δ⁺', 'c') + `<line x1="184" y1="275" x2="256" y2="275" class="cut"/>` + D.box(260, 258, 110, 34, 'δ⁻ O–H₂', 'c'));

  CA.chapter({ id: 'quimica', icon: '⚛️', title: 'Química desde cero', short: 'Química desde cero', group: 'Cimientos', color: '#a3aeff', labs: ['tabla', 'molar', 'balance'],
    desc: 'Qué es la materia, qué es un átomo y cómo se unen los átomos para formar todo lo que tocas. No necesitas saber nada antes.' },
  { horas: 4, pre: [], analogia: 'Los átomos son como las letras: hay poco más de cien, pero al combinarlas salen todas las palabras. Las moléculas son las palabras y las reacciones son reescribir el texto con las mismas letras.',
    obj: ['Explicar qué es un átomo, un elemento y una molécula.', 'Leer una fórmula química como H₂O o C₆H₁₂O₆.', 'Distinguir los tres tipos de unión más importantes.', 'Balancear una reacción sencilla y entender qué es un mol.'],
    resumen: ['Todo está hecho de átomos; el número de protones dice qué elemento es.', 'Los átomos se unen para que su capa externa quede completa.', 'En una reacción los átomos cambian de pareja, pero no aparecen ni desaparecen.', 'El mol sirve para contar moléculas usando una balanza.'],
    fuentes: [['OpenStax: Química 2ed (gratis, en español)', 'https://openstax.org/details/books/qu%C3%ADmica-2ed'], ['IUPAC: tabla periódica oficial', 'https://iupac.org/what-we-do/periodic-table-of-elements/'], ['Khan Academy: Química', 'https://es.khanacademy.org/science/chemistry']] },
  [
    L('q-materia', 1, '¿Qué es la química y qué es la bioquímica?', 'La química estudia de qué están hechas las cosas y cómo se transforman. La bioquímica hace lo mismo, pero con los seres vivos: qué hay dentro de ti y qué reacciones te mantienen vivo.',
      `<p>Mira a tu alrededor: el agua, tu piel, el aire, una pastilla. Todo eso es <b>materia</b>: ocupa espacio y tiene masa. La química se hace dos preguntas sobre la materia: <b>¿de qué está hecha?</b> y <b>¿en qué se puede convertir?</b></p>
      <h3>Cambio físico y cambio químico</h3>
      ${table(['Cambio físico', 'Cambio químico'], [['El hielo se derrite: sigue siendo agua', 'La madera se quema: se vuelve ceniza, humo y gases'], ['La sal se disuelve: la recuperas al evaporar el agua', 'La leche se corta: sus proteínas cambian de forma y se juntan'], ['Cortas un papel', 'Un huevo se cuece: ya no vuelve a ser crudo']])}
      <p>La diferencia es simple: en un cambio químico terminas con <b>sustancias distintas</b> de las que tenías.</p>
      <h3>¿Dónde entra la bioquímica?</h3>
      <p>Tu cuerpo hace miles de cambios químicos por segundo. Digerir una tortilla, mover un dedo o recordar un nombre son reacciones. La bioquímica las estudia, y por eso sirve para tantas cosas:</p>
      ${cards([['💊 Medicamentos', 'Son moléculas que encajan en una pieza de tu cuerpo y la frenan o la activan.'], ['🌱 Plaguicidas', 'Bloquean una reacción que la plaga necesita para vivir.'], ['🧼 Limpieza', 'Un jabón rompe la grasa que envuelve a muchos virus.'], ['🩺 Diagnóstico', 'Un análisis de sangre mide moléculas para saber cómo funciona un órgano.']])}
      ${box('tip', 'La idea que se repite en todo el curso', '<p>Una molécula hace algo cuando <b>encaja</b> con otra. Un medicamento, un veneno y un desinfectante funcionan con esa misma regla; cambia con quién encajan y en qué cantidad.</p>')}`,
      ['La materia es todo lo que tiene masa y ocupa espacio.', 'Cambio químico: aparecen sustancias nuevas.', 'La bioquímica es la química de los seres vivos.'],
      ['¿Cuál de estos es un cambio químico?', ['Freír un huevo', 'Derretir mantequilla', 'Disolver azúcar en café', 'Romper un vaso'], 'Al freírlo, las proteínas cambian de forma y se unen entre sí: ya no puedes regresarlo a su estado crudo.']),
    L('q-atomo', 1, 'El átomo: la pieza más pequeña de un elemento', 'Si partes un pedazo de cobre una y otra vez, llegas a un átomo de cobre. Si partes ese átomo, deja de ser cobre.',
      `<p>Un <b>átomo</b> tiene un centro muy pequeño llamado <b>núcleo</b> y, alrededor, una nube de <b>electrones</b>.</p>
      ${fig(figAtomo, 'Átomo de carbono simplificado: 6 protones y 6 neutrones en el centro, 6 electrones en dos capas. En realidad los electrones no giran en círculos: forman nubes.')}
      ${table(['Partícula', 'Carga', 'Dónde está', 'Para qué te sirve saberlo'], [['Protón (p⁺)', 'Positiva', 'Núcleo', 'Su número dice <b>qué elemento es</b>'], ['Neutrón (n⁰)', 'Ninguna', 'Núcleo', 'Agrega masa; cambia el <b>isótopo</b>'], ['Electrón (e⁻)', 'Negativa', 'Capas alrededor', 'Los de afuera deciden <b>con quién se une</b>']])}
      <p>Un átomo con 6 protones siempre es carbono. Con 7 es nitrógeno. Con 8, oxígeno. No hay excepciones.</p>
      <h3>Iones: átomos con carga</h3>
      <p>Si un átomo pierde o gana electrones, queda con carga y se llama <b>ion</b>. El sodio pierde uno y queda Na⁺; el cloro gana uno y queda Cl⁻. Tus nervios funcionan moviendo iones de sodio, potasio y calcio.</p>
      <h3>Isótopos: mismo elemento, distinto peso</h3>
      <p>El carbono-12 y el carbono-14 tienen 6 protones, pero distinto número de neutrones. Algunos isótopos son radiactivos y en medicina se usan como "faros" para ver tumores en una tomografía PET.</p>
      ${box('info', '¿Qué tan pequeño es?', '<p>En el punto final de esta frase caben, en fila, varios millones de átomos.</p>')}`,
      ['El número de protones define el elemento.', 'Los electrones de la capa externa deciden las uniones.', 'Un ion es un átomo con carga; un isótopo, uno con otro número de neutrones.'],
      ['Un átomo tiene 8 protones, 8 neutrones y 10 electrones. ¿Qué es?', ['Un ion de oxígeno con carga 2−', 'Un átomo neutro de neón', 'Un isótopo de azufre', 'Un ion de oxígeno con carga 2+'], 'Ocho protones significa oxígeno. Tiene dos electrones de más, así que su carga es 2−.']),
    L('q-tabla', 1, 'La tabla periódica sin memorizar', 'La tabla periódica es un mapa. Los elementos de una misma columna se comportan parecido, como primos.',
      `<p>La tabla ordena los 118 elementos por su número de protones. No tienes que memorizarla: tienes que saber leerla.</p>
      ${ul(['<b>Columna (grupo):</b> mismos electrones externos, comportamiento parecido.', '<b>Fila (periodo):</b> cuántas capas de electrones tiene.', '<b>Izquierda y centro:</b> metales, que tienden a <i>perder</i> electrones.', '<b>Derecha:</b> no metales, que tienden a <i>ganarlos o compartirlos</i>.', '<b>Última columna:</b> gases nobles, con la capa externa llena; casi no reaccionan.'])}
      <h3>Los elementos de la vida</h3>
      <p>De los 118, tu cuerpo usa unos 25. Y con solo seis se arma cerca del 99 % de tu masa: oxígeno, carbono, hidrógeno, nitrógeno, calcio y fósforo.</p>
      ${table(['Elemento', '% de tu masa', 'Dónde lo encuentras'], [['Oxígeno (O)', '~65', 'Agua y casi todas las moléculas'], ['Carbono (C)', '~18', 'El esqueleto de proteínas, grasas y azúcares'], ['Hidrógeno (H)', '~10', 'Agua y todo lo orgánico'], ['Nitrógeno (N)', '~3', 'Proteínas y ADN'], ['Calcio (Ca)', '~1.5', 'Huesos, dientes y señales'], ['Fósforo (P)', '~1', 'ADN, ATP y membranas']])}
      <p>Otros aparecen en cantidades mínimas y aun así son indispensables: el <b>hierro</b> carga oxígeno en la sangre, el <b>yodo</b> forma las hormonas de la tiroides y el <b>zinc</b> ayuda a cientos de enzimas.</p>${lab('tabla', 'Explorar la tabla periódica')}`,
      ['Misma columna, comportamiento parecido.', 'Los metales pierden electrones; los no metales los ganan o comparten.', 'Seis elementos forman cerca del 99 % de tu cuerpo.'],
      ['El sodio y el potasio reaccionan de forma parecida. ¿Por qué?', ['Están en la misma columna y tienen un electrón externo', 'Pesan lo mismo', 'Están en la misma fila', 'Los dos son gases nobles'], 'Comparten grupo: ambos tienen un solo electrón en la capa externa y tienden a perderlo.']),
    L('q-enlaces', 1, 'Cómo se unen los átomos', 'Los átomos quieren tener completa su capa de afuera. Para lograrlo regalan, reciben o comparten electrones. Eso es un enlace.',
      `${fig(figEnlaces, 'Iónico, covalente y puente de hidrógeno. Los dos primeros unen átomos; el tercero atrae moléculas entre sí.')}
      <h3>Enlace iónico</h3><p>Un átomo entrega electrones y otro los recibe. Quedan con cargas opuestas y se atraen. Así es la sal de mesa, NaCl. En agua se separan con facilidad.</p>
      <h3>Enlace covalente</h3><p>Dos átomos <b>comparten</b> electrones. Es el enlace fuerte de la vida: une los átomos de tus proteínas, tu ADN y casi todos los medicamentos. Puede ser sencillo (–), doble (=) o triple (≡).</p>
      <h3>Atracciones débiles</h3><p>El <b>puente de hidrógeno</b> es una atracción entre un hidrógeno algo positivo y un oxígeno o nitrógeno algo negativo. Uno solo es débil; millones juntos sostienen la doble hélice del ADN.</p>
      ${box('cruce', 'Por qué importa que sean débiles', `<p>Casi todos los medicamentos se pegan a su blanco con atracciones débiles: por eso el efecto se pasa. Unos pocos, como la aspirina y la penicilina, forman un enlace covalente y dejan inutilizada a la enzima. Lo verás en ${x('l/en-inhibidores', 'inhibidores')}.</p>`)}
      ${table(['Átomo', 'Uniones que suele formar'], [['Hidrógeno', '1'], ['Oxígeno', '2'], ['Nitrógeno', '3'], ['Carbono', '4']])}
      <p>Con esa tablita ya puedes revisar si una molécula está bien dibujada. El metano, por ejemplo, tiene un carbono con 4 uniones y 4 hidrógenos con una cada uno.</p>`,
      ['Iónico: se transfieren electrones. Covalente: se comparten.', 'Hidrógeno 1, oxígeno 2, nitrógeno 3, carbono 4.', 'Los puentes de hidrógeno son débiles, pero muchos juntos sostienen al ADN.'],
      ['¿Qué tipo de enlace mantiene unidos los átomos dentro de una molécula de glucosa?', ['Covalente', 'Iónico', 'Puente de hidrógeno', 'Magnético'], 'Carbono, hidrógeno y oxígeno comparten electrones: son enlaces covalentes.']),
    L('q-moleculas', 1, 'Leer fórmulas y dibujos de moléculas', 'Una fórmula es una lista de ingredientes: H₂O significa dos hidrógenos y un oxígeno. El dibujo muestra además cómo están conectados.',
      `<p>En una fórmula, la letra es el elemento y el número pequeño dice cuántos átomos hay. Sin número significa uno.</p>
      ${mol(['agua', 'co2', 'metano', 'etanol'], 'Cuatro moléculas sencillas. Toca cualquiera para girarla en 3D.')}
      <h3>El truco para leer dibujos de química</h3>
      <p>Los químicos escriben mucho, así que abrevian. En un dibujo de líneas:</p>
      ${ol(['Cada <b>esquina</b> y cada <b>punta</b> sin letra es un <b>carbono</b>.', 'Los hidrógenos pegados a carbono <b>no se dibujan</b>: se dan por hechos hasta completar 4 uniones.', 'Todo lo que no es carbono ni hidrógeno <b>sí se escribe</b>: O, N, S, P, Cl…', 'Dos líneas juntas son un <b>doble enlace</b>.'])}
      ${mol(['benceno', 'aspirina'], 'El benceno es un hexágono: seis esquinas, seis carbonos. La aspirina es ese mismo anillo con dos ramas.')}
      <p>Cuenta los carbonos de la aspirina: seis del anillo, dos de la rama con CH₃ y uno del grupo ácido. Nueve en total, y su fórmula es C₉H₈O₄. Ya sabes leer la estructura de un medicamento.</p>
      ${box('info', 'Misma fórmula, distinta molécula', '<p>La glucosa y la fructosa son ambas C₆H₁₂O₆, pero sus átomos están conectados de otra manera. Se llaman <b>isómeros</b> y tu cuerpo las trata distinto.</p>')}${lab('moleculas', 'Ver moléculas en 3D')}`,
      ['El número pequeño dice cuántos átomos hay.', 'En los dibujos, cada esquina es un carbono.', 'Los isómeros comparten fórmula, pero no estructura.'],
      ['En un dibujo de líneas, ¿qué hay en una esquina sin letra?', ['Un carbono', 'Un hidrógeno', 'Un oxígeno', 'Nada, solo es un doblez'], 'Por convención, las esquinas y puntas sin letra son carbonos con los hidrógenos necesarios.']),
    L('q-reacciones', 1, 'Reacciones: átomos que cambian de pareja', 'En una reacción los átomos se separan y se vuelven a unir de otra forma. No se crea ni se pierde ninguno, por eso los dos lados deben tener la misma cuenta.',
      `<p>Una reacción se escribe como una receta: lo que pones (<b>reactivos</b>) → lo que obtienes (<b>productos</b>).</p>
      <div class="eq">CH₄ + 2 O₂ → CO₂ + 2 H₂O</div>
      <p>Es la flama de tu estufa si usa gas natural: metano más oxígeno da dióxido de carbono y agua.</p>
      <h3>Balancear paso a paso</h3>
      ${ol(['Escribe la reacción sin números: CH₄ + O₂ → CO₂ + H₂O.', '<b>Carbono:</b> 1 y 1. Listo.', '<b>Hidrógeno:</b> 4 a la izquierda, 2 a la derecha. Pon un 2 delante del agua.', '<b>Oxígeno:</b> ahora hay 2 + 2 = 4 a la derecha. Pon un 2 delante del O₂.', 'Revisa: 1 C, 4 H y 4 O en ambos lados.'])}
      <p>Los números grandes se cambian; los pequeños <b>nunca</b>, porque cambiarían la sustancia. H₂O es agua y H₂O₂ es agua oxigenada.</p>
      <h3>Energía: dar o pedir</h3>
      ${cards([['🔥 Exotérmica', 'Libera calor. Quemar gas, la respiración de tus células.'], ['❄️ Endotérmica', 'Absorbe calor. La fotosíntesis, las bolsas de frío instantáneo.']])}
      <p>Incluso una reacción que libera energía necesita un <b>empujón inicial</b> (energía de activación): por eso el gas no arde hasta que acercas una chispa. En tu cuerpo ese empujón lo reducen las ${x('s/enzimas', 'enzimas')}.</p>${lab('balance', 'Balanceador de ecuaciones')}`,
      ['Reactivos → productos, con los mismos átomos en ambos lados.', 'Se cambian los números grandes, nunca los pequeños.', 'Toda reacción necesita una energía de activación.'],
      ['Al balancear H₂ + O₂ → H₂O, ¿qué queda?', ['2 H₂ + O₂ → 2 H₂O', 'H₂ + O₂ → H₂O₂', 'H₂ + 2 O₂ → 2 H₂O', '4 H₂ + O₂ → 2 H₂O'], 'Con 2 aguas necesitas 4 hidrógenos y 2 oxígenos. Cambiar a H₂O₂ daría agua oxigenada, otra sustancia.']),
    L('q-mol', 2, 'El mol y la concentración', 'Un mol es una docena gigantesca. En vez de 12 cosas son 602 mil trillones de moléculas, justo lo necesario para poder pesarlas en una balanza normal.',
      `<p>Las moléculas son demasiado pequeñas para contarlas. El truco es pesarlas. Un <b>mol</b> son 6.022 × 10²³ unidades, y está elegido para que se cumpla esto:</p>
      ${box('tip', 'La regla de oro', '<p>El peso de una molécula en la tabla periódica, expresado en gramos, contiene un mol. El agua suma 18, así que <b>18 g de agua son 1 mol</b>.</p>')}
      <h3>Masa molar, paso a paso</h3>
      <p>Glucosa, C₆H₁₂O₆: 6 × 12.011 + 12 × 1.008 + 6 × 15.999 = <b>180.16 g/mol</b>.</p>
      <h3>Concentración: cuánto hay en cuánto</h3>
      ${table(['Forma', 'Significa', 'Dónde la ves'], [['% m/v', 'gramos en 100 mL', 'Suero salino 0.9 %: 0.9 g de sal en 100 mL'], ['mg/dL', 'miligramos en 100 mL', 'Glucosa en tu análisis de sangre'], ['Molaridad (M)', 'moles en 1 litro', 'Laboratorio'], ['ppm', 'miligramos en 1 litro de agua', 'Cloro en el agua, residuos de plaguicidas']])}
      <h3>Diluir</h3><div class="eq">C₁ × V₁ = C₂ × V₂</div>
      <p>Tienes cloro al 5 % (50 000 ppm) y quieres 1 litro a 1 000 ppm: V₁ = 1 000 × 1 000 mL ÷ 50 000 = <b>20 mL</b>. Completas con agua hasta el litro.</p>${lab('molar', 'Calculadora de masa molar')} ${lab('dilucion', 'Calculadora de diluciones')}`,
      ['1 mol = 6.022 × 10²³ partículas.', 'La masa molar se obtiene sumando la tabla periódica.', 'C₁V₁ = C₂V₂ sirve para cualquier dilución.'],
      ['¿Cuántos moles hay en 36 g de agua (18 g/mol)?', ['2 moles', '18 moles', '0.5 moles', '36 moles'], '36 g ÷ 18 g/mol = 2 mol.']),
  ]);

  const figAgua = D.svg(420, 250, 'Moléculas de agua unidas por puentes de hidrógeno', () => { const w = (cx, cy, r) => { const a = (r * Math.PI) / 180, h = (s) => [cx + 40 * Math.cos(a + s * 0.912), cy + 40 * Math.sin(a + s * 0.912)]; const [p, q] = [h(1), h(-1)]; return `<line x1="${cx}" y1="${cy}" x2="${p[0]}" y2="${p[1]}" class="bus thin"/><line x1="${cx}" y1="${cy}" x2="${q[0]}" y2="${q[1]}" class="bus thin"/>` + D.circ(cx, cy, 23, 'O δ⁻', 'r') + D.circ(p[0], p[1], 14, 'δ⁺', 'c') + D.circ(q[0], q[1], 14, 'δ⁺', 'c'); };
    return `<line x1="146" y1="118" x2="186" y2="126" class="cut"/><line x1="262" y1="153" x2="300" y2="174" class="cut"/>` + w(95, 85, 52) + w(215, 130, 52) + w(330, 190, 180) + D.txt(210, 235, 'línea punteada = puente de hidrógeno', 'muted small'); });
  const figPH = D.stack('Escala de pH', [['pH 1–2 · jugo gástrico', 'r', 'muy ácido'], ['pH 2–3 · limón, vinagre', 'y', 'ácido'], ['pH 5.5 · piel', 'y', 'ligeramente ácido'], ['pH 7 · agua pura', 'g', 'neutro'], ['pH 7.4 · sangre', 'g', 'casi neutro'], ['pH 9–10 · jabón', 'c', 'básico'], ['pH 11–13 · cloro, amoniaco', 'v', 'muy básico'], ['pH 14 · sosa cáustica', 'v', 'corrosivo']], { w: 250, side: 170, h: 32 });

  CA.chapter({ id: 'agua', icon: '💧', title: 'Agua, ácidos y pH', short: 'Agua y pH', group: 'Cimientos', color: '#7fb2ff', labs: ['ph', 'dilucion'],
    desc: 'Eres más de la mitad agua. Entender por qué disuelve unas cosas y otras no, y qué es el pH, explica desde el jabón hasta cómo se absorbe una pastilla.' },
  { horas: 2, pre: ['quimica'], analogia: 'El agua es como un imán con dos polos: se pega a todo lo que tenga carga y empuja a un lado a las grasas, que no tienen de dónde agarrarse.',
    obj: ['Explicar por qué el agua y el aceite no se mezclan.', 'Interpretar un valor de pH.', 'Entender cómo la sangre mantiene su pH.', 'Predecir hacia dónde se mueve una reacción en equilibrio.'],
    resumen: ['El agua es polar: disuelve sales y azúcares, no grasas.', 'Cada unidad de pH es un cambio de 10 veces.', 'Los amortiguadores evitan cambios bruscos de pH.', 'El equilibrio se mueve para compensar lo que le cambias.'],
    fuentes: [['OpenStax: Química, ácidos y bases', 'https://openstax.org/details/books/qu%C3%ADmica-2ed'], ['LibreTexts en español', 'https://espanol.libretexts.org/']] },
  [
    L('ag-polar', 1, 'Por qué el agua es tan especial', 'El agua tiene un lado un poco negativo y otro un poco positivo. Eso hace que sus moléculas se peguen entre sí y a muchas otras cosas.',
      `<p>En el agua, el oxígeno jala los electrones con más fuerza que el hidrógeno. El resultado: el oxígeno queda un poco negativo (δ⁻) y los hidrógenos un poco positivos (δ⁺). A eso se le llama ser <b>polar</b>.</p>
      ${fig(figAgua, 'El lado positivo de una molécula atrae al lado negativo de otra.')}
      <h3>Lo que logra esa atracción</h3>
      ${cards([['Se queda líquida', 'Moléculas de tamaño parecido, como el metano, son gases a temperatura ambiente.'], ['Regula la temperatura', 'Cuesta mucho calentarla; por eso sudar te enfría.'], ['Sube por las plantas', 'Las moléculas se jalan unas a otras desde la raíz hasta la hoja.'], ['El hielo flota', 'Al congelarse, sus moléculas se acomodan más separadas.']])}
      <h3>Agua y aceite</h3>
      <p>Regla práctica: <b>lo parecido disuelve a lo parecido</b>. El agua disuelve lo que tiene carga o es polar (sal, azúcar, alcohol). El aceite no tiene cargas, así que el agua lo deja fuera y se junta en gotas.</p>
      ${table(['Término', 'Significa', 'Ejemplo'], [['<b>Hidrofílico</b>', 'Ama el agua', 'Sal, azúcar, vitamina C'], ['<b>Hidrofóbico</b>', 'Evita el agua', 'Aceite, cera, vitamina D'], ['<b>Anfipático</b>', 'Tiene las dos partes', 'Jabón, membrana celular']])}
      ${box('cruce', 'Esto decide a dónde llega un medicamento', `<p>Una molécula muy hidrofílica casi no cruza membranas. Una muy hidrofóbica no se disuelve en la sangre y se guarda en la grasa, como el ${x('l/pl-insecticidas', 'DDT')}. Un buen medicamento suele estar en medio.</p>`)}`,
      ['El agua es polar: tiene un lado positivo y uno negativo.', 'Lo parecido disuelve a lo parecido.', 'Anfipático: una parte ama el agua y otra la evita.'],
      ['¿Por qué el aceite no se disuelve en agua?', ['No tiene cargas a las que el agua pueda atraer', 'Pesa más que el agua', 'Está siempre más caliente', 'Es una mezcla y el agua no'], 'El agua prefiere atraerse consigo misma; el aceite, sin cargas, queda fuera. Además es menos denso, por eso flota.']),
    L('ag-ph', 1, 'Ácidos, bases y la escala de pH', 'Un ácido suelta hidrógenos con carga (H⁺) y una base los atrapa. El pH mide cuántos hay sueltos: número bajo, mucho ácido.',
      `<p>Un <b>ácido</b> entrega H⁺. Una <b>base</b> (o álcali) los recibe. El <b>pH</b> va normalmente de 0 a 14 y funciona al revés de lo que esperas: <b>entre más bajo, más ácido</b>.</p>
      ${fig(figPH, 'Valores aproximados de sustancias conocidas.')}
      ${box('warn', 'Cada número vale 10 veces', '<p>De pH 5 a pH 4 hay 10 veces más ácido. De pH 7 a pH 4 hay 1 000 veces más. No es una escala pareja como la de una regla.</p>')}
      <div class="eq">pH = −log₁₀ [H⁺]</div>
      <h3>Neutralizar</h3>
      <p>Al juntar un ácido y una base se forman agua y una sal. Es lo que hace un antiácido con la acidez del estómago. La reacción libera calor, y por eso <b>nunca</b> se neutraliza una quemadura química en la piel: se enjuaga con mucha agua.</p>
      <h3>¿Por qué los dos extremos son peligrosos?</h3>
      <p>Los ácidos fuertes coagulan las proteínas de la piel. Las bases fuertes, como la sosa, convierten la grasa en jabón y siguen avanzando hacia adentro; por eso una base puede ser incluso peor que un ácido.</p>
      ${box('casa', 'Haz tu propio indicador', '<p>Hierve hojas de col morada 10 minutos y guarda el agua. Se pone <b>rosa</b> con vinagre o limón y <b>verde o azul</b> con bicarbonato. Es un cambio de color por pH, hecho con pigmentos llamados antocianinas. No uses cloro ni destapacaños para probar.</p>')}${lab('ph', 'Jugar con el pH')}`,
      ['pH bajo = ácido; pH alto = básico; 7 = neutro.', 'Un punto de pH es un cambio de 10 veces.', 'Las bases fuertes también queman, y muy profundo.'],
      ['¿Cuántas veces más ácido es un líquido de pH 3 que uno de pH 5?', ['100 veces', '2 veces', '20 veces', '1 000 veces'], 'Son dos unidades de pH: 10 × 10 = 100.']),
    L('ag-buffer', 2, 'Amortiguadores: cómo la sangre cuida su pH', 'Un amortiguador es como una esponja: absorbe el ácido o la base que sobra para que el pH casi no cambie.',
      `<p>Tu sangre vive entre pH <b>7.35 y 7.45</b>. Salirse de ahí es grave, porque las proteínas cambian de forma con el pH. La defensa es un <b>amortiguador</b> (en inglés, <i>buffer</i>): un ácido débil junto con su pareja, la base.</p>
      <div class="eq">CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻</div>
      ${table(['Si pasa esto…', 'El cuerpo responde'], [['Sobra ácido (ejercicio intenso)', 'El bicarbonato (HCO₃⁻) atrapa H⁺ y respiras más rápido para sacar CO₂'], ['Falta ácido', 'Respiras más lento y los riñones eliminan bicarbonato']])}
      <h3>pKa: el punto donde se reparten</h3>
      <p>El <b>pKa</b> es el pH en el que la mitad de las moléculas soltó su H⁺ y la otra mitad no. Un amortiguador trabaja mejor cerca de su pKa.</p>
      <div class="eq">pH = pKa + log ([base] ÷ [ácido])</div>
      ${box('salud', 'Aplicación: ¿dónde se absorbe una pastilla?', '<p>La aspirina tiene pKa cercano a 3.5. En el estómago (pH 1–2) casi toda está sin carga y puede cruzar membranas. En el intestino queda cargada, pero ahí la superficie es tan grande que la mayor parte se absorbe de todos modos.</p>')}`,
      ['Un amortiguador es un ácido débil con su base.', 'La sangre se mantiene entre 7.35 y 7.45.', 'En pH = pKa, mitad y mitad.'],
      ['¿Por qué respiras más rápido al hacer ejercicio intenso?', ['Para sacar CO₂ y evitar que baje el pH de la sangre', 'Para enfriar los pulmones', 'Para fabricar bicarbonato', 'Para subir el nitrógeno'], 'Además de traer oxígeno, expulsar CO₂ mueve el equilibrio y retira ácido.']),
    L('ag-equilibrio', 2, 'Equilibrio químico', 'Muchas reacciones van y vienen. Si empujas de un lado, la reacción se mueve al otro para compensar.',
      `<p>La flecha doble (⇌) indica que la reacción ocurre en ambos sentidos. Cuando las dos velocidades se igualan hay <b>equilibrio</b>: todo sigue moviéndose, pero las cantidades ya no cambian.</p>
      <h3>Principio de Le Chatelier</h3>
      ${table(['Si cambias…', 'El equilibrio se mueve…'], [['Agregas reactivo', 'Hacia los productos'], ['Quitas producto', 'Hacia los productos'], ['Calientas una reacción que libera calor', 'Hacia los reactivos'], ['Aumentas la presión con gases', 'Hacia el lado con menos moléculas de gas']])}
      <h3>Tu cuerpo casi nunca llega al equilibrio</h3>
      <p>Una célula en equilibrio total está muerta. Los seres vivos se mantienen en <b>estado estacionario</b>: entra comida, salen desechos, y las cantidades se conservan porque el flujo no para. Es como una regadera abierta con la coladera destapada: el nivel es constante, pero el agua es siempre nueva.</p>
      <h3>¿Ocurrirá una reacción?</h3>
      <p>Lo dice la <b>energía libre de Gibbs (ΔG)</b>. Si ΔG es negativa, la reacción puede ocurrir por sí sola; si es positiva, necesita ayuda. La célula "paga" las difíciles acoplándolas a la ruptura de ${x('l/me-energia', 'ATP')}. Ojo: ΔG dice <i>si puede</i> ocurrir, no <i>qué tan rápido</i>.</p>`,
      ['Equilibrio: las dos direcciones van a la misma velocidad.', 'El sistema se mueve para compensar el cambio.', 'ΔG negativa: puede ocurrir. No dice qué tan rápido.'],
      ['En un equilibrio retiras el producto conforme se forma. ¿Qué pasa?', ['Se forma más producto', 'La reacción se detiene', 'Se forma más reactivo', 'Nada cambia'], 'La reacción avanza para reponer lo que quitas. Las células usan ese truco todo el tiempo.']),
  ]);

  CA.chapter({ id: 'carbono', icon: '⬡', title: 'Química del carbono', short: 'Química del carbono', group: 'Cimientos', color: '#c79bff', labs: ['moleculas', 'molar'],
    desc: 'El carbono es el esqueleto de los medicamentos, los plaguicidas, las grasas y el ADN. Aprende a reconocer las piezas que les dan su personalidad.' },
  { horas: 2, pre: ['quimica', 'agua'], analogia: 'El carbono es como una pieza de construcción con cuatro conectores: puedes armar cadenas, ramas y anillos. Los grupos funcionales son los accesorios que cambian lo que hace el modelo.',
    obj: ['Explicar por qué la vida usa carbono.', 'Reconocer los grupos funcionales más comunes.', 'Entender por qué la forma de espejo de una molécula puede cambiar su efecto.', 'Predecir si una molécula se disolverá en agua o en grasa.'],
    resumen: ['El carbono forma cuatro uniones estables y se une consigo mismo.', 'Los grupos funcionales predicen el comportamiento.', 'Dos moléculas de espejo pueden tener efectos distintos.', 'La forma decide si una molécula encaja.'],
    fuentes: [['PubChem (base de datos de moléculas)', 'https://pubchem.ncbi.nlm.nih.gov/'], ['Premio Nobel de Química 2026', 'https://www.nobelprize.org/prizes/chemistry/2026/summary/'], ['OpenStax: Organic Chemistry (inglés)', 'https://openstax.org/details/books/organic-chemistry']] },
  [
    L('ca-carbono', 1, '¿Por qué la vida está hecha de carbono?', 'El carbono puede unirse a cuatro átomos a la vez, incluso a otros carbonos. Con eso arma cadenas largas, ramas y anillos.',
      `<p>Conocemos millones de compuestos de carbono, más que de casi todos los demás elementos juntos. Hay tres razones:</p>
      ${ol(['<b>Cuatro uniones:</b> es el átomo pequeño con más conexiones estables.', '<b>Se une consigo mismo:</b> forma cadenas de miles de átomos.', '<b>Uniones ni muy fuertes ni muy débiles:</b> duran, pero una enzima puede romperlas.'])}
      ${mol(['etanol', 'palmitico', 'benceno', 'colesterol'], 'Cadena corta, cadena larga, anillo y cuatro anillos fusionados: todo es esqueleto de carbono.')}
      <h3>"Orgánico" no quiere decir "sano"</h3>
      <p>En química, <b>orgánico</b> significa "hecho de carbono e hidrógeno". La gasolina es orgánica. El veneno de una serpiente también. En el supermercado la palabra se refiere a cómo se cultivó algo: es otra cosa.</p>
      ${box('info', 'El experimento que cambió la idea de la vida', `<p>Se creía que las moléculas de los seres vivos tenían una "fuerza vital" imposible de copiar. En 1828 Friedrich Wöhler obtuvo <b>urea</b>, un desecho de la orina, a partir de una sal sin vida. La urea del laboratorio y la del cuerpo son idénticas: una molécula no recuerda de dónde viene.</p>`)}
      <p>Esa última frase resuelve muchas dudas sobre lo "natural" y lo "sintético": importa <b>qué molécula es</b> y <b>cuánta</b> hay.</p>`,
      ['El carbono forma 4 uniones y cadenas largas.', 'Orgánico en química = con carbono e hidrógeno.', 'Una molécula natural y una sintética iguales son indistinguibles.'],
      ['La vitamina C de una naranja y la vitamina C hecha en una fábrica son…', ['La misma molécula, con el mismo efecto', 'Distintas: la natural es más fuerte', 'Distintas: la sintética no se absorbe', 'Iguales solo si es orgánica'], 'Si la estructura es idéntica, el cuerpo no puede distinguirlas. La naranja, claro, trae además fibra y otras cosas.']),
    L('ca-grupos', 1, 'Grupos funcionales: la personalidad de una molécula', 'Son pequeños grupos de átomos que siempre se comportan parecido. Si los reconoces, puedes adivinar qué hará una molécula.',
      `<p>El esqueleto de carbono casi no reacciona. La acción ocurre en los <b>grupos funcionales</b>.</p>
      ${table(['Grupo', 'Se ve así', 'Comportamiento', 'Dónde está'], [['Alcohol (hidroxilo)', '–OH', 'Ama el agua', 'Etanol, azúcares, glicerina'], ['Ácido carboxílico', '–COOH', 'Suelta H⁺: es ácido', 'Vinagre, grasas, aspirina'], ['Amina', '–NH₂', 'Atrapa H⁺: es básica', 'Aminoácidos, muchos fármacos'], ['Éster', '–COO–', 'Se rompe con agua o enzimas; huele a fruta', 'Grasas, aromas, permetrina'], ['Amida', '–CO–NH–', 'Muy resistente', 'Proteínas, paracetamol'], ['Fosfato', '–PO₄', 'Muy cargado, guarda energía', 'ATP, ADN, glifosato'], ['Tiol', '–SH', 'Forma puentes entre proteínas', 'Cabello, insulina'], ['Halógeno', '–Cl, –F', 'Hace la molécula más estable', 'Fármacos y plaguicidas']])}
      ${mol(['acetico', 'lalanina', 'paracetamol', 'glifosato'], 'Busca el –COOH en el vinagre y la alanina, la amida en el paracetamol y el fosfato en el glifosato.')}
      <h3>Practica con la aspirina</h3>
      ${mol('aspirina', 'La aspirina tiene un ácido carboxílico y un éster unidos a un anillo de benceno.')}
      <p>De solo verla puedes predecir dos cosas ciertas: es <b>ácida</b> (irrita el estómago) y su éster <b>se rompe con la humedad</b>. Por eso un frasco viejo de aspirina huele a vinagre: se está liberando ácido acético.</p>`,
      ['El grupo funcional decide cómo reacciona la molécula.', '–COOH es ácido y –NH₂ es básico.', 'Los ésteres se rompen con facilidad; las amidas aguantan.'],
      ['Una molécula tiene un grupo –COOH. ¿Qué esperas de ella?', ['Que sea ácida', 'Que sea básica', 'Que no se disuelva nunca', 'Que sea un metal'], 'El grupo carboxilo suelta un H⁺ en agua, y eso es ser ácido.']),
    L('ca-fuerzas', 2, 'Forma y atracciones: cómo encajan dos moléculas', 'Una molécula reconoce a otra por su forma y por dónde tiene cargas, como una llave que además tuviera imanes.',
      `<p>Casi todo en bioquímica depende de que dos moléculas se reconozcan. Lo logran sumando muchas atracciones débiles:</p>
      ${table(['Atracción', 'Entre quiénes', 'Fuerza aproximada (kJ/mol)'], [['Iónica en proteína', 'Cargas opuestas', '10–40'], ['Puente de hidrógeno', 'H con O o N', '10–30'], ['Van der Waals', 'Cualquier par de átomos muy cercanos', '1–5'], ['Efecto hidrofóbico', 'Partes grasas que huyen del agua', 'Varía con el tamaño'], ['Covalente (comparación)', 'Átomos que comparten electrones', '200–450']])}
      <h3>La regla de Lipinski</h3>
      <p>En 1997 Christopher Lipinski notó que los medicamentos que se toman por la boca suelen cumplir cuatro límites. Si una molécula rompe dos o más, es probable que se absorba mal:</p>
      ${ul(['Masa de 500 g/mol o menos.', '5 o menos donadores de puente de hidrógeno (OH y NH).', '10 o menos aceptores (O y N).', 'logP de 5 o menos.'])}
      <p>El <b>logP</b> mide si prefiere la grasa o el agua: 0 es indiferente, 3 prefiere la grasa mil veces más que el agua, y valores negativos prefieren el agua.</p>
      ${box('info', 'Es una guía, no una ley', '<p>Muchos antibióticos y los medicamentos hechos de proteínas, como la insulina, no la cumplen. Por eso la insulina se inyecta.</p>')}`,
      ['El reconocimiento suma muchas atracciones débiles.', 'logP: qué tanto prefiere la grasa sobre el agua.', 'La regla de Lipinski orienta sobre qué se absorbe por la boca.'],
      ['Una molécula tiene logP = 3. ¿Qué significa?', ['Prefiere la grasa unas 1 000 veces más que el agua', 'Es tres veces más pesada que el agua', 'Tiene pH 3', 'Prefiere el agua 1 000 veces más'], 'Es un logaritmo: 10³ = 1 000 a favor de la fase grasa.']),
    L('ca-quiral', 2, 'Moléculas de espejo: la quiralidad', 'Tus manos son iguales, pero un guante izquierdo no le queda a la derecha. A muchas moléculas les pasa lo mismo, y eso puede cambiar por completo su efecto.',
      `<p>Cuando un carbono tiene <b>cuatro cosas distintas</b> pegadas, hay dos formas de acomodarlas: una es la imagen de espejo de la otra. No se pueden encimar, igual que tus manos. Son <b>enantiómeros</b>.</p>
      ${mol(['lalanina', 'dalanina'], 'L-alanina y D-alanina. En plano se ven casi iguales; ábrelas en 3D y gíralas para notar la diferencia.')}
      <p>La vida eligió un lado: tus proteínas usan aminoácidos <b>L</b> y tu ADN usa azúcares <b>D</b>. Por eso tus enzimas y receptores también distinguen izquierda de derecha.</p>
      <h3>Consecuencias reales</h3>
      ${cards([['Olor', 'El limoneno huele a naranja en una forma y más a trementina en la otra.'], ['Ibuprofeno', 'La forma S quita el dolor. Se vende la mezcla porque el cuerpo convierte buena parte de la R en S.'], ['Salbutamol', 'La forma R es la que abre los bronquios.'], ['Talidomida', 'Se le atribuye el daño a una de sus formas, pero dentro del cuerpo una se convierte en la otra: separarlas no habría evitado la tragedia.']])}
      ${box('noticia', 'Nobel de Química 2026', `<p>El premio fue para <b>Henri Kagan</b> y <b>Kenso Soai</b> por descubrir efectos no lineales y autocatálisis en la síntesis asimétrica. En palabras simples: cómo una pequeña ventaja de una mano sobre la otra puede amplificarse hasta obtener casi una sola. Sirve para fabricar medicamentos más puros y da pistas de por qué la vida eligió un lado.</p>`)}`,
      ['Quiral: no se puede encimar con su imagen de espejo.', 'Aminoácidos L y azúcares D en los seres vivos.', 'Una forma puede curar y la otra no hacer nada o dañar.'],
      ['¿Cuándo es quiral un carbono?', ['Cuando tiene cuatro grupos distintos', 'Cuando tiene un doble enlace', 'Cuando está en un anillo', 'Cuando tiene carga'], 'Con cuatro grupos diferentes hay dos acomodos que son imagen de espejo.']),
  ]);
})();
