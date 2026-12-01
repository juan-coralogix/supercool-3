const c=(prompt,answer,options,why)=>({prompt,answers:Array.isArray(answer)?answer:[answer],options,why});
const t=(prompt,answer,why)=>c(prompt,answer,null,why);
const section=(title,intro,items,extra={})=>({title,intro,items,...extra});
const units=[
{
  number:1,title:'Hello again!',subtitle:'Personas, alimentos y rutinas',
  reminder:'I / you / we / they + verbo · he / she / it + verbo con -s · there is + singular · there are + plural · much + incontable · many + plural contable',
  sections:[
    section('Datos personales','Leé la ficha ficticia de Emma y elegí la respuesta correcta.',[
      c("What's her full name?",'Emma Reed',['Reed','Emma Reed','British'],'Full name es nombre y apellido.'),
      c("What's her address?",'18 Park Road',['18 Park Road','Eleven','British'],'Address significa dirección.'),
      c("What's her mobile phone number?",'07123 456789',['18 Park Road','07123 456789','Eleven'],'Mobile phone number es el número de celular.'),
      c("What's her email address?",'emma@example.com',['British','18 Park Road','emma@example.com'],'Email address es la dirección de correo electrónico.'),
      c("What's her nationality?",'British',['British','Emma','Eleven'],'British es la nacionalidad; Britain es el país.'),
      c('How old is she?','Eleven',['British','Eleven','Eighteen'],'How old pregunta la edad.')
    ],{reading:'Name: Emma Reed\nAge: 11\nCountry: Britain · Nationality: British\nAddress: 18 Park Road\nMobile: 07123 456789\nEmail: emma@example.com'}),
    section('Like, look like o wearing','Mirá qué información da cada respuesta. Elegí cómo completar la pregunta.',[
      c("What's he ______? He is friendly.",'like',['like','look like','wearing'],'What is he like? pregunta por la personalidad.'),
      c('What does she ______? She is tall and has got brown hair.','look like',['wearing','look like','like'],'What does she look like? pregunta por el aspecto físico.'),
      c("What's he ______? A blue T-shirt and jeans.",'wearing',['wearing','like','look like'],'What is he wearing? pregunta por la ropa que lleva puesta.'),
      c('What ______ Mia like? She likes strawberries.','does',['is','does','are'],'What does Mia like? pregunta qué le gusta.'),
      c('______ he like tomatoes? Yes, he does.','Does',['Is','Do','Does'],'Con he usamos Does + verbo en forma base.'),
      c('She ______ like honey.','does not',['do not','does not','is not'],'She + does not + like: el verbo no lleva -s en la negativa.')
    ]),
    section('¿Cómo es?','Elegí el adjetivo que corresponde a la descripción.',[
      c('Es amable y trata bien a los demás.','nice',['nice','short','tall'],'Nice significa amable o agradable.'),
      c('Disfruta conocer gente y estar con otras personas.','sociable',['fit','sociable','short'],'Sociable significa sociable.'),
      c('Se acerca a los demás con simpatía y hace amigos.','friendly',['tall','talkative','friendly'],'Friendly significa amistoso o simpático.'),
      c('Habla mucho.','talkative',['talkative','fit','tall'],'Talkative significa hablador.'),
      c('Es alto; no es bajo.','tall',['short','tall','nice'],'Tall significa alto; short, bajo.'),
      c('Está en buena forma física.','fit',['friendly','short','fit'],'Fit significa en buena forma física.')
    ]),
    section('There is o there are','Completá solo el espacio. (+) afirmativa; (-) negativa. Podés usar contracciones.',[
      t('(+) There ______ some cheese in the fridge.','is','Cheese es incontable: there is.'),
      t('(+) There ______ two eggs on the plate.','are','Two eggs es plural: there are.'),
      t('(-) There ______ any honey in the jar.','is not','Honey es incontable: there is not / there isn\'t.'),
      t('(-) There ______ any tomatoes in the bag.','are not','Tomatoes es plural: there are not / there aren\'t.'),
      t('______ there any oil in the bottle?','Is','Oil es incontable: Is there any oil...?'),
      t('______ there any doughnuts on the table?','Are','Doughnuts es plural: Are there any doughnuts...?')
    ]),
    section('Some o any','Elegí la palabra que falta. Son afirmaciones, negativas o preguntas generales.',[
      c('There are ______ strawberries in the bowl.','some',['some','any'],'En una afirmación usamos some.'),
      c("There isn't ______ bacon in the fridge.",'any',['some','any'],'En una negativa usamos any.'),
      c('Are there ______ eggs in the box?','any',['some','any'],'En una pregunta general usamos any.'),
      c('There is ______ yoghurt in the fridge.','some',['some','any'],'En una afirmación usamos some.'),
      c("There aren't ______ tomatoes on the table.",'any',['some','any'],'En una negativa usamos any.'),
      c('Is there ______ cheese in your sandwich?','any',['some','any'],'En una pregunta general usamos any.')
    ]),
    section('How much o how many','Elegí much o many. Pensá si el alimento se cuenta por unidades en esta oración.',[
      c('How ______ eggs are there?','many',['much','many'],'Eggs se cuenta: one egg, two eggs.'),
      c('How ______ cheese is there?','much',['much','many'],'Cheese, sin hablar de porciones, es incontable.'),
      c('How ______ strawberries are there?','many',['much','many'],'Strawberries es plural contable.'),
      c('How ______ honey is there?','much',['much','many'],'Honey es incontable.'),
      c('How ______ tomatoes are there?','many',['much','many'],'Tomatoes es plural contable.'),
      c('How ______ oil is there?','much',['much','many'],'Oil es incontable.')
    ]),
    section('Rutinas: simple present','Completá con la forma correcta. Escribí solo lo que falta.',[
      t('Emma ______ breakfast at seven every day. (have)','has','Con she, have cambia a has.'),
      t('My dad ______ eggs for breakfast. (eat)','eats','Con he agregamos -s: eats.'),
      t('We ______ lunch at school. (have)','have','Con we usamos la forma base: have.'),
      t('(-) Leo ______ like bacon. (do)','does not','Leo equivale a he: does not / doesn\'t.'),
      t('______ you have dinner at eight? (do)','Do','Con you la pregunta empieza con Do.'),
      t('______ your sister like yoghurt? (do)','Does','Your sister equivale a she: Does + like.')
    ])
  ],
  writing:{title:'Tu personaje inventado',intro:'Inventá un personaje y escribí 4 oraciones en inglés. No hace falta usar datos reales. Después revisalas con un adulto.',starter:'My character is...',checklist:['Su nombre y su nacionalidad.','Cómo es o qué aspecto tiene.','Qué lleva puesto.','Qué come en el desayuno.'],model:'Her name is Lucy. She is British. She is friendly and she is wearing a red T-shirt. She has eggs for breakfast.'}
},
{
  number:2,title:'Leisure activities',subtitle:'Tiempo libre, reglas y preferencias',
  reminder:'Ahora: am / is / are + verbo-ing · Rutina: simple present · must = hay que · mustn’t = no se debe · like + verbo-ing · would like + to + verbo',
  sections:[
    section('Actividades de tiempo libre','Elegí la actividad que corresponde a cada descripción.',[
      c('Comer al aire libre, sentado en el pasto.','having a picnic',['having a picnic','drawing','going sightseeing'],'Having a picnic significa hacer un picnic.'),
      c('Visitar los lugares de interés de una ciudad.','going sightseeing',['having a walk','going sightseeing','skateboarding'],'Going sightseeing significa recorrer lugares de interés.'),
      c('Moverse sobre una tabla con ruedas.','skateboarding',['reading','dancing','skateboarding'],'Skateboarding es andar en skate.'),
      c('Hacer un dibujo con lápices.','drawing',['drawing','listening to music','reading'],'Drawing significa dibujar.'),
      c('Salir a pasear a pie.','having a walk',['going to parties','having a walk','dancing'],'Having a walk significa dar un paseo.'),
      c('Mover el cuerpo al ritmo de la música.','dancing',['reading','going sightseeing','dancing'],'Dancing significa bailar.')
    ]),
    section('La compu y sus accesorios','Elegí la palabra en inglés que corresponde a la descripción.',[
      c('Teclado: lo usás para escribir.','keyboard',['keyboard','printer','screen'],'Keyboard significa teclado.'),
      c('Ratón: lo movés para señalar y hacer clic.','mouse',['webcam','mouse','headphones'],'Mouse significa ratón.'),
      c('Pantalla: muestra imágenes y texto.','screen',['pen drive','printer','screen'],'Screen significa pantalla.'),
      c('Cámara para videollamadas.','webcam',['webcam','keyboard','touchpad'],'Webcam es la cámara para videollamadas.'),
      c('Impresora: pasa documentos al papel.','printer',['headset','printer','mouse'],'Printer significa impresora.'),
      c('Auriculares sin micrófono.','headphones',['keyboard','pen drive','headphones'],'Headphones son auriculares; un headset incluye micrófono.')
    ]),
    section('¿Qué están haciendo ahora?','Completá con am, is o are y el verbo con -ing. En la negativa, agregá not.',[
      t('I ______ a book now. (read)','am reading','I + am + reading.'),
      t('Mia ______ at the party now. (dance)','is dancing','She + is; dance pierde la e: dancing.'),
      t('We ______ a picnic at the moment. (have)','are having','We + are; have pierde la e: having.'),
      t('(-) Tom ______ to music now. (listen)','is not listening','He + is not + listening. También: isn\'t listening.'),
      t('The children ______ in the park now. (play)','are playing','The children equivale a they: are playing.'),
      t('My sister ______ a picture at the moment. (draw)','is drawing','My sister equivale a she: is drawing.')
    ]),
    section('¿Rutina o ahora?','Buscá pistas como every day, usually, now o at the moment.',[
      c('I ______ to music every day.','listen',['listen','am listening'],'Every day indica una rutina: simple present.'),
      c('Look! She ______ on her skateboard.','is riding',['rides','is riding'],'Look! indica lo que está pasando ahora.'),
      c('He usually ______ books after school.','reads',['is reading','reads'],'Usually indica un hábito. He + reads.'),
      c('We ______ a picnic at the moment.','are having',['have','are having'],'At the moment indica presente continuo.'),
      c('My friends ______ to parties on Saturdays.','go',['are going','go'],'On Saturdays expresa una rutina.'),
      c('Be quiet! Dad ______ now.','is reading',['reads','is reading'],'Now indica presente continuo: is reading.')
    ]),
    section('Must o mustn’t','Leé la regla y completá: obligación o prohibición.',[
      c('Regla: usar casco. You ______ wear a helmet when skateboarding.','must',['must','mustn\'t'],'Must expresa obligación.'),
      c('Regla: no correr adentro. You ______ run inside the museum.','mustn\'t',['must','mustn\'t'],'Mustn\'t expresa prohibición.'),
      c('Regla: cruzar con un adulto. You ______ cross the road with an adult.','must',['must','mustn\'t'],'Es obligatorio: must.'),
      c('Regla: no tirar basura. You ______ leave rubbish in the park.','mustn\'t',['must','mustn\'t'],'Está prohibido: mustn\'t.'),
      c('Regla: escuchar las instrucciones. You ______ listen to the teacher.','must',['must','mustn\'t'],'Es obligatorio: must.'),
      c('Regla: no usar el skate en la calle. You ______ skateboard on the road.','mustn\'t',['must','mustn\'t'],'Está prohibido: mustn\'t.')
    ]),
    section('Lo que te gusta y lo que te gustaría','Para este ejercicio, usá like + -ing y would like + to + verbo.',[
      c('I like ______ in my free time.','reading',['read','reading','to reading'],'Practicamos like + reading.'),
      c('I would like ______ a picnic today.','to have',['having','have','to have'],'Would like + to have.'),
      c('She likes ______ to music.','listening',['listening','listen','to listening'],'Practicamos likes + listening.'),
      c('We would like ______ sightseeing.','to go',['going','to go','go'],'Would like + to go.'),
      c("I wouldn't like ______ indoors all day.",'to stay',['staying','stay','to stay'],'Wouldn\'t like + to stay.'),
      c('They like ______ pictures.','drawing',['draw','drawing','to drawing'],'Practicamos like + drawing.')
    ]),
    section('Leé y completá','Leé el texto original y respondé con una sola palabra en inglés.',[
      t('What is Ben reading? A ______.','book','El texto dice: Ben is reading a book.'),
      t('What is Mia doing? ______.','Drawing','El texto dice: Mia is drawing.'),
      t('What is Ben using to listen? ______.','Headphones','El texto dice: He is using headphones.'),
      t('What would they like to have? A ______.','Picnic','El texto dice: They would like to have a picnic.'),
      t('What must they wear when skateboarding? A ______.','Helmet','El texto indica: they must wear a helmet.'),
      t('Complete the last step: ______, they go home.','Finally','Finally señala el último paso.')
    ],{reading:'It is Saturday. Ben is reading a book. He is using headphones to listen to music. Mia is drawing. They would like to have a picnic because it is sunny.\n\nThis is their plan: First, they pack the food. Then, they walk to the park. Next, they have their picnic. After that, they go skateboarding. They must wear a helmet. Finally, they go home.'})
  ],
  writing:{title:'Tu tiempo libre',intro:'Escribí 4 oraciones en inglés sobre tus gustos, lo que hacés ahora y un plan. Revisalas con un adulto.',starter:'In my free time, I like...',checklist:['Algo que te gusta hacer: I like + verbo-ing.','Por qué te gusta: because...','Qué estás haciendo ahora: I am + verbo-ing.','Qué te gustaría hacer: I would like to + verbo.'],model:'I like drawing because it is relaxing. I am drawing a cat now. I would like to go to the park. I must wear a helmet when I go skateboarding.'}
},
{
  number:3,title:"Let’s explore!",subtitle:'Comparaciones y planes para el futuro',
  reminder:'Comparativo: -er / more + adjetivo + than · Superlativo: the + -est / most + adjetivo · Planes: am / is / are + going to + verbo · Preguntas: Am / Is / Are + persona + going to...?',
  sections:[
    section('Animales y adjetivos','Elegí la palabra que corresponde a la descripción.',[
      c('Animal con trompa: an ______.','elephant',['elephant','turtle','snake'],'Elephant significa elefante.'),
      c('Animal sin patas, de cuerpo largo: a ______.','snake',['lion','snake','hippo'],'Snake significa serpiente.'),
      c('Animal con caparazón: a ______.','turtle',['crocodile','rhino','turtle'],'Turtle significa tortuga.'),
      c('Lo contrario de fast es ______.','slow',['slow','strong','young'],'Fast = rápido; slow = lento.'),
      c('Lo contrario de heavy es ______.','light',['old','light','big'],'Heavy = pesado; light = liviano.'),
      c('Lo contrario de weak es ______.','strong',['small','short','strong'],'Weak = débil; strong = fuerte.')
    ]),
    section('Comparativos cortos','Escribí solo el comparativo del adjetivo entre paréntesis.',[
      t('A lion is ______ than a turtle. (fast)','faster','Fast + -er: faster.'),
      t('An elephant is ______ than a cat. (big)','bigger','Big duplica la g: bigger.'),
      t('This robot can lift 50 kg. That one can lift 10 kg. This robot is ______. (strong)','stronger','Strong + -er: stronger.'),
      t('Leo is 8. Emma is 11. Leo is ______ than Emma. (young)','younger','Young + -er: younger.'),
      t('A hippo is ______ than a cat. (heavy)','heavier','Heavy cambia y por i y agrega -er: heavier.'),
      t('Snake: 90 cm. Turtle: 30 cm. The snake is ______ than the turtle. (long)','longer','Long + -er: longer.')
    ]),
    section('Comparativos largos','Completá con more y el adjetivo. Escribí las dos palabras.',[
      t('This gadget costs £90. That one costs £20. This gadget is ______ than that one. (expensive)','more expensive','Con expensive usamos more expensive.'),
      t('This tool has five functions; that one has one. For this job, this tool is ______. (useful)','more useful','Usamos more useful.'),
      t('Film A makes me laugh a lot; Film B only makes me laugh once. Film A is ______. (amusing)','more amusing','Usamos more amusing.'),
      t('For me, shopping near home is ______ than travelling far. (convenient)','more convenient','Usamos more convenient.'),
      t('This method works better. It is ______ than the old method. (effective)','more effective','Usamos more effective.'),
      t('A purple elephant is ______ than a grey elephant. (unusual)','more unusual','Usamos more unusual.')
    ]),
    section('Superlativos','Compará con todo el grupo. Escribí solo la forma que falta: the ya está escrito.',[
      t('Planet sizes: Mercury < Earth < Jupiter. Jupiter is the ______. (big)','biggest','Big duplica g y agrega -est: biggest.'),
      t('Planet sizes: Mercury < Earth < Jupiter. Mercury is the ______. (small)','smallest','Small + -est: smallest.'),
      t('Race times: cat 8 s, lion 6 s, turtle 60 s. The lion is the ______. (fast)','fastest','Menos tiempo significa más velocidad. Fastest.'),
      t('Weights: A 2 kg, B 8 kg, C 5 kg. B is the ______. (heavy)','heaviest','Heavy cambia y por i: heaviest.'),
      t('Prices: A £10, B £50, C £20. B is the ______. (expensive)','most expensive','Con expensive usamos most expensive.'),
      t('Heights: Leo 140 cm, Emma 150 cm, Tom 145 cm. Emma is the ______. (tall)','tallest','Tall + -est: tallest.')
    ]),
    section('Planes: going to','Completá con am / is / are + going to. En las negativas agregá not. No repitas el verbo que ya está escrito.',[
      t('(+) I ______ visit the museum tomorrow.','am going to','I + am going to + visit.'),
      t('(+) She ______ see the crocodiles on Sunday.','is going to','She + is going to + see.'),
      t('(+) We ______ explore the forest next weekend.','are going to','We + are going to + explore.'),
      t('(-) He ______ buy an expensive gadget.','is not going to','He + is not going to. También: isn\'t going to.'),
      t('(-) They ______ visit the zoo tomorrow.','are not going to','They + are not going to. También: aren\'t going to.'),
      t('(-) I ______ take my cat to the museum.','am not going to','I + am not going to.')
    ]),
    section('Preguntas y respuestas cortas','En las primeras tres, escribí la pregunta completa con going to. Después escribí la respuesta corta indicada.',[
      t('What / you / do / tomorrow', 'What are you going to do tomorrow?','What + are + you + going to + do...?'),
      t('she / visit / the museum / on Saturday', 'Is she going to visit the museum on Saturday?','Is + she + going to + visit...?'),
      t('Where / they / go / next weekend', 'Where are they going to go next weekend?','Where + are + they + going to + go...?'),
      t('Is Leo going to see a lion? → SÍ','Yes, he is.','La respuesta corta repite is, sin going to.'),
      t('Are Emma and Mia going to buy a gadget? → NO','No, they are not.','Emma and Mia equivale a they: No, they aren\'t.'),
      t('Are you going to explore the forest? → SÍ (respondé por vos)','Yes, I am.','Si te preguntan Are you...?, respondés Yes, I am.')
    ]),
    section('Una aventura con robots','Leé el texto original y completá con una palabra en inglés.',[
      t('Rex is ______ than Pip. (big)','bigger','Rex es el robot grande; Pip, el pequeño. Bigger.'),
      t('Pip is ______ than Rex. (light)','lighter','Pip es liviano; Rex, pesado. Lighter.'),
      t('Rex is more ______ than Pip.','expensive','El texto dice que Rex es caro y Pip es barato.'),
      t('Who is going to visit the museum? ______.','Tom','El texto dice: Tom is going to visit the science museum.'),
      t('Complete: Mia ______ going to visit the museum.','is not','Mia no va a ir al museo: is not / isn\'t.'),
      t('Complete the question: ______ Tom going to take Pip?','Is','Tom equivale a he: Is Tom going to...?')
    ],{reading:'Tom has got two robots. Pip is small, light and cheap. Rex is big, heavy and expensive. Pip is an obedient robot: it follows instructions. Rex is disobedient: it never follows instructions!\n\nOn Saturday, Tom is going to visit the science museum. He is going to take Pip. He is not going to take Rex. Mia is not going to visit the museum. She is going to see the animals at the zoo.'})
  ],
  writing:{title:'Tu próxima aventura',intro:'Escribí al menos 4 oraciones en inglés. Usá going to, una negativa y una comparación. Después revisalas con un adulto.',starter:'Next weekend, I am going to...',checklist:['Adónde vas a ir y qué vas a hacer.','Algo que no vas a hacer: am not going to...','Una comparación con -er than o more... than.','Un superlativo: the...-est o the most...'],model:'Next weekend, I am going to visit the zoo. I am not going to visit the museum. An elephant is bigger than a cat. The elephant is the biggest animal in this group.'}
}
];
for(const u of units)u.sections.forEach((s,si)=>s.items.forEach((q,qi)=>q.id=`u${u.number}s${si+1}q${qi+1}`));
module.exports=units;
