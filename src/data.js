// Contenido de la Novena Navideña Colanta 2023, digitalizado y organizado
// según el orden tradicional de la Novena de Aguinaldos.
// Se corrigieron errores menores de digitación del folleto ("hecho nombre" →
// "hecho hombre", "suplicándolos" → "suplicándoos", "inconcientes" →
// "inconscientes", "de José" → "de Jesé" en el gozo 3.º) y se actualizó la
// ortografía y puntuación para facilitar la lectura en voz alta.

export const SOURCE = {
  label: 'Novena Navideña Colanta 2023',
  url: 'https://colanta.com/wp-content/uploads/Novena-naviden%CC%83a-colanta-2023-1.pdf',
};

export const PRAYERS = {
  senal: {
    id: 'senal',
    title: 'Señal de la cruz',
    text: 'Por la señal de la santa cruz, de nuestros enemigos líbranos, Señor, Dios nuestro. En el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén.',
  },
  gloria: {
    id: 'gloria',
    title: 'Gloria al Padre',
    text: 'Gloria al Padre, y al Hijo, y al Espíritu Santo. Como era en el principio, ahora y siempre, por los siglos de los siglos. Amén.',
  },
  padreNuestro: {
    id: 'padreNuestro',
    title: 'Padre Nuestro',
    text: 'Padre nuestro, que estás en el cielo, santificado sea tu Nombre; venga a nosotros tu Reino; hágase tu voluntad en la tierra como en el cielo. Danos hoy nuestro pan de cada día; perdona nuestras ofensas, como también nosotros perdonamos a los que nos ofenden; no nos dejes caer en la tentación, y líbranos del mal. Amén.',
  },
  aveMaria: {
    id: 'aveMaria',
    title: 'Ave María',
    text: 'Dios te salve, María, llena eres de gracia; el Señor es contigo. Bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús. Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén.',
  },
  diaria: {
    id: 'diaria',
    title: 'Oración para todos los días',
    paragraphs: [
      'Benignísimo Dios de infinita caridad, que tanto amasteis a los hombres, que les disteis en vuestro Hijo la mejor prenda de vuestro amor, para que, hecho hombre en las entrañas de una Virgen, naciese en un pesebre para nuestra salud y remedio; yo, en nombre de todos los mortales, os doy infinitas gracias por tan soberano beneficio.',
      'En retorno de él, os ofrezco la pobreza, humildad y demás virtudes de vuestro Hijo humanado, suplicándoos, por sus divinos méritos, por las incomodidades con que nació y por las tiernas lágrimas que derramó en el pesebre, que dispongáis nuestros corazones con humildad profunda, con amor encendido, con total desprecio de todo lo terreno, para que Jesús recién nacido tenga en ellos su cuna y more eternamente. Amén.',
    ],
  },
  virgen: {
    id: 'virgen',
    title: 'Oración a la Santísima Virgen María',
    text: 'Soberana María, que por vuestras grandes virtudes y especialmente por vuestra humildad, merecisteis que todo un Dios os escogiese por madre suya; os suplico que vos misma preparéis y dispongáis mi alma y la de todos los que en este tiempo hiciesen esta novena, para el nacimiento espiritual de vuestro adorado Hijo. ¡Oh dulcísima Madre! Comunicadme algo del profundo recogimiento y divina ternura con que le aguardasteis Vos, para que nos hagáis menos indignos de verle, amarle y adorarle por toda la eternidad. Amén.',
  },
  jose: {
    id: 'jose',
    title: 'Oración a San José',
    text: '¡Oh Santísimo José, esposo de María y padre adoptivo de Jesús! Infinitas gracias doy a Dios porque os escogió para tan altos ministerios y os adornó con todos los dones proporcionados a tan excelente grandeza. Os ruego, por el amor que tuvisteis al Divino Niño, me abraséis en fervorosos deseos de verle y recibirle sacramentalmente, mientras en su divina esencia le veo y le gozo en el cielo. Amén.',
  },
  nino: {
    id: 'nino',
    title: 'Oración al Niño Jesús',
    text: 'Acordaos, ¡oh dulcísimo Niño Jesús!, que dijisteis a la venerable Margarita del Santísimo Sacramento, y en persona suya a todos vuestros devotos, estas palabras tan consoladoras para nuestra pobre humanidad agobiada y doliente: «Todo lo que quieras pedir, pídelo por los méritos de mi infancia y nada te será negado». Llenos de confianza en Vos, oh Jesús, que sois la misma verdad, venimos a exponeros toda nuestra miseria. Ayudadnos a llevar una vida santa, para conseguir una eternidad bienaventurada. Concedednos por los méritos de vuestra encarnación y de vuestra infancia, la gracia de la cual necesitamos tanto. Nos entregamos a Vos, ¡oh Niño omnipotente!, seguros de que no quedará frustrada nuestra esperanza y de que, en virtud de vuestra divina promesa, acogeréis y despacharéis favorablemente nuestra súplica. Amén.',
  },
  contricion: {
    id: 'contricion',
    title: 'Acto de contrición',
    text: 'Señor mío Jesucristo, Dios y hombre verdadero, Creador, Padre y Redentor mío: por ser Vos quien sois, bondad infinita, y porque os amo sobre todas las cosas, me pesa de todo corazón haberos ofendido; me pesa también porque podéis castigarme con las penas del infierno. Ayudado de vuestra divina gracia, propongo firmemente nunca más pecar, confesarme y cumplir la penitencia que me fuere impuesta. Amén.',
  },
};

