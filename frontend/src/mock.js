// Mock data for Spanish Course Landing Page

export const teacherInfo = {
  name: "Pedro Cherobim",
  title: "Professor de Espanhol",
  education: "Graduado em Administração pela Mackenzie e segunda graduação em Letras",
  superprof: "https://www.superprof.com.br/ola-sou-pedro-seu-futuro-professor-espanhol-graduado-administracao-pela-mackenzie-segunda-graduacao-letras-pelo.html",
  phone: "+55 (11) 93099-8159",
  email: "Pedro.cherobim95@gmail.com"
};

export const courseInfo = {
  title: "Aprenda Espanhol com Aulas Particulares Personalizadas!",
  subtitle: "Aulas individuais focadas em conversação, com metodologia adaptada ao seu ritmo e objetivos.",
  videoPlaceholder: "https://www.youtube.com/embed/dQw4w9WgXcQ"
};

export const benefits = [
  {
    icon: "User",
    title: "Aulas Personalizadas",
    description: "Metodologia adaptada ao seu nível, objetivos e estilo de aprendizado."
  },
  {
    icon: "Calendar",
    title: "Horários Flexíveis",
    description: "Agende suas aulas nos horários que melhor se encaixam na sua rotina."
  },
  {
    icon: "MessageCircle",
    title: "Foco em Conversação",
    description: "Pratique conversação desde a primeira aula para ganhar fluência rapidamente."
  },
  {
    icon: "Target",
    title: "Resultados Rápidos",
    description: "Atenção individual garante progresso mais rápido e efetivo."
  }
];

export const courseLevels = [
  {
    level: "A1 - Básico",
    description: "Iniciante - Aprenda o essencial para comunicação básica",
    topics: ["Alfabeto e pronúncia", "Saudações e apresentações", "Vocabulário do dia a dia", "Verbos básicos no presente"]
  },
  {
    level: "A2 - Elementar",
    description: "Pré-intermediário - Expanda seu vocabulário e gramática",
    topics: ["Tempos verbais básicos", "Conversação cotidiana", "Descrições e comparações", "Expressões comuns"]
  },
  {
    level: "B1 - Intermediário",
    description: "Intermediário - Comunique-se com confiança",
    topics: ["Gramática avançada", "Discussões sobre temas variados", "Leitura de textos complexos", "Escrita formal e informal"]
  },
  {
    level: "B2 - Intermediário Superior",
    description: "Avançado - Domine situações complexas",
    topics: ["Debate e argumentação", "Compreensão de sotaques", "Expressões idiomáticas", "Produção de textos acadêmicos"]
  },
  {
    level: "C1 - Avançado",
    description: "Proficiência - Fluência quase nativa",
    topics: ["Nuances linguísticas", "Literatura hispânica", "Comunicação profissional", "Cultura e história"]
  },
  {
    level: "C2 - Proficiente",
    description: "Maestria - Domínio completo do idioma",
    topics: ["Expressão sofisticada", "Compreensão total", "Escrita profissional", "Tradução e interpretação"]
  }
];

export const testimonials = [
  {
    name: "Maria Silva",
    role: "Executiva de Negócios",
    avatar: "MS",
    rating: 5,
    text: "As aulas com o Pedro transformaram minha carreira! A atenção individualizada me fez progredir muito mais rápido. Consegui fechar negócios importantes na América Latina!"
  },
  {
    name: "João Santos",
    role: "Estudante Universitário",
    avatar: "JS",
    rating: 5,
    text: "Sempre tive dificuldade em idiomas, mas o Pedro tem uma didática incrível. As aulas personalizadas fizeram toda a diferença. Hoje me sinto confiante para conversar em espanhol!"
  },
  {
    name: "Ana Oliveira",
    role: "Viajante",
    avatar: "AO",
    rating: 5,
    text: "Preparei minha viagem pela Espanha com as aulas do Pedro. Ele adaptou todo o conteúdo para situações reais de viagem. Foi essencial para aproveitar ao máximo minha experiência!"
  },
  {
    name: "Carlos Mendes",
    role: "Empreendedor",
    avatar: "CM",
    rating: 5,
    text: "A flexibilidade de horários foi perfeita para minha agenda de CEO. O Pedro sempre encontra um jeito de encaixar as aulas. Em poucos meses já estava negociando em espanhol!"
  }
];