// Los ocho momentos que verá la persona en la guía.
// El orden sigue la tradición: diaria → consideración → Virgen → José →
// gozos → Niño Jesús, y se cierra cantando villancicos.
export const STEPS = [
  {
    id: 'cruz',
    title: 'La señal de la cruz',
    kind: 'Para abrir',
    hint: 'Persígnate y ponte en presencia de Dios.',
  },
  {
    id: 'diaria',
    title: 'Oración para todos los días',
    kind: 'Siempre',
    hint: 'La misma cada noche, seguida de tres Glorias.',
  },
  {
    id: 'consideracion',
    title: 'Consideración del día',
    kind: 'Cambia cada noche',
    hint: 'La lectura propia de la fecha que elijas.',
  },
  {
    id: 'virgen',
    title: 'Oración a la Santísima Virgen María',
    kind: 'Siempre',
    hint: 'Con tres Avemarías, como indica esta edición.',
  },
  {
    id: 'jose',
    title: 'Oración a San José',
    kind: 'Siempre',
    hint: 'Con un Padre Nuestro, un Ave María y un Gloria.',
  },
  {
    id: 'gozos',
    title: 'Gozos al Niño Jesús',
    kind: 'Se canta',
    hint: 'Doce estrofas y un mismo coro: «Ven, no tardes tanto».',
  },
  {
    id: 'nino',
    title: 'Oración al Niño Jesús',
    kind: 'Siempre',
    hint: 'El «Acordaos», para confiarle tus peticiones.',
  },
  {
    id: 'villancicos',
    title: 'Canta un villancico',
    kind: 'Para cerrar',
    hint: 'La noche termina como empezó la fiesta: cantando.',
  },
];

export const STEPS_BY_ID = Object.fromEntries(STEPS.map((step, index) => [step.id, { ...step, index }]));

export const ORDER = [
  {
    step: 'cruz',
    title: 'Señal de la cruz',
    text: 'Empieza con la señal de la cruz y, si lo deseas, con un acto de contrición.',
    badge: 'Para abrir',
  },
  {
    step: 'diaria',
    title: 'Oración para todos los días',
    text: 'La misma cada noche. Al terminar se reza tres veces el Gloria al Padre.',
    badge: 'Siempre',
  },
  {
    step: 'consideracion',
    title: 'Consideración del día',
    text: 'La lectura que corresponde a la fecha. Es lo único que cambia de una noche a otra.',
    badge: 'Cambia cada día',
    highlight: true,
  },
  {
    step: 'virgen',
    title: 'Oración a la Santísima Virgen María',
    text: 'Se reza seguida de tres Avemarías, según la edición Colanta 2023.',
    badge: 'Siempre',
  },
  {
    step: 'jose',
    title: 'Oración a San José',
    text: 'Se reza un Padre Nuestro, un Ave María y un Gloria al Padre.',
    badge: 'Siempre',
  },
  {
    step: 'gozos',
    title: 'Gozos al Niño Jesús',
    text: 'Uno lee la estrofa y todos responden el coro. Son doce estrofas.',
    badge: 'Se canta',
  },
  {
    step: 'nino',
    title: 'Oración al Niño Jesús',
    text: 'El «Acordaos»: el momento para presentar las peticiones de cada uno.',
    badge: 'Siempre',
  },
  {
    step: 'villancicos',
    title: 'Villancicos y cierre',
    text: 'Se canta en familia y se comparte la mesa. La novena se vuelve fiesta.',
    badge: 'Para cerrar',
  },
];

export const DAYS = [
  {
    day: 1,
    date: '16 dic',
    longDate: '16 de diciembre',
    title: 'El Verbo junto al Padre',
    paragraphs: [
      'En el principio de los tiempos el Verbo reposaba en el seno de su Padre, en lo más alto de los cielos; allí era la causa, a la par que el modelo de toda la creación.',
      'En esas profundidades de una incalculable eternidad permanecía el Niño de Belén. Allí es donde debemos buscar sus principios que jamás han comenzado; de allí debemos datar la genealogía del Eterno, que no tiene antepasados, y contemplar la vida de complacencia infinita que allí llevaba.',
      'La vida del Verbo Eterno en el seno de su Padre era una vida maravillosa y, sin embargo, misterio sublime, busca otra morada: una mansión creada. No era porque en su mansión eterna faltase algo a su infinita felicidad, sino porque su misericordia infinita anhelaba la redención y la salvación del género humano, que sin él no podría verificarse.',
      'El pecado de Adán había ofendido a un Dios y esa ofensa infinita no podría ser condonada sino por los méritos del mismo Dios. La raza de Adán había desobedecido y merecido un castigo eterno; era, pues, necesario para salvarla y satisfacer su culpa, que Dios, sin dejar el cielo, tomase la forma del hombre sobre la tierra y con la obediencia a los designios de su Padre, expiase aquella desobediencia, ingratitud y rebeldía.',
      'Era necesario en las miras de su amor, que tomase la forma, las debilidades e ignorancia inconscientes de la infancia, para expiar las debilidades e ignorancia sistemáticas del hombre; que creciese para darle crecimiento espiritual; que sufriese, para enseñarle a morir a sus pasiones y a su orgullo y, por eso, el Verbo Eterno, ardiendo en deseos de salvar al hombre, resolvió hacerse hombre también y así redimir al culpable.',
    ],
  },
  {
    day: 2,
    date: '17 dic',
    longDate: '17 de diciembre',
    title: 'El sí de María',
    paragraphs: [
      'El Verbo Eterno se halla a punto de tomar su naturaleza creada en la santa casa de Nazaret, en donde moraban María y José. Cuando la sombra del secreto divino vino a deslizarse sobre ella, María estaba sola y engolfada en la oración. Pasaba las silenciosas horas de la noche en la unión más estrecha con Dios y, mientras oraba, el Verbo tomó posesión de su morada creada. Sin embargo, no llegó inopinadamente; antes de presentarse, envió un mensajero, el Arcángel San Gabriel, para pedir a María, de parte de Dios, su consentimiento para la encarnación. El Creador no quiso efectuar este gran misterio sin la aquiescencia de su criatura.',
      'Aquel momento fue muy solemne: era potestativo en María el rehusar; con qué adorables delicias, con qué inefable complacencia aguardaría la Santísima Trinidad a que María abriese los labios y pronunciase el fiat, que debió de ser suave melodía para sus oídos, y con el cual se conformaba su profunda humildad a la omnipotente voluntad divina. La Virgen inmaculada ha dado su asentimiento. El Arcángel ha desaparecido. Dios se ha revestido de una naturaleza creada; la voluntad eterna está cumplida y la creación completa.',
      'En las regiones del mundo angélico estallaba un júbilo inmenso, pero la Virgen María ni lo oía, ni hubiera prestado atención a él. Tenía inclinada la cabeza y su alma estaba sumida en un silencio que se asemejaba al de Dios. El Verbo se había hecho carne y, aunque todavía invisible para el mundo, habitaba ya entre los hombres a quienes su inmenso amor había venido a rescatar.',
      'No era ya solo el Verbo Eterno: era el Niño Jesús, revestido de la apariencia humana y justificando ya el elogio que de él han hecho todas las generaciones al llamarle «el más hermoso de los hijos de los hombres».',
    ],
  },
  {
    day: 3,
    date: '18 dic',
    longDate: '18 de diciembre',
    title: 'El Niño en el seno de María',
    paragraphs: [
      'Así había comenzado su vida encarnada el Niño Jesús. Consideremos el alma gloriosa y el santo cuerpo que había tomado, adorándolos profundamente.',
      'Admirando, en primer lugar, el alma de ese divino Niño, consideremos en ella la plenitud de su gracia santificadora, la de su ciencia beatífica, por la cual, desde el primer momento de su vida, vio la divina Esencia más claramente que todos los ángeles y leyó lo pasado y lo porvenir con todos sus arcanos conocimientos. No supo nunca, por adquisición voluntaria, nada que no supiese por infusión desde el primer momento de su ser; pero él adoptó todas las enfermedades de nuestra naturaleza a que dignamente podía someterse, aun cuando no fuesen necesarias para la grande obra que debía cumplir.',
      'Pidámosle que sus divinas facultades suplan la debilidad de las nuestras y les dé nueva energía; que su memoria nos enseñe a recordar sus beneficios; su entendimiento, a pensar en él, a no hacer sino su voluntad, lo que él quiere y en servicio suyo.',
    ],
  },
  {
    day: 4,
    date: '19 dic',
    longDate: '19 de diciembre',
    title: 'La humildad del Niño',
    paragraphs: [
      'Desde el seno de su Madre comenzó el Niño Jesús a poner en práctica su eterna sumisión a Dios, que continuó sin la menor interrupción durante toda su vida. Adoraba a su Eterno Padre, le amaba, se sometía a su voluntad; aceptaba con resignación el estado en que se hallaba, conociendo toda su debilidad, toda su humillación, todas sus incomodidades.',
      '¿Quién de nosotros quisiera retroceder a un estado semejante con el pleno goce de la razón y de la reflexión? ¿Quién pudiera sostener a sabiendas un martirio tan prolongado, tan penoso de todas maneras? Por ahí entró el Divino Niño en su dolorosa y humillante carrera; así empezó a anonadarse delante de su Padre; a enseñarnos lo que Dios merece por parte de su criatura; a expiar nuestro orgullo, origen de todos nuestros pecados, y a hacernos sentir toda la criminalidad y el desorden de este orgullo.',
    ],
  },
  {
    day: 5,
    date: '20 dic',
    longDate: '20 de diciembre',
    title: 'La espera de María',
    paragraphs: [
      'Ya hemos visto la vida que llevaba el Niño Jesús en el seno de su purísima Madre; veamos hoy también la vida que llevaba María durante el mismo espacio de tiempo.',
      'Necesidad hay de que nos detengamos en ella si queremos comprender, en cuanto es posible a nuestra limitada capacidad, los sublimes misterios de la Encarnación y el modo como hemos de corresponder a ellos.',
      'María no cesaba de suspirar por el momento en que gozaría de esa visión beatífica terrestre: la faz de Dios encarnado. Estaba a punto de ver aquella faz humana que debía iluminar el cielo durante toda la eternidad. Iba a leer el amor filial en aquellos mismos ojos cuyos rayos debían esparcir para siempre la felicidad en millones de elegidos. Iba a ver aquel rostro todos los días, a todas horas, cada instante durante muchos años. Iba a verle en la ignorancia aparente de la infancia, en los encantos particulares de la juventud y en la serenidad reflexiva de la edad madura.',
    ],
  },
  {
    day: 6,
    date: '21 dic',
    longDate: '21 de diciembre',
    title: 'El viaje a Belén',
    paragraphs: [
      'Jesús había sido concebido en Nazaret, domicilio de José y María, y allí era de creerse que había de nacer, según todas las probabilidades. Mas Dios lo tenía dispuesto de otra manera y los profetas habían anunciado que el Mesías nacería en Belén de Judá, ciudad de David.',
      'Para que se cumpliera esta predicción, Dios se sirvió de un medio que no parecía tener ninguna relación con este objeto, a saber: la orden dada por el emperador Augusto de que todos los súbditos del imperio romano se empadronasen en el lugar de donde eran originarios. María y José, como descendientes que eran de David, no estaban dispensados de ir a Belén; y ni la situación de la Virgen Santísima, ni la necesidad en que estaba José del trabajo diario que le aseguraba la subsistencia, pudo eximirles de este largo y penoso viaje, en la estación más rigurosa e incómoda del año.',
    ],
  },
  {
    day: 7,
    date: '22 dic',
    longDate: '22 de diciembre',
    title: 'La humildad y la obediencia',
    paragraphs: [
      'Representémonos el viaje de María y José hacia Belén, llevando consigo, aún no nacido, al Creador del Universo, hecho hombre. Contemplemos la humildad y la obediencia de ese Divino Niño que, aunque de raza judía y habiendo amado durante siglos a su pueblo con una predilección inexplicable, obedece así a un príncipe extranjero que forma el censo de población de su provincia, como si hubiese para él en esa circunstancia algo que le halagase, y quisiese apresurarse a aprovechar la ocasión de hacerse empadronar oficial y auténticamente como súbdito en el momento en que venía al mundo.',
      '¿No es extraño que la humillación, que causa tan invencible repugnancia a la criatura, parezca ser la única cosa creada que tenga atractivos para el Creador? ¿No nos enseñará la humildad de Jesús a amar esa hermosa virtud?',
    ],
  },
  {
    day: 8,
    date: '23 dic',
    longDate: '23 de diciembre',
    title: 'Sin lugar en Belén',
    paragraphs: [
      'Llegan a Belén José y María buscando hospedaje en los mesones; pero no lo encuentran, ya por hallarse todos ocupados, ya porque se les desechase a causa de su pobreza. Empero, nada puede turbar la paz interior de los que están fijos en Dios. Si José experimentaba tristeza cuando era rechazado de casa en casa, porque pensaba en María y en el Niño, sonreíase también con santa tranquilidad cuando fijaba la mirada en su casta esposa. El Niño, aún no nacido, regocijábase de aquellas negativas, que eran el preludio de sus humillaciones venideras. Cada voz áspera, el ruido de cada puerta que se cerraba ante ellos era una dulce melodía para sus oídos. Eso era lo que había venido a buscar. El deseo de esas humillaciones era lo que había contribuido a hacerle tomar la forma humana.',
      '¡Oh Divino Niño de Belén! Esos días que tantos han pasado en fiestas y diversiones o descansando muellemente en cómodas y ricas mansiones han sido para vuestros padres un día de fatiga y vejaciones de toda clase. ¡Ay! El espíritu de Belén es el de un mundo que ha olvidado a Dios.',
    ],
  },
  {
    day: 9,
    date: '24 dic',
    longDate: '24 de diciembre',
    title: 'La noche del pesebre',
    paragraphs: [
      'La noche ha cerrado del todo en las campiñas de Belén. Desechados por los hombres y viéndose sin abrigo, María y José han salido de la inhospitalaria población y se han refugiado en una gruta que se encontraba al pie de la colina. Seguía a la Reina de los ángeles el jumento que les había servido de humilde cabalgadura durante el viaje y, en aquella cueva, hallaron un manso buey, dejado allí probablemente por alguno de los caminantes que habían ido a buscar hospedaje en la ciudad.',
      'El Divino Niño, desconocido por sus criaturas racionales, va a tener que acudir a las irracionales para que calienten con su tibio aliento la atmósfera helada de esa noche de invierno y le manifiesten con esto su humilde actitud, el respeto y la adoración que le había negado Belén. La rojiza linterna que José tenía en la mano iluminaba tenuemente ese pobrísimo recinto, ese pesebre lleno de paja, que es figura profética de las maravillas del altar y de la íntima y prodigiosa unión eucarística que Jesús ha de contraer con los hombres. María está en adoración en medio de la gruta y así van pasando silenciosamente las horas de esa noche llena de misterio.',
    ],
  },
];