// CEFR Test Questions Bank - 20 questions per level
export const testQuestions = {
  A1: [
    { id: 1, question: "¿Cómo se dice 'hello' en español?", options: ["Hola", "Adiós", "Gracias", "Por favor"], correct: 0 },
    { id: 2, question: "El pronombre personal para 'I' es:", options: ["Tú", "Él", "Yo", "Nosotros"], correct: 2 },
    { id: 3, question: "¿Cuál es el artículo correcto? ___ casa", options: ["El", "La", "Los", "Las"], correct: 1 },
    { id: 4, question: "El verbo 'ser' en primera persona singular es:", options: ["Soy", "Eres", "Es", "Somos"], correct: 0 },
    { id: 5, question: "¿Cómo se dice 'thank you' en español?", options: ["Por favor", "Perdón", "Gracias", "De nada"], correct: 2 },
    { id: 6, question: "¿Qué número es 'cinco'?", options: ["3", "5", "7", "9"], correct: 1 },
    { id: 7, question: "¿Cuál es el plural de 'libro'?", options: ["Libro", "Libros", "Libres", "Librería"], correct: 1 },
    { id: 8, question: "'Buenos días' significa:", options: ["Good night", "Good morning", "Good afternoon", "Goodbye"], correct: 1 },
    { id: 9, question: "¿Cómo se dice 'water' en español?", options: ["Agua", "Leche", "Café", "Té"], correct: 0 },
    { id: 10, question: "El color 'rojo' en inglés es:", options: ["Blue", "Red", "Green", "Yellow"], correct: 1 },
    { id: 11, question: "¿Qué significa 'gato'?", options: ["Dog", "Cat", "Bird", "Fish"], correct: 1 },
    { id: 12, question: "¿Cuál es la forma correcta? Yo ___ estudiante.", options: ["soy", "es", "eres", "son"], correct: 0 },
    { id: 13, question: "¿Cómo se pregunta el nombre? ¿___ te llamas?", options: ["Qué", "Cómo", "Dónde", "Cuándo"], correct: 1 },
    { id: 14, question: "El día después de lunes es:", options: ["Domingo", "Martes", "Miércoles", "Jueves"], correct: 1 },
    { id: 15, question: "¿Cómo se dice 'family' en español?", options: ["Amigo", "Casa", "Familia", "Escuela"], correct: 2 },
    { id: 16, question: "¿Cuál es el verbo correcto? Tú ___ español.", options: ["habla", "hablas", "hablo", "hablan"], correct: 1 },
    { id: 17, question: "¿Qué significa 'pequeño'?", options: ["Big", "Small", "Tall", "Short"], correct: 1 },
    { id: 18, question: "El opuesto de 'frío' es:", options: ["Caliente", "Grande", "Rápido", "Alto"], correct: 0 },
    { id: 19, question: "¿Cómo se dice 'yes' en español?", options: ["No", "Sí", "Tal vez", "Nunca"], correct: 1 },
    { id: 20, question: "¿Cuál es correcto? ___ niños juegan.", options: ["El", "La", "Los", "Las"], correct: 2 }
  ],
  A2: [
    { id: 21, question: "El pretérito de 'hablar' (yo) es:", options: ["Hablé", "Hablaba", "Hablaré", "Hablo"], correct: 0 },
    { id: 22, question: "¿Cuál es el comparativo correcto? María es ___ alta que Juan.", options: ["más", "menos", "tan", "muy"], correct: 0 },
    { id: 23, question: "El verbo 'estar' en tercera persona plural es:", options: ["Están", "Estás", "Estoy", "Está"], correct: 0 },
    { id: 24, question: "¿Qué significa 'hace dos años'?", options: ["Two years ago", "In two years", "For two years", "Two years old"], correct: 0 },
    { id: 25, question: "¿Cuál es correcto? Me gusta ___ música.", options: ["el", "la", "lo", "les"], correct: 1 },
    { id: 26, question: "El imperfecto de 'ser' (nosotros) es:", options: ["Éramos", "Fuimos", "Somos", "Seríamos"], correct: 0 },
    { id: 27, question: "¿Cómo se dice 'I was walking'?", options: ["Caminé", "Caminaré", "Caminaba", "Camino"], correct: 2 },
    { id: 28, question: "¿Cuál pronombre es correcto? ___ dije la verdad.", options: ["Lo", "La", "Le", "Les"], correct: 2 },
    { id: 29, question: "El futuro de 'comer' (ellos) es:", options: ["Comen", "Comieron", "Comerán", "Comían"], correct: 2 },
    { id: 30, question: "¿Qué significa 'acabar de'?", options: ["To finish", "To have just", "To end", "To complete"], correct: 1 },
    { id: 31, question: "¿Cuál es correcto? Voy ___ mercado.", options: ["a el", "al", "a la", "del"], correct: 1 },
    { id: 32, question: "El condicional de 'poder' (yo) es:", options: ["Puedo", "Pude", "Podría", "Podré"], correct: 2 },
    { id: 33, question: "¿Qué tiempo verbal es 'había comido'?", options: ["Pretérito", "Imperfecto", "Pluscuamperfecto", "Futuro"], correct: 2 },
    { id: 34, question: "¿Cuál es el superlativo de 'bueno'?", options: ["Muy bueno", "Mejor", "El mejor", "Buenísimo"], correct: 2 },
    { id: 35, question: "¿Qué significa 'sin embargo'?", options: ["Without", "However", "Therefore", "Because"], correct: 1 },
    { id: 36, question: "¿Cuál es correcto? Se ___ español aquí.", options: ["habla", "hablan", "hablamos", "hablas"], correct: 0 },
    { id: 37, question: "El participio de 'escribir' es:", options: ["Escribido", "Escrito", "Escribiendo", "Escribí"], correct: 1 },
    { id: 38, question: "¿Qué expresión es correcta para sugerencia?", options: ["Debes hacer", "Deberías hacer", "Debiste hacer", "Deberás hacer"], correct: 1 },
    { id: 39, question: "¿Cuál es correcto? ___ que estudiar más.", options: ["Tengo", "Tenemos", "Hay", "Hace"], correct: 2 },
    { id: 40, question: "El verbo reflexivo de 'lavar' es:", options: ["Lavar", "Lavarse", "Lavando", "Lavado"], correct: 1 }
  ],
  B1: [
    { id: 41, question: "¿Cuál es el subjuntivo presente de 'tener' (yo)?", options: ["Tengo", "Tenga", "Tuve", "Tendré"], correct: 1 },
    { id: 42, question: "Completa: Espero que ___ bien.", options: ["estás", "estés", "estas", "estarás"], correct: 1 },
    { id: 43, question: "¿Qué significa 'aunque'?", options: ["Because", "Although", "Therefore", "When"], correct: 1 },
    { id: 44, question: "El pretérito perfecto de 'hacer' es:", options: ["Hice", "He hecho", "Había hecho", "Haré"], correct: 1 },
    { id: 45, question: "¿Cuál es la voz pasiva de 'Juan construyó la casa'?", options: ["La casa construyó Juan", "La casa fue construida por Juan", "Juan fue construido por la casa", "La casa está construida"], correct: 1 },
    { id: 46, question: "¿Qué tiempo verbal requiere 'ojalá'?", options: ["Indicativo", "Subjuntivo", "Condicional", "Imperativo"], correct: 1 },
    { id: 47, question: "Completa: Si ___ dinero, viajaría.", options: ["tengo", "tuviera", "tendré", "tendría"], correct: 1 },
    { id: 48, question: "¿Cuál es el uso correcto de 'por' vs 'para'? Estudio ___ ser médico.", options: ["por", "para"], correct: 1 },
    { id: 49, question: "El imperativo negativo de 'hablar' (tú) es:", options: ["No hablas", "No hables", "No habla", "No hablés"], correct: 1 },
    { id: 50, question: "¿Qué significa 'cuanto antes'?", options: ["As much as", "As soon as possible", "As long as", "As well as"], correct: 1 },
    { id: 51, question: "Completa con el relativo correcto: El libro ___ leí era interesante.", options: ["que", "quien", "cual", "cuyo"], correct: 0 },
    { id: 52, question: "¿Cuál es el subjuntivo imperfecto de 'ser' (él)?", options: ["Sea", "Fue", "Fuera", "Sería"], correct: 2 },
    { id: 53, question: "¿Qué expresión indica propósito?", options: ["Por si acaso", "Para que", "Puesto que", "Ya que"], correct: 1 },
    { id: 54, question: "El gerundio compuesto de 'comer' es:", options: ["Comiendo", "Habiendo comido", "Comido", "He comido"], correct: 1 },
    { id: 55, question: "¿Cuál preposición es correcta? Confío ___ ti.", options: ["en", "con", "de", "a"], correct: 0 },
    { id: 56, question: "Completa: Me alegro de que ___ aprobado.", options: ["has", "hayas", "habías", "habrás"], correct: 1 },
    { id: 57, question: "¿Qué significa 'no obstante'?", options: ["No obstacle", "Nevertheless", "Not standing", "No matter"], correct: 1 },
    { id: 58, question: "El condicional perfecto de 'ir' (nosotros) es:", options: ["Iríamos", "Fuimos", "Habríamos ido", "Habremos ido"], correct: 2 },
    { id: 59, question: "¿Cuál es correcta? Dudo que ___ la verdad.", options: ["dice", "diga", "dirá", "diría"], correct: 1 },
    { id: 60, question: "¿Qué verbo requiere subjuntivo? Es importante que...", options: ["sabemos", "sepamos", "sabremos", "sabríamos"], correct: 1 }
  ],
  B2: [
    { id: 61, question: "¿Cuál es el uso correcto del subjuntivo? No creo que ___ razón.", options: ["tiene", "tenga", "tendrá", "tendría"], correct: 1 },
    { id: 62, question: "Identifica la perífrasis verbal: 'Acabo de llegar'", options: ["Obligación", "Acción recién completada", "Acción futura", "Acción durativa"], correct: 1 },
    { id: 63, question: "¿Qué significa 'a fin de que'?", options: ["At the end", "In order to", "Finally", "By the way"], correct: 1 },
    { id: 64, question: "Completa con el tiempo correcto: Cuando ___ (llegar-tú), llámame.", options: ["llegas", "llegues", "llegarás", "llegaste"], correct: 1 },
    { id: 65, question: "¿Cuál es la diferencia entre 'ser' y 'estar'? El examen ___ difícil.", options: ["es", "está"], correct: 0 },
    { id: 66, question: "El pretérito pluscuamperfecto de subjuntivo de 'decir' (yo) es:", options: ["Dijera", "Hubiera dicho", "Había dicho", "Dije"], correct: 1 },
    { id: 67, question: "¿Qué expresión indica consecuencia?", options: ["A pesar de que", "Por consiguiente", "Con tal de que", "A menos que"], correct: 1 },
    { id: 68, question: "Completa: Si lo ___ sabido, habría venido.", options: ["hubiera", "habría", "he", "haya"], correct: 0 },
    { id: 69, question: "¿Cuál pronombre es correcto? ___ lo dije ayer.", options: ["Se", "Le", "Lo", "La"], correct: 1 },
    { id: 70, question: "¿Qué tipo de oración es? 'Aunque llueva, saldré'.", options: ["Condicional", "Concesiva", "Causal", "Temporal"], correct: 1 },
    { id: 71, question: "El futuro perfecto de 'terminar' (ellos) es:", options: ["Terminarán", "Habrán terminado", "Hubieran terminado", "Terminarían"], correct: 1 },
    { id: 72, question: "¿Qué significa el modismo 'costar un ojo de la cara'?", options: ["To be painful", "To be very expensive", "To be difficult to see", "To be rare"], correct: 1 },
    { id: 73, question: "Completa con el modo correcto: Es evidente que ___ problemas.", options: ["hay", "haya", "habría", "hubiera"], correct: 0 },
    { id: 74, question: "¿Cuál preposición? Insistió ___ que fuéramos.", options: ["en", "de", "con", "a"], correct: 0 },
    { id: 75, question: "¿Qué expresa 'haber de'?", options: ["Obligation", "Possibility", "Permission", "Probability/Supposition"], correct: 3 },
    { id: 76, question: "Identifica el error: 'Habrían llegado si les hubiéramos avisado'.", options: ["No hay error", "Debería ser 'habrán'", "Debería ser 'hubiésemos'", "Debería ser 'avisásemos'"], correct: 0 },
    { id: 77, question: "¿Cuál es el estilo indirecto? 'Dijo: Vendrá mañana'", options: ["Dijo que vendrá", "Dijo que vendría", "Dijo que viene", "Dijo que venga"], correct: 1 },
    { id: 78, question: "¿Qué significa 'dar por hecho'?", options: ["To make happen", "To take for granted", "To do properly", "To give away"], correct: 1 },
    { id: 79, question: "Completa: ___ más estudio, menos entiendo.", options: ["Cuanto", "Mientras", "Cuando", "Tanto"], correct: 0 },
    { id: 80, question: "¿Cuál es la función del 'se'? Se venden pisos.", options: ["Reflexivo", "Recíproco", "Impersonal", "Pasivo"], correct: 3 }
  ],
  C1: [
    { id: 81, question: "Identifica la sutileza: 'Debe de ser' vs 'Debe ser'", options: ["Son sinónimos", "'Debe de' expresa suposición; 'Debe' expresa obligación", "'Debe de' es más formal", "No hay diferencia"], correct: 1 },
    { id: 82, question: "¿Cuál es el registro lingüístico apropiado? 'Se ruega encarecidamente...'", options: ["Coloquial", "Formal/Administrativo", "Literario", "Técnico"], correct: 1 },
    { id: 83, question: "Completa con matiz adecuado: El proyecto ___ fracasar.", options: ["puede", "podría", "pudiera", "pueda"], correct: 1 },
    { id: 84, question: "¿Qué figura retórica es? 'Sus ojos eran dos luceros'", options: ["Metáfora", "Símil", "Hipérbole", "Metonimia"], correct: 0 },
    { id: 85, question: "Identifica el anglicismo: 'Hacer clic en el link'", options: ["Clic", "Link", "Ambos", "Ninguno"], correct: 2 },
    { id: 86, question: "¿Cuál es el subjuntivo correcto en literario? 'Si yo ___ rey'", options: ["fuera", "fuese", "sería", "Ambos a y b"], correct: 3 },
    { id: 87, question: "¿Qué significa 'a tenor de'?", options: ["According to", "In favor of", "Despite", "Regarding"], correct: 0 },
    { id: 88, question: "Completa el refrán: 'No por mucho madrugar...'", options: ["amanece más temprano", "se duerme menos", "se trabaja mejor", "Ninguna es correcta"], correct: 0 },
    { id: 89, question: "¿Cuál preposición es culta? Acorde ___ lo establecido.", options: ["a", "con", "de", "en"], correct: 1 },
    { id: 90, question: "Identifica el uso del gerundio incorrecto:", options: ["Estudiando aprobarás", "Una ley regulando...", "Está lloviendo", "Todos son correctos"], correct: 1 },
    { id: 91, question: "¿Qué expresa 'por poco'?", options: ["Almost (something nearly happened)", "A little bit", "For a short time", "Rarely"], correct: 0 },
    { id: 92, question: "Completa formalmente: Se ___ adjunta la documentación.", options: ["le", "les", "os", "No lleva pronombre"], correct: 3 },
    { id: 93, question: "¿Cuál es el conector más formal?", options: ["Pero", "Sin embargo", "No obstante", "Mas"], correct: 2 },
    { id: 94, question: "¿Qué significa 'dicho sea de paso'?", options: ["By the way", "That is to say", "In other words", "To be precise"], correct: 0 },
    { id: 95, question: "Identifica el laísmo: 'La dije que viniera'", options: ["Correcto", "Debería ser 'le'", "Debería ser 'lo'", "Debería ser 'les'"], correct: 1 },
    { id: 96, question: "¿Cuál término es un eufemismo?", options: ["Morir", "Fallecer", "Ambos", "Ninguno"], correct: 1 },
    { id: 97, question: "Completa con registro culto: ___ lo antedicho.", options: ["Por", "Según", "Conforme a", "Como"], correct: 2 },
    { id: 98, question: "¿Qué tipo de subordinada? 'Habló sin que nadie lo escuchara'", options: ["Final", "Concesiva", "Modal", "Consecutiva"], correct: 2 },
    { id: 99, question: "¿Cuál expresión es más literaria?", options: ["Muy bonito", "Hermoso", "Precioso", "Bellísimo"], correct: 3 },
    { id: 100, question: "Identifica el arcaísmo: 'Haberlo sabido'", options: ["Correcto actual", "Forma anticuada de condicional", "Imperativo", "Subjuntivo"], correct: 1 }
  ],
  C2: [
    { id: 101, question: "Analiza el uso del subjuntivo: 'No es que no quiera, es que no puedo'. ¿Por qué subjuntivo?", options: ["Negación enfática", "Duda", "Deseo", "Posibilidad"], correct: 0 },
    { id: 102, question: "¿Cuál es la diferencia semántica? 'Llegó a ser' vs 'Llegó a estar'", options: ["No hay diferencia", "'Ser' indica estado permanente alcanzado; 'estar' temporal", "'Estar' es incorrecto", "Son intercambiables"], correct: 1 },
    { id: 103, question: "Identifica el solecismo: 'Detrás mío hay alguien'", options: ["Correcto", "Debería ser 'detrás de mí'", "Debería ser 'detrás mía'", "Ambas formas son correctas"], correct: 1 },
    { id: 104, question: "¿Qué recurso estilístico predomina en Quevedo? 'Érase un hombre a una nariz pegado'", options: ["Hipérbole satírica", "Ironía", "Paradoja", "Antítesis"], correct: 0 },
    { id: 105, question: "Analiza: 'Habríalo hecho de haberlo sabido'. ¿Es correcto?", options: ["Incorrecto", "Arcaico pero gramaticalmente correcto", "Solo correcto en poesía", "Error de concordancia"], correct: 1 },
    { id: 106, question: "¿Cuál es el matiz de 'acaso' vs 'tal vez'?", options: ["'Acaso' es más formal/literario", "'Tal vez' es más formal", "No hay diferencia", "'Acaso' solo va con subjuntivo"], correct: 0 },
    { id: 107, question: "Identifica el galicismo: 'Rol importante' (recomendación RAE)", options: ["Correcto", "Preferible 'papel'", "Preferible 'función'", "Ambos b y c son mejores"], correct: 3 },
    { id: 108, question: "¿Qué fenómeno es? 'Vinistes' en lugar de 'viniste'", options: ["Vulgarismo", "Arcaísmo", "Dialectalismo", "Todos los anteriores"], correct: 0 },
    { id: 109, question: "Analiza la ambigüedad: 'Vi a Luis con los prismáticos'", options: ["No es ambigua", "Ambigüedad instrumental/compañía", "Error gramatical", "Solo posible una interpretación"], correct: 1 },
    { id: 110, question: "¿Cuál es el origen del subjuntivo español?", options: ["Germánico", "Latín", "Árabe", "Griego"], correct: 1 },
    { id: 111, question: "Diferencia sutil: 'Apenas si' vs 'Apenas'", options: ["'Apenas si' enfatiza más la escasez", "No hay diferencia", "'Apenas si' es incorrecto", "'Apenas' es más culto"], correct: 0 },
    { id: 112, question: "¿Qué variante del español no utiliza 'vosotros'?", options: ["Peninsular", "Latinoamericano", "Caribeño", "Ambos b y c"], correct: 3 },
    { id: 113, question: "Analiza: '¿Que si vengo? ¡Pues claro!' ¿Función del 'que'?", options: ["Relativo", "Interrogativo enfático/reiterativo", "Conjunción", "Expletivo"], correct: 1 },
    { id: 114, question: "¿Cuál es el término más preciso? 'Palabras que suenan igual pero significan diferente'", options: ["Sinónimos", "Homónimos", "Parónimos", "Antónimos"], correct: 1 },
    { id: 115, question: "Identifica el pleonasmo evitable: 'Subir arriba'", options: ["Correcto para énfasis", "Redundancia innecesaria", "Necesario para claridad", "Expresión idiomática"], correct: 1 },
    { id: 116, question: "¿Qué expresa la perífrasis 'venir + gerundio'?", options: ["Acción futura", "Acción progresiva desde el pasado", "Acción reciente", "Acción habitual"], correct: 1 },
    { id: 117, question: "Analiza: 'Se dice que se dice'. ¿Qué fenómeno pragmático?", options: ["Distanciamiento del hablante (evidencialidad)", "Énfasis", "Duda", "Ironía"], correct: 0 },
    { id: 118, question: "¿Cuál es la forma etimológica correcta en español?", options: ["Psicología", "Sicología", "Ambas aceptadas por RAE", "Solo 'psicología'"], correct: 2 },
    { id: 119, question: "Diferencia: 'Porque' vs 'Por que' vs 'Porqué' vs 'Por qué'", options: ["Son intercambiables", "Cada uno tiene función distinta", "Solo dos son correctas", "Depende del dialecto"], correct: 1 },
    { id: 120, question: "¿Qué caracteriza el español rioplatense?", options: ["Uso de 'vos'", "Yeísmo rehilado", "Influencia italiana", "Todas las anteriores"], correct: 3 }
  ]
};

// Mock function to save test result
export const saveTestResult = (email, name, answers, level) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Test result saved (mock):', { email, name, level });
      resolve({ success: true, level });
    }, 1000);
  });
};

// Mock function to send email
export const sendResultEmail = (email, level) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Email sent (mock) to:', email, 'Level:', level);
      resolve({ success: true });
    }, 500);
  });
};