export const GOZOS = {
  aspiration: [
    'Dulce Jesús mío,',
    'mi Niño adorado,',
    '¡Ven a nuestras almas!',
    '¡Ven, no tardes tanto!',
  ],
  chorus: '¡Ven a nuestras almas! ¡Ven, no tardes tanto!',
  stanzas: [
    [
      '¡Oh Sapiencia suma del Dios soberano,',
      'que a infantil alcance te rebajas sacro!',
      '¡Oh Divino Niño, ven para enseñarnos',
      'la prudencia que hace verdaderos sabios!',
    ],
    [
      '¡Oh Adonaí potente que a Moisés hablando,',
      'de Israel al pueblo disteis los mandatos!',
      '¡Ah! Ven prontamente para rescatarnos,',
      'y que un Niño débil muestre fuerte brazo!',
    ],
    [
      '¡Oh raíz sagrada de Jesé, que en lo alto',
      'presentas al orbe tu fragante nardo!',
      '¡Dulcísimo Niño que has sido llamado',
      'lirio de los valles, bella flor del campo!',
    ],
    [
      '¡Llave de David que abre al desterrado',
      'las cerradas puertas de regio palacio!',
      '¡Sácanos, oh Niño, con tu blanca mano,',
      'de la cárcel triste que labró el pecado!',
    ],
    [
      '¡Oh lumbre de Oriente, sol de eternos rayos,',
      'que entre las tinieblas tu esplendor veamos!',
      '¡Niño tan precioso, dicha del cristiano,',
      'luzca la sonrisa de tus dulces labios!',
    ],
    [
      '¡Espejo sin mancha, Santo de los santos,',
      'sin igual imagen del Dios soberano!',
      '¡Borra nuestras culpas, salva al desterrado',
      'y, en forma de Niño, da al mísero amparo!',
    ],
    [
      '¡Rey de las naciones, Emmanuel preclaro,',
      'de Israel anhelo, Pastor del rebaño!',
      '¡Niño que apacientas con suave cayado',
      'ya la oveja arisca, ya el cordero manso!',
    ],
    [
      '¡Ábranse los cielos y llueva de lo alto',
      'bienhechor rocío, como riego santo!',
      '¡Ven, hermoso Niño, ven Dios humanado!',
      '¡Luce hermosa estrella, brota, flor del campo!',
    ],
    [
      '¡Ven, que ya María previene sus brazos,',
      'de su Niño vean en tiempo cercano!',
      '¡Ven, que ya José, con anhelo sacro,',
      'se dispone a hacerse de tu amor sagrario!',
    ],
    [
      '¡Del débil auxilio, del doliente amparo,',
      'consuelo del triste, luz del desterrado!',
      '¡Vida de mi vida, mi dueño adorado,',
      'mi constante amigo, mi divino hermano!',
    ],
    [
      '¡Vé ante mis ojos de ti enamorados!',
      '¡Bese ya tus plantas! ¡Bese ya tus manos!',
      '¡Prosternado en tierra, te tiendo los brazos,',
      'y aún más que mis frases te dice mi llanto!',
    ],
    [
      '¡Ven, Salvador nuestro, por quien suspiramos!',
      '¡Ven a nuestras almas, ven no tardes tanto!',
    ],
  ],
};

// Villancicos: los cuatro que trae el folleto Colanta 2023 (Antón, A la Nanita
// Nana, Tutaina y Vamos pastores, vamos) más dos clásicos tradicionales que
// se cantan en las novenas colombianas.
export const SONGS = [
  {
    id: 'tutaina',
    number: '01',
    title: 'Tutaina',
    meta: 'Villancico tradicional',
    origin: 'De la novena Colanta',
    cover: 'emerald',
    icon: 'star',
    excerpt: 'Los pastores de Belén vienen a adorar al Niño…',
    blocks: [
      {
        label: 'Estribillo',
        chorus: true,
        lines: [
          'Tutaina tuturumá,',
          'tutaina tuturumaina,',
          'tutaina tuturumá, turumá,',
          'tutaina tuturumaina.',
        ],
      },
      {
        label: 'Estrofa 1',
        lines: [
          'Los pastores de Belén',
          'vienen a adorar al Niño;',
          'la Virgen y San José',
          'los reciben con cariño.',
        ],
      },
      {
        label: 'Estribillo',
        chorus: true,
        lines: [
          'Tutaina tuturumá,',
          'tutaina tuturumaina,',
          'tutaina tuturumá, turumá,',
          'tutaina tuturumaina.',
        ],
      },
      {
        label: 'Estrofa 2',
        lines: [
          'Tres reyes vienen también',
          'con incienso, mirra y oro',
          'a ofrendar a Dios su bien',
          'como el más grande tesoro.',
        ],
      },
      {
        label: 'Estribillo',
        chorus: true,
        lines: [
          'Tutaina tuturumá,',
          'tutaina tuturumaina,',
          'tutaina tuturumá, turumá,',
          'tutaina tuturumaina.',
        ],
      },
      {
        label: 'Estrofa 3',
        lines: [
          'Vamos todos a cantar',
          'con amor y alegría,',
          'porque acaba de llegar',
          'de los cielos el Mesías.',
        ],
      },
      {
        label: 'Estribillo',
        chorus: true,
        lines: [
          'Tutaina tuturumá,',
          'tutaina tuturumaina,',
          'tutaina tuturumá, turumá,',
          'tutaina tuturumaina.',
        ],
      },
    ],
  },
  {
    id: 'anton',
    number: '02',
    title: 'Antón',
    meta: 'Villancico tradicional',
    origin: 'De la novena Colanta',
    cover: 'terracotta',
    icon: 'drum',
    excerpt: 'Antón tiruriruriru, Antón tirulirurá…',
    blocks: [
      {
        label: 'Estribillo',
        chorus: true,
        lines: [
          'Antón tiruriruriru,',
          'Antón tirulirurá,',
          'Antón tiruriruriru,',
          'Antón tirulirurá.',
          'Jesús al pesebre vamos a adorar. (bis)',
        ],
      },
      {
        label: 'Estrofa 1',
        lines: [
          'Duérmete, niño chiquito,',
          'que la noche viene ya;',
          'cierra pronto tus ojitos,',
          'que el viento te arrullará.',
        ],
      },
      {
        label: 'Estribillo',
        chorus: true,
        lines: [
          'Antón tiruriruriru,',
          'Antón tirulirurá,',
          'Antón tiruriruriru,',
          'Antón tirulirurá.',
          'Jesús al pesebre vamos a adorar. (bis)',
        ],
      },
      {
        label: 'Estrofa 2',
        lines: [
          'Duérmete, niño chiquito,',
          'que tu madre velará;',
          'cierra pronto tus ojitos,',
          'porque la entristecerás.',
        ],
      },
      {
        label: 'Estribillo',
        chorus: true,
        lines: [
          'Antón tiruriruriru,',
          'Antón tirulirurá,',
          'Antón tiruriruriru,',
          'Antón tirulirurá.',
          'Jesús al pesebre vamos a adorar. (bis)',
        ],
      },
    ],
  },
  {
    id: 'nanita',
    number: '03',
    title: 'A la Nanita Nana',
    meta: 'Villancico tradicional',
    origin: 'De la novena Colanta',
    cover: 'midnight',
    icon: 'moon',
    excerpt: 'A la nanita nana, nanita nana, nanita ea…',
    blocks: [
      {
        label: 'Estribillo',
        chorus: true,
        lines: [
          'A la nanita nana, nanita nana,',
          'nanita ea, mi Jesús tiene sueño,',
          'bendito sea, bendito sea.',
        ],
      },
      {
        label: 'Estrofa 1',
        lines: [
          'Fuentecilla que corres clara y sonora,',
          'ruiseñor que en la selva cantando lloras,',
          'calla mientras la cuna se balancea:',
          'a la nanita nana, nanita ea.',
        ],
      },
      {
        label: 'Estribillo',
        chorus: true,
        lines: [
          'A la nanita nana, nanita nana,',
          'nanita ea, mi Jesús tiene sueño,',
          'bendito sea, bendito sea.',
        ],
      },
      {
        label: 'Estrofa 2',
        lines: [
          'Manojito de rosas y de alelíes,',
          '¿qué es lo que estás soñando que te sonríes?',
          '¿Cuáles son tus sueños? Dilo, alma mía;',
          'más, ¿qué es lo que murmuras? Eucaristía.',
        ],
      },
      {
        label: 'Estribillo',
        chorus: true,
        lines: [
          'A la nanita nana, nanita nana,',
          'nanita ea, mi Jesús tiene sueño,',
          'bendito sea, bendito sea.',
        ],
      },
      {
        label: 'Estrofa 3',
        lines: [
          'Pajaritos y fuentes, auras y brisas,',
          'respetad ese sueño y esas sonrisas,',
          'callad mientras la cuna se balancea,',
          'que el Niño está soñando. ¡Bendito sea!',
        ],
      },
    ],
  },
  {
    id: 'pastores',
    number: '04',
    title: 'Vamos pastores, vamos',
    meta: 'Villancico tradicional',
    origin: 'De la novena Colanta',
    cover: 'gold',
    icon: 'palm',
    excerpt: 'Vamos, pastores, vamos, vamos a Belén…',
    blocks: [
      {
        label: 'Estribillo',
        chorus: true,
        lines: [
          'Vamos, pastores, vamos,',
          'vamos a Belén,',
          'a ver en aquel Niño',
          'la gloria del Edén.',
        ],
      },
      {
        label: 'Estrofa 1',
        lines: [
          'Ese precioso Niño',
          'yo me muero por él;',
          'sus ojitos me encantan,',
          'su boquita también.',
        ],
      },
      {
        label: 'Estrofa 2',
        repeat: true,
        lines: [
          'El padre lo acaricia,',
          'la madre mira en él,',
          'y los dos, extasiados,',
          'contemplan a aquel ser.',
        ],
      },
      {
        label: 'Estribillo',
        chorus: true,
        lines: [
          'Vamos, pastores, vamos,',
          'vamos a Belén,',
          'a ver en aquel Niño',
          'la gloria del Edén.',
        ],
      },
      {
        label: 'Estrofa 3',
        lines: [
          'Yo, pobre pastorcillo,',
          'al Niño le diré,',
          'no la buenaventura:',
          'eso no puede ser.',
        ],
      },
      {
        label: 'Estrofa 4',
        repeat: true,
        lines: [
          'Le diré que me perdone',
          'lo mucho que pequé,',
          'y en la mansión eterna',
          'un ladito me dé.',
        ],
      },
      {
        label: 'Estribillo',
        chorus: true,
        lines: [
          'Vamos, pastores, vamos,',
          'vamos a Belén,',
          'a ver en aquel Niño',
          'la gloria del Edén.',
        ],
      },
    ],
  },
  {
    id: 'peces',
    number: '05',
    title: 'Los peces en el río',
    meta: 'Villancico tradicional',
    origin: 'Clásico de diciembre',
    cover: 'teal',
    icon: 'wave',
    excerpt: 'Pero mira cómo beben los peces en el río…',
    blocks: [
      {
        label: 'Estribillo',
        chorus: true,
        lines: [
          'Pero mira cómo beben los peces en el río,',
          'pero mira cómo beben por ver al Dios nacido.',
          'Beben y beben y vuelven a beber,',
          'los peces en el río por ver a Dios nacer.',
        ],
      },
      {
        label: 'Estrofa 1',
        lines: [
          'La Virgen se está peinando',
          'entre cortina y cortina;',
          'los cabellos son de oro',
          'y el peine de plata fina.',
        ],
      },
      {
        label: 'Estribillo',
        chorus: true,
        lines: [
          'Pero mira cómo beben los peces en el río,',
          'pero mira cómo beben por ver al Dios nacido.',
          'Beben y beben y vuelven a beber,',
          'los peces en el río por ver a Dios nacer.',
        ],
      },
      {
        label: 'Estrofa 2',
        lines: [
          'La Virgen está lavando',
          'y tendiendo en el romero;',
          'los pajarillos cantando',
          'y el romero floreciendo.',
        ],
      },
      {
        label: 'Estribillo',
        chorus: true,
        lines: [
          'Pero mira cómo beben los peces en el río,',
          'pero mira cómo beben por ver al Dios nacido.',
          'Beben y beben y vuelven a beber,',
          'los peces en el río por ver a Dios nacer.',
        ],
      },
    ],
  },
  {
    id: 'campana',
    number: '06',
    title: 'Campana sobre campana',
    meta: 'Villancico tradicional',
    origin: 'Clásico de diciembre',
    cover: 'rose',
    icon: 'bell',
    excerpt: 'Campana sobre campana, y sobre campana una…',
    blocks: [
      {
        label: 'Estribillo',
        chorus: true,
        lines: [
          'Belén, campanas de Belén,',
          'que los ángeles tocan,',
          '¿qué nuevas me traéis?',
        ],
      },
      {
        label: 'Estrofa 1',
        lines: [
          'Campana sobre campana,',
          'y sobre campana una,',
          'asómate a la ventana,',
          'verás al Niño en la cuna.',
        ],
      },
      {
        label: 'Estribillo',
        chorus: true,
        lines: [
          'Belén, campanas de Belén,',
          'que los ángeles tocan,',
          '¿qué nuevas me traéis?',
        ],
      },
      {
        label: 'Estrofa 2',
        lines: [
          'Recogido tu rebaño,',
          '¿a dónde vas, pastorcito?',
          '—Voy a llevar al portal',
          'requesón, manteca y vino.',
        ],
      },
      {
        label: 'Estribillo',
        chorus: true,
        lines: [
          'Belén, campanas de Belén,',
          'que los ángeles tocan,',
          '¿qué nuevas me traéis?',
        ],
      },
      {
        label: 'Estrofa 3',
        lines: [
          'Campana sobre campana,',
          'y sobre campana tres,',
          'en una cruz a lo lejos',
          'verás al Niño nacer.',
        ],
      },
      {
        label: 'Estribillo',
        chorus: true,
        lines: [
          'Belén, campanas de Belén,',
          'que los ángeles tocan,',
          '¿qué nuevas me traéis?',
        ],
      },
    ],
  },
];

export const MORE_SONGS = [
  'El burrito sabanero',
  'Volvió Juanita',
  'Navidad negra',
  'Niño del alma',
  'Noche de paz',
  'El tamborilero',
];
