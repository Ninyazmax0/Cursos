// Extraido de web_course.html
export default {
 "niveles": [
  {
   "title": "Introducción a HTML: La Estructura de la Web",
   "lesson": [
    {
     "title": "¿Qué es HTML y por qué importa?",
     "dialogo": "<p>Antes de que escribas tu primera línea de código, necesitas entender qué es la web realmente.</p>\n                <p>HTML (HyperText Markup Language) es el <strong>esqueleto</strong> de cada página que ves en Internet. No es un lenguaje de programación, es un <strong>lenguaje de marcado</strong> que describe la estructura de tu contenido. Cada sitio web que visitas, desde Google hasta tu red social favorita, usa HTML como base.</p>\n                <p>Imagina que construir una página web es como construir una casa: HTML son los cimientos y las paredes, CSS es la pintura y la decoración, y JavaScript son las luces eléctricas y las puertas automáticas.</p>"
    },
    {
     "title": "La Estructura Básica de un Documento HTML",
     "dialogo": "<p>Toda página HTML comienza con una estructura sagrada que debes memorizar. No importa qué tan simple o compleja sea tu web, siempre empezará con estas etiquetas fundamentales.</p>\n                <p>Mira el código a la derecha. Cada etiqueta tiene un propósito específico y juntas forman el esqueleto completo de tu primera página web.</p>",
     "codigo": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n    <meta charset=\"UTF-8\">\n    <title>Mi Primera Página</title>\n</head>\n<body>\n    <h1>¡Hola Mundo!</h1>\n</body>\n</html>",
     "tourSteps": [
      {
       "text": "<code>&lt;!DOCTYPE html&gt;</code> es la declaración que le dice al navegador: 'Oye, este archivo es HTML5 moderno, no HTML de los años 90'. Sin esto, el navegador puede comportarse de forma extraña.",
       "line": 1
      },
      {
       "text": "<code>&lt;html lang=\"es\"&gt;</code> es el contenedor raíz de TODO. El atributo <code>lang=\"es\"</code> le dice a Google y a los lectores de pantalla que tu contenido está en español.",
       "line": 2
      },
      {
       "text": "<code>&lt;head&gt;</code> es la sección invisible. Aquí va información que el usuario NO ve directamente, pero que el navegador necesita: título de la pestaña, codificación de caracteres, etc.",
       "line": 3
      },
      {
       "text": "<code>&lt;meta charset=\"UTF-8\"&gt;</code> es vital. Le dice al navegador cómo leer las letras especiales como ñ, tildes (á, é) y caracteres de otros idiomas. Sin esto, tu '¡Hola!' podría verse como 'Â¡Hola!'.",
       "line": 4
      },
      {
       "text": "<code>&lt;title&gt;</code> define el texto que aparece en la pestaña del navegador. Es lo que ves cuando tienes 50 pestañas abiertas y necesitas saber cuál es cuál.",
       "line": 5
      },
      {
       "text": "<code>&lt;body&gt;</code> es donde vive TODO lo que el usuario puede ver: textos, imágenes, botones, videos. Si el head es el cerebro, el body es el cuerpo visible.",
       "line": 7
      },
      {
       "text": "<code>&lt;h1&gt;</code> es el encabezado principal más importante. Solo debe haber UNO por página. Es como el título de un periódico.",
       "line": 8
      }
     ]
    },
    {
     "title": "Las Etiquetas: Apertura y Cierre",
     "dialogo": "<p>Las etiquetas HTML funcionan como pinzas: siempre vienen en pares. Una de apertura <code>&lt;p&gt;</code> y otra de cierre <code>&lt;/p&gt;</code>. Todo lo que escribas entre medias será el contenido de esa etiqueta.</p>\n                <div class=\"mt-4 p-4 bg-red-900/30 border border-red-500 rounded-lg\">\n                    <strong class=\"text-red-400\">🔥 Error Común:</strong>\n                    <p class=\"text-sm\">Olvidar la barra <code>/</code> en la etiqueta de cierre. Escribir <code>&lt;p&gt;Hola&lt;p&gt;</code> en vez de <code>&lt;p&gt;Hola&lt;/p&gt;</code> puede romper toda tu página.</p>\n                </div>",
     "codigo": "<h1>Título Principal</h1>\n<h2>Subtítulo</h2>\n<p>Este es un párrafo de texto.</p>\n<p>Este es otro párrafo diferente.</p>",
     "tourSteps": [
      {
       "text": "<code>&lt;h1&gt;</code> es el encabezado más grande e importante. Piensa en él como el título de un libro. Solo debe haber uno por página.",
       "line": 1
      },
      {
       "text": "<code>&lt;h2&gt;</code> es un subtítulo. Es como los capítulos de un libro. Puedes tener varios.",
       "line": 2
      },
      {
       "text": "<code>&lt;p&gt;</code> crea un párrafo. El navegador automáticamente agrega espacio arriba y abajo de cada párrafo.",
       "line": 3
      }
     ]
    },
    {
     "title": "Anidamiento: Etiquetas dentro de Etiquetas",
     "dialogo": "<p>HTML permite colocar etiquetas dentro de otras etiquetas. Esto se llama <strong>anidamiento</strong> y es la base de toda la estructura web.</p>\n                <p>Piensa en ello como muñecas rusas: cada etiqueta puede contener otras etiquetas más pequeñas dentro de sí misma. La regla de oro es: <strong>la que abre última, cierra primera</strong>.</p>",
     "codigo": "<div>\n    <h2>Bienvenidos</h2>\n    <p>Texto dentro del <strong>div</strong>.</p>\n    <p>Otro <em>párrafo</em> aquí.</p>\n</div>",
     "tourSteps": [
      {
       "text": "<code>&lt;div&gt;</code> es una caja genérica. Es como una caja de cartón donde metes otros elementos para organizarlos.",
       "line": 1
      },
      {
       "text": "<code>&lt;strong&gt;</code> hace el texto <strong>negrita</strong> y le da importancia semántica. Los lectores de pantalla lo enfatizan.",
       "line": 3
      },
      {
       "text": "<code>&lt;em&gt;</code> pone el texto en <em>cursiva</em> y le da énfasis. Es diferente a <code>&lt;i&gt;</code> que solo es cursiva visual.",
       "line": 4
      }
     ]
    },
    {
     "title": "Comentarios en HTML: Notas Secretas",
     "dialogo": "<p>A veces necesitas escribir notas para ti mismo o para otros programadores que no deben aparecer en la página. Para eso existen los <strong>comentarios</strong>.</p>\n                <p>Los comentarios son invisibles para el usuario final, pero los programadores pueden verlos al inspeccionar el código fuente del navegador.</p>",
     "codigo": "<!-- Esto es un comentario, no se ve -->\n<h1>Título Visible</h1>\n<!-- TODO: Agregar imagen aquí después -->\n<p>Párrafo visible.</p>",
     "tourSteps": [
      {
       "text": "Los comentarios empiezan con <code>&lt;!--</code> y terminan con <code>--&gt;</code>. Todo lo que esté entre medias es invisible.",
       "line": 1
      },
      {
       "text": "Los comentarios son perfectos para dejar notas como 'TODO: agregar esto después' o para desactivar código temporalmente sin borrarlo.",
       "line": 3
      }
     ]
    },
    {
     "title": "Misión Cumplida (Fin del Nivel 1)",
     "dialogo": "<p>¡Felicidades por completar tu Primer Nivel!</p>\n                <p>Acabas de aprender la estructura fundamental de toda la web: la declaración DOCTYPE, las etiquetas html, head, body, los encabezados h1-h6, los párrafos, el anidamiento y los comentarios.</p>\n                <p>Prueba tu conocimiento en el Quiz Evaluativo que sigue a continuación para poder reclamar la victoria sobre este desafío.</p>"
    }
   ],
   "quiz": [
    {
     "type": "multiple-choice",
     "question": "¿Qué significa HTML?",
     "options": [
      "HyperText Markup Language",
      "High Tech Modern Language",
      "Home Tool Markup Language",
      "Hyper Transfer Markup Language"
     ],
     "answer": "HyperText Markup Language"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué etiqueta contiene todo lo visible en la página?",
     "options": [
      "<head>",
      "<html>",
      "<body>",
      "<meta>"
     ],
     "answer": "<body>"
    },
    {
     "type": "multiple-choice",
     "question": "¿Dónde va el título de la pestaña del navegador?",
     "options": [
      "En <body>",
      "En <head>",
      "En <html>",
      "En <meta>"
     ],
     "answer": "En <head>"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cuál es la forma correcta de cerrar una etiqueta <p>?",
     "options": [
      "<p>",
      "</p>",
      "<p/>",
      "<//p>"
     ],
     "answer": "</p>"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace <!DOCTYPE html>?",
     "options": [
      "Crea un párrafo",
      "Declara que es un documento HTML5",
      "Cierra el documento",
      "Agrega un título"
     ],
     "answer": "Declara que es un documento HTML5"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cuántas etiquetas <h1> debería tener una página?",
     "options": [
      "5 máximo",
      "Ilimitadas",
      "Solo 1",
      "Ninguna"
     ],
     "answer": "Solo 1"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace el atributo lang='es'?",
     "options": [
      "Cambia el color",
      "Indica que el contenido es en español",
      "Agrega idiomas",
      "Traduce automáticamente"
     ],
     "answer": "Indica que el contenido es en español"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cómo se escribe un comentario en HTML?",
     "options": [
      "// comentario",
      "/* comentario */",
      "<!-- comentario -->",
      "# comentario"
     ],
     "answer": "<!-- comentario -->"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué etiqueta hace texto en negrita con significado semántico?",
     "options": [
      "<b>",
      "<strong>",
      "<bold>",
      "<negrita>"
     ],
     "answer": "<strong>"
    },
    {
     "type": "multiple-choice",
     "question": "Si abro <div><p>texto</p>, ¿qué se cierra primero?",
     "options": [
      "<div>",
      "<p>",
      "Ambos al mismo tiempo",
      "Ninguno"
     ],
     "answer": "<p>"
    }
   ]
  },
  {
   "title": "Etiquetas de Texto: Dando Vida a las Palabras",
   "lesson": [
    {
     "title": "Los Encabezados: De h1 a h6",
     "dialogo": "<p>Los encabezados son como los títulos de un periódico. El <code>h1</code> es el titular gigante de primera plana, y los <code>h6</code> son las notas pequeñas en la esquina inferior.</p>\n                <p>HTML te da 6 niveles de encabezados. Usarlos correctamente no solo hace tu página más ordenada, sino que ayuda a Google a entender tu contenido (SEO) y a los lectores de pantalla a navegar.</p>",
     "codigo": "<h1>Título Principal del Sitio</h1>\n<h2>Sección Importante</h2>\n<h3>Subsección</h3>\n<h4>Detalle Menor</h4>\n<h5>Dato Pequeño</h5>\n<h6>Nota Mínima</h6>",
     "tourSteps": [
      {
       "text": "<code>&lt;h1&gt;</code> es el rey. Máximo uno por página. Es lo que Google usa como título principal en los resultados de búsqueda.",
       "line": 1
      },
      {
       "text": "Los encabezados deben ir en orden jerárquico. No saltes de <code>h1</code> a <code>h4</code> sin pasar por <code>h2</code> y <code>h3</code>.",
       "line": 2
      }
     ]
    },
    {
     "title": "Párrafos y Espaciado Automático",
     "dialogo": "<p>La etiqueta <code>&lt;p&gt;</code> es tu mejor amiga para escribir texto. El navegador automáticamente agrega espacio arriba y abajo de cada párrafo.</p>\n                <p>Si presionas ENTER varias veces en tu código HTML, el navegador ignorará esos espacios extra. Para crear separación visual, necesitas párrafos nuevos o CSS.</p>",
     "codigo": "<p>Este es mi primer párrafo. Tiene mucho texto dentro para que puedas ver cómo se comporta en la página web.</p>\n<p>Este es un segundo párrafo. El navegador automáticamente lo separará del anterior con un margen.</p>\n<p>Tercer párrafo. Cada uno es un bloque independiente.</p>",
     "tourSteps": [
      {
       "text": "Cada <code>&lt;p&gt;</code> crea un bloque de texto separado. El navegador agrega espacio vertical automático entre ellos.",
       "line": 1
      },
      {
       "text": "Los saltos de línea en tu código fuente no afectan la visualización. HTML colapsa todos los espacios en blanco en uno solo.",
       "line": 2
      }
     ]
    },
    {
     "title": "Texto en Negrita y Cursiva: strong y em",
     "dialogo": "<p>En HTML hay etiquetas que cambian el estilo del texto, pero con un significado semántico importante. No es solo cambiar cómo se ve, sino transmitir qué significa.</p>\n                <div class=\"mt-4 p-4 bg-yellow-900/30 border border-yellow-500 rounded-lg\">\n                    <strong class=\"text-yellow-400\">💡 Dato Importante:</strong>\n                    <p class=\"text-sm\"><code>&lt;strong&gt;</code> y <code>&lt;em&gt;</code> tienen significado semántico. <code>&lt;b&gt;</code> y <code>&lt;i&gt;</code> son solo visuales. Usa siempre la versión semántica.</p>\n                </div>",
     "codigo": "<p>Texto normal con <strong>palabras importantes en negrita</strong> y <em>palabras con énfasis en cursiva</em>.</p>\n<p>También puedes <strong><em>combinar ambos estilos</em></strong> para máxima importancia.</p>\n<p>Y usar <mark>mark para resaltar</mark> y <small>small para texto pequeño</small>.</p>",
     "tourSteps": [
      {
       "text": "<code>&lt;strong&gt;</code> indica importancia. Los lectores de pantalla lo pronuncian con más fuerza.",
       "line": 1
      },
      {
       "text": "<code>&lt;em&gt;</code> indica énfasis. Cambia el significado de la frase. 'No me <em>gusta</em>' es diferente a 'No me gusta'.",
       "line": 1
      },
      {
       "text": "Puedes anidar <code>&lt;strong&gt;</code> dentro de <code>&lt;em&gt;</code> o viceversa para texto muy importante.",
       "line": 2
      }
     ]
    },
    {
     "title": "Saltos de Línea y Líneas Horizontales",
     "dialogo": "<p>A veces necesitas forzar un salto de línea sin crear un párrafo nuevo, o agregar una línea divisora visual. Para eso existen <code>&lt;br&gt;</code> y <code>&lt;hr&gt;</code>.</p>\n                <p>Nota especial: <code>&lt;br&gt;</code> es una de las pocas etiquetas que NO necesita cierre. Se llama <strong>etiqueta auto-cerrada</strong>.</p>",
     "codigo": "<p>Primera línea<br>Segunda línea<br>Tercera línea</p>\n<hr>\n<p>Después de la línea divisora viene un nuevo contenido.</p>",
     "tourSteps": [
      {
       "text": "<code>&lt;br&gt;</code> fuerza un salto de línea. Úsalo dentro de direcciones, poemas o versos donde el formato importa.",
       "line": 1
      },
      {
       "text": "<code>&lt;hr&gt;</code> crea una línea horizontal divisora. Indica un cambio de tema o sección en el contenido.",
       "line": 3
      }
     ]
    },
    {
     "title": "Misión Cumplida (Fin del Nivel 2)",
     "dialogo": "<p>¡Excelente trabajo! Ya dominas las etiquetas de texto más importantes de HTML.</p>\n                <p>Aprendiste los encabezados jerárquicos, párrafos, énfasis semántico con strong y em, y los elementos de separación como br y hr.</p>\n                <p>Es hora de poner a prueba tus conocimientos con el quiz de este nivel.</p>"
    }
   ],
   "quiz": [
    {
     "type": "multiple-choice",
     "question": "¿Cuál es el encabezado más grande en HTML?",
     "options": [
      "<h6>",
      "<h1>",
      "<header>",
      "<title>"
     ],
     "answer": "<h1>"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué etiqueta crea un párrafo?",
     "options": [
      "<text>",
      "<div>",
      "<p>",
      "<span>"
     ],
     "answer": "<p>"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué etiqueta hace texto en cursiva con énfasis semántico?",
     "options": [
      "<i>",
      "<em>",
      "<italic>",
      "<cur>"
     ],
     "answer": "<em>"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cómo se hace un salto de línea en HTML?",
     "options": [
      "<break>",
      "<nl>",
      "<br>",
      "<newline>"
     ],
     "answer": "<br>"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué crea la etiqueta <hr>?",
     "options": [
      "Un encabezado",
      "Una línea horizontal",
      "Un párrafo",
      "Un salto de línea"
     ],
     "answer": "Una línea horizontal"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cuál es la diferencia entre <strong> y <b>?",
     "options": [
      "No hay diferencia",
      "<strong> tiene significado semántico",
      "<b> es más grueso",
      "<strong> es solo CSS"
     ],
     "answer": "<strong> tiene significado semántico"
    },
    {
     "type": "multiple-choice",
     "question": "¿Los saltos de línea en el código fuente HTML afectan la visualización?",
     "options": [
      "Sí, siempre",
      "No, HTML los ignora",
      "Solo si usas <pre>",
      "Solo en navegadores viejos"
     ],
     "answer": "No, HTML los ignora"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cuántos niveles de encabezados tiene HTML?",
     "options": [
      "3",
      "4",
      "6",
      "10"
     ],
     "answer": "6"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué etiqueta NO necesita cierre?",
     "options": [
      "<p>",
      "<div>",
      "<br>",
      "<span>"
     ],
     "answer": "<br>"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué significa la sigla SEO?",
     "options": [
      "Standard Electronic Output",
      "Search Engine Optimization",
      "Secure Encrypted Operation",
      "System Error Output"
     ],
     "answer": "Search Engine Optimization"
    }
   ]
  },
  {
   "title": "Enlaces e Imágenes: Conectando el Mundo",
   "lesson": [
    {
     "title": "Enlaces (Links): La Superpoder de la Web",
     "dialogo": "<p>Los enlaces son la razón por la que la web se llama <strong>World Wide Web</strong>. Son los puentes que conectan una página con otra, permitiéndote navegar de un sitio a otro con un simple clic.</p>\n                <p>La etiqueta <code>&lt;a&gt;</code> (de 'anchor' o ancla) es la encargada de crear estos puentes mágicos.</p>",
     "codigo": "<a href=\"https://google.com\">Ir a Google</a>\n<a href=\"https://google.com\" target=\"_blank\">Abrir en nueva pestaña</a>\n<a href=\"mailto:correo@ejemplo.com\">Enviar correo</a>\n<a href=\"#seccion1\">Ir a Sección 1</a>",
     "tourSteps": [
      {
       "text": "<code>href</code> es el atributo más importante. Significa 'Hypertext REFerence' y contiene la URL a donde quieres llevar al usuario.",
       "line": 1
      },
      {
       "text": "<code>target=\"_blank\"</code> abre el enlace en una nueva pestaña. Es útil cuando no quieres que el usuario abandone tu página.",
       "line": 2
      },
      {
       "text": "<code>mailto:</code> abre el cliente de correo del usuario. No es muy usado hoy en día, pero es útil saberlo.",
       "line": 3
      }
     ]
    },
    {
     "title": "Enlaces Internos: Navegando tu Propio Sitio",
     "dialogo": "<p>No todos los enlaces llevan a otras páginas web. Algunos llevan a diferentes secciones de la misma página o a otras páginas de tu propio sitio.</p>\n                <p>Esto es fundamental para crear menús de navegación y hacer que tu sitio sea fácil de usar.</p>",
     "codigo": "<nav>\n    <a href=\"index.html\">Inicio</a>\n    <a href=\"nosotros.html\">Nosotros</a>\n    <a href=\"contacto.html\">Contacto</a>\n</nav>\n\n<!-- Dentro de la misma página -->\n<a href=\"#arriba\">Volver arriba</a>\n<h2 id=\"arriba\">Sección de Arriba</h2>",
     "tourSteps": [
      {
       "text": "<code>&lt;nav&gt;</code> es una etiqueta semántica que indica que estos enlaces son de navegación principal.",
       "line": 1
      },
      {
       "text": "Los enlaces sin <code>http://</code> son enlaces relativos. Apuntan a archivos en tu propia computadora o servidor.",
       "line": 2
      },
      {
       "text": "Los enlaces con <code>#</code> llevan a un <code>id</code> dentro de la misma página. Es como un salto rápido.",
       "line": 7
      }
     ]
    },
    {
     "title": "Imágenes: Mostrando Contenido Visual",
     "dialogo": "<p>Las imágenes son el alma de cualquier página web. La etiqueta <code>&lt;img&gt;</code> te permite mostrar fotos, ilustraciones, íconos y cualquier tipo de imagen.</p>\n                <p>Como <code>&lt;br&gt;</code>, la etiqueta <code>&lt;img&gt;</code> es auto-cerrada. No tiene etiqueta de cierre porque no puede tener contenido dentro.</p>",
     "codigo": "<img src=\"foto.jpg\" alt=\"Una hermosa puesta de sol\">\n<img src=\"https://ejemplo.com/logo.png\" alt=\"Logo de la empresa\">\n<img src=\"gato.jpg\" alt=\"Gato negro durmiendo\" width=\"300\" height=\"200\">",
     "tourSteps": [
      {
       "text": "<code>src</code> es la fuente de la imagen. Puede ser una ruta local (<code>foto.jpg</code>) o una URL completa.",
       "line": 1
      },
      {
       "text": "<code>alt</code> es el texto alternativo. ES OBLIGATORIO. Describe la imagen para personas con discapacidad visual y para cuando la imagen no carga.",
       "line": 1
      },
      {
       "text": "<code>width</code> y <code>height</code> definen el tamaño en píxeles. Es buena práctica definirlos para evitar que la página 'salte' al cargar.",
       "line": 3
      }
     ]
    },
    {
     "title": "El Atributo alt: Accesibilidad y SEO",
     "dialogo": "<p>El atributo <code>alt</code> no es opcional, es <strong>OBLIGATORIO</strong> por buenas prácticas. Cumple tres funciones críticas:</p>\n                <ul class=\"ml-5 mt-2 space-y-2 list-disc\">\n                    <li><strong>Accesibilidad:</strong> Los lectores de pantalla leen este texto a personas con discapacidad visual.</li>\n                    <li><strong>SEO:</strong> Google usa este texto para entender qué muestra tu imagen.</li>\n                    <li><strong>Respaldo:</strong> Si la imagen no carga, se muestra este texto en su lugar.</li>\n                </ul>",
     "codigo": "<img src=\"producto.jpg\" alt=\"Zapatos deportivos Nike Air Max color rojo, talla 42\">\n<img src=\"equipo.jpg\" alt=\"Foto del equipo de desarrollo: 5 personas sonriendo en una oficina\">",
     "tourSteps": [
      {
       "text": "Un buen <code>alt</code> describe QUÉ hay en la imagen de forma precisa. Evita textos como 'imagen1' o 'foto'.",
       "line": 1
      },
      {
       "text": "Si la imagen es puramente decorativa, usa <code>alt=\"\"</code> vacío. Esto le dice al lector de pantalla que la ignore.",
       "line": 1
      }
     ]
    },
    {
     "title": "Misión Cumplida (Fin del Nivel 3)",
     "dialogo": "<p>¡Fantástico! Ahora sabes cómo conectar páginas con enlaces y mostrar imágenes.</p>\n                <p>Aprendiste sobre href, target, enlaces internos, la etiqueta img, y la importancia del atributo alt para accesibilidad y SEO.</p>\n                <p>Veamos cuánto recuerdas en el quiz.</p>"
    }
   ],
   "quiz": [
    {
     "type": "multiple-choice",
     "question": "¿Qué atributo de <a> define la URL destino?",
     "options": [
      "src",
      "href",
      "link",
      "url"
     ],
     "answer": "href"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace target='_blank'?",
     "options": [
      "Abre en nueva pestaña",
      "Cierra la página",
      "Cambia el color",
      "Abre un popup"
     ],
     "answer": "Abre en nueva pestaña"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cuál es el atributo obligatorio de <img> además de src?",
     "options": [
      "title",
      "width",
      "alt",
      "class"
     ],
     "answer": "alt"
    },
    {
     "type": "multiple-choice",
     "question": "¿Para qué sirve el atributo alt?",
     "options": [
      "Decorar la imagen",
      "Cambiar el tamaño",
      "Describir la imagen para accesibilidad",
      "Añadir un borde"
     ],
     "answer": "Describir la imagen para accesibilidad"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cómo se crea un enlace a una sección de la misma página?",
     "options": [
      "href='#id'",
      "href='pagina.html'",
      "href='seccion'",
      "href='/id'"
     ],
     "answer": "href='#id'"
    },
    {
     "type": "multiple-choice",
     "question": "¿La etiqueta <img> necesita cierre?",
     "options": [
      "Sí, </img>",
      "No, es auto-cerrada",
      "Solo en HTML5",
      "Depende del navegador"
     ],
     "answer": "No, es auto-cerrada"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué protocolo se usa para enlaces de correo?",
     "options": [
      "http://",
      "ftp://",
      "mailto:",
      "email:"
     ],
     "answer": "mailto:"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué etiqueta semántica se usa para menús de navegación?",
     "options": [
      "<menu>",
      "<nav>",
      "<navbar>",
      "<links>"
     ],
     "answer": "<nav>"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué pasa si la imagen no existe y no hay alt?",
     "options": [
      "Se muestra un icono roto",
      "Nada",
      "Se muestra un espacio vacío",
      "La página da error"
     ],
     "answer": "Se muestra un icono roto"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué significa href?",
     "options": [
      "HyperText Reference",
      "Home Text Reference",
      "Hyper Transfer",
      "Header Text"
     ],
     "answer": "HyperText Reference"
    }
   ]
  },
  {
   "title": "Listas y Tablas: Organizando Información",
   "lesson": [
    {
     "title": "Listas Ordenadas (ol) y Desordenadas (ul)",
     "dialogo": "<p>Las listas son una de las formas más comunes de organizar información en la web. HTML te ofrece dos tipos: <strong>ordenadas</strong> (con números) y <strong>desordenadas</strong> (con viñetas).</p>\n                <p>Ambas usan la etiqueta <code>&lt;li&gt;</code> (List Item) para cada elemento de la lista.</p>",
     "codigo": "<ul>\n    <li>HTML</li>\n    <li>CSS</li>\n    <li>JavaScript</li>\n</ul>\n\n<ol>\n    <li>Primer paso</li>\n    <li>Segundo paso</li>\n    <li>Tercer paso</li>\n</ol>",
     "tourSteps": [
      {
       "text": "<code>&lt;ul&gt;</code> crea una lista desordenada (Unordered List). Cada elemento se muestra con una viñeta (bullet point).",
       "line": 1
      },
      {
       "text": "<code>&lt;li&gt;</code> es cada elemento de la lista. Siempre debe estar dentro de <code>&lt;ul&gt;</code> o <code>&lt;ol&gt;</code>.",
       "line": 2
      },
      {
       "text": "<code>&lt;ol&gt;</code> crea una lista ordenada (Ordered List). Los elementos se numeran automáticamente: 1, 2, 3...",
       "line": 8
      }
     ]
    },
    {
     "title": "Listas Anidadas: Listas dentro de Listas",
     "dialogo": "<p>Así como puedes anidar etiquetas dentro de otras, también puedes anidar listas dentro de listas. Esto es útil para crear menús con submenús o jerarquías de información.</p>",
     "codigo": "<ul>\n    <li>Frontend\n        <ul>\n            <li>HTML</li>\n            <li>CSS</li>\n            <li>JavaScript</li>\n        </ul>\n    </li>\n    <li>Backend\n        <ul>\n            <li>Python</li>\n            <li>Node.js</li>\n        </ul>\n    </li>\n</ul>",
     "tourSteps": [
      {
       "text": "Para anidar una lista, coloca la <code>&lt;ul&gt;</code> o <code>&lt;ol&gt;</code> hija DENTRO de un <code>&lt;li&gt;</code> padre, no al lado.",
       "line": 2
      },
      {
       "text": "El navegador automáticamente indentará y cambiará el estilo de las viñetas para indicar la jerarquía.",
       "line": 3
      }
     ]
    },
    {
     "title": "Tablas: Mostrando Datos en Filas y Columnas",
     "dialogo": "<p>Las tablas son perfectas para mostrar datos estructurados: precios, horarios, estadísticas. HTML tiene etiquetas específicas para crear tablas.</p>\n                <div class=\"mt-4 p-4 bg-red-900/30 border border-red-500 rounded-lg\">\n                    <strong class=\"text-red-400\">⚠️ Importante:</strong>\n                    <p class=\"text-sm\">Las tablas son para DATOS, NO para diseño de página. Usar tablas para maquetar tu web es una práctica terrible de los años 2000. Para diseño usa CSS Flexbox o Grid.</p>\n                </div>",
     "codigo": "<table>\n    <thead>\n        <tr>\n            <th>Nombre</th>\n            <th>Edad</th>\n            <th>Ciudad</th>\n        </tr>\n    </thead>\n    <tbody>\n        <tr>\n            <td>Ana</td>\n            <td>25</td>\n            <td>Madrid</td>\n        </tr>\n        <tr>\n            <td>Carlos</td>\n            <td>30</td>\n            <td>Barcelona</td>\n        </tr>\n    </tbody>\n</table>",
     "tourSteps": [
      {
       "text": "<code>&lt;table&gt;</code> crea la tabla. Todo lo demás va dentro de ella.",
       "line": 1
      },
      {
       "text": "<code>&lt;thead&gt;</code> es el encabezado de la tabla. <code>&lt;th&gt;</code> son las celdas de encabezado (se muestran en negrita).",
       "line": 2
      },
      {
       "text": "<code>&lt;tr&gt;</code> crea una fila (Table Row). <code>&lt;td&gt;</code> crea una celda de datos (Table Data).",
       "line": 3
      },
      {
       "text": "<code>&lt;tbody&gt;</code> contiene el cuerpo de la tabla con los datos. Es semánticamente correcto separar encabezado de datos.",
       "line": 9
      }
     ]
    },
    {
     "title": "Misión Cumplida (Fin del Nivel 4)",
     "dialogo": "<p>¡Genial! Ya sabes cómo organizar información con listas y tablas.</p>\n                <p>Aprendiste listas ordenadas y desordenadas, listas anidadas, y la estructura correcta de tablas con thead, tbody, tr, th y td.</p>\n                <p>Veamos qué tanto aprendiste.</p>"
    }
   ],
   "quiz": [
    {
     "type": "multiple-choice",
     "question": "¿Qué etiqueta crea una lista desordenada?",
     "options": [
      "<ol>",
      "<ul>",
      "<li>",
      "<list>"
     ],
     "answer": "<ul>"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué significa <li>?",
     "options": [
      "Line Item",
      "List Item",
      "Link Item",
      "Last Item"
     ],
     "answer": "List Item"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué etiqueta crea una fila en una tabla?",
     "options": [
      "<td>",
      "<th>",
      "<tr>",
      "<row>"
     ],
     "answer": "<tr>"
    },
    {
     "type": "multiple-choice",
     "question": "¿Para qué se usan las tablas en HTML moderno?",
     "options": [
      "Para diseño de página",
      "Para mostrar datos",
      "Para crear menús",
      "Para todo"
     ],
     "answer": "Para mostrar datos"
    },
    {
     "type": "multiple-choice",
     "question": "¿Dentro de qué va una lista anidada?",
     "options": [
      "Dentro de <ul> directamente",
      "Dentro de <li>",
      "Dentro de <p>",
      "Dentro de <div>"
     ],
     "answer": "Dentro de <li>"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué diferencia hay entre <th> y <td>?",
     "options": [
      "Ninguna",
      "<th> es encabezado, <td> es dato",
      "<td> es más grande",
      "<th> no existe"
     ],
     "answer": "<th> es encabezado, <td> es dato"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué etiqueta numera los elementos automáticamente?",
     "options": [
      "<ul>",
      "<li>",
      "<ol>",
      "<nl>"
     ],
     "answer": "<ol>"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué es thead?",
     "options": [
      "El pie de la tabla",
      "El encabezado de la tabla",
      "Una fila especial",
      "Un estilo de tabla"
     ],
     "answer": "El encabezado de la tabla"
    },
    {
     "type": "multiple-choice",
     "question": "¿Las tablas son buenas para maquetar una página web?",
     "options": [
      "Sí, siempre",
      "No, es mala práctica",
      "Solo en móviles",
      "Solo con CSS"
     ],
     "answer": "No, es mala práctica"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué etiqueta contiene toda la tabla?",
     "options": [
      "<tab>",
      "<table>",
      "<tbl>",
      "<grid>"
     ],
     "answer": "<table>"
    }
   ]
  },
  {
   "title": "Formularios HTML: Recopilando Información",
   "lesson": [
    {
     "title": "¿Qué es un Formulario y para qué sirve?",
     "dialogo": "<p>Los formularios son la puerta de comunicación entre tu página web y el usuario. Permiten recopilar información: desde un simple campo de búsqueda hasta un registro completo con nombre, correo, contraseña y foto de perfil.</p>\n                <p>Todo formulario vive dentro de la etiqueta <code>&lt;form&gt;</code>, que actúa como un contenedor especial.</p>"
    },
    {
     "title": "Inputs Básicos: Texto, Número y Email",
     "dialogo": "<p>La etiqueta <code>&lt;input&gt;</code> es la más versátil de HTML. Con el atributo <code>type</code> cambia completamente su comportamiento: puede ser un campo de texto, un selector de fecha, un botón de color, y mucho más.</p>",
     "codigo": "<form>\n    <input type=\"text\" placeholder=\"Tu nombre\">\n    <input type=\"email\" placeholder=\"correo@ejemplo.com\">\n    <input type=\"number\" placeholder=\"Tu edad\" min=\"1\" max=\"120\">\n    <input type=\"password\" placeholder=\"Contraseña\">\n    <input type=\"date\">\n    <input type=\"color\" value=\"#7aa2f7\">\n</form>",
     "tourSteps": [
      {
       "text": "<code>type=\"text\"</code> crea un campo de texto simple. Es el tipo por defecto si no especificas nada.",
       "line": 2
      },
      {
       "text": "<code>type=\"email\"</code> valida automáticamente que el texto tenga formato de correo. Muestra un teclado especial en móviles.",
       "line": 3
      },
      {
       "text": "<code>placeholder</code> es el texto gris que aparece como guía dentro del campo antes de que el usuario escriba.",
       "line": 2
      },
      {
       "text": "<code>min</code> y <code>max</code> limitan los valores permitidos en campos numéricos.",
       "line": 4
      }
     ]
    },
    {
     "title": "Labels y Botones: Haciendo los Formularios Accesibles",
     "dialogo": "<p>Todo input debe tener un <code>&lt;label&gt;</code> asociado. Esto no solo es buena práctica, es OBLIGATORIO para accesibilidad.</p>\n                <p>El atributo <code>for</code> del label debe coincidir con el <code>id</code> del input. Así, al hacer clic en el texto, se activa el campo automáticamente.</p>",
     "codigo": "<form>\n    <label for=\"nombre\">Nombre completo:</label>\n    <input type=\"text\" id=\"nombre\" name=\"nombre\">\n\n    <label for=\"email\">Correo electrónico:</label>\n    <input type=\"email\" id=\"email\" name=\"email\">\n\n    <button type=\"submit\">Enviar</button>\n    <button type=\"reset\">Limpiar</button>\n</form>",
     "tourSteps": [
      {
       "text": "<code>&lt;label for=\"nombre\"&gt;</code> se conecta con <code>&lt;input id=\"nombre\"&gt;</code>. Al clickear el texto, el input se activa.",
       "line": 2
      },
      {
       "text": "<code>name</code> es crucial. Es la etiqueta con la que el servidor identifica cada dato al recibir el formulario.",
       "line": 3
      },
      {
       "text": "<code>type=\"submit\"</code> envía el formulario. <code>type=\"reset\"</code> limpia todos los campos.",
       "line": 7
      }
     ]
    },
    {
     "title": "Textarea y Select: Campos Avanzados",
     "dialogo": "<p>No todo cabe en un input de una línea. Para textos largos usamos <code>&lt;textarea&gt;</code>, y para listas desplegables usamos <code>&lt;select&gt;</code> con sus <code>&lt;option&gt;</code>.",
     "codigo": "<label for=\"mensaje\">Tu mensaje:</label>\n<textarea id=\"mensaje\" rows=\"4\" cols=\"50\" placeholder=\"Escribe aquí...\"></textarea>\n\n<label for=\"pais\">País:</label>\n<select id=\"pais\" name=\"pais\">\n    <option value=\"\">-- Selecciona --</option>\n    <option value=\"mx\">México</option>\n    <option value=\"es\">España</option>\n    <option value=\"ar\">Argentina</option>\n</select>",
     "tourSteps": [
      {
       "text": "<code>&lt;textarea&gt;</code> permite texto multilinea. <code>rows</code> define la altura visible en líneas.",
       "line": 2
      },
      {
       "text": "<code>&lt;select&gt;</code> crea un menú desplegable. Cada <code>&lt;option&gt;</code> es una opción del menú.",
       "line": 5
      },
      {
       "text": "<code>value</code> es lo que se envía al servidor. El texto visible puede ser diferente del valor enviado.",
       "line": 7
      }
     ]
    },
    {
     "title": "Misión Cumplida (Fin del Nivel 5)",
     "dialogo": "<p>¡Increíble! Ya sabes crear formularios completos con inputs, labels, botones, textareas y selects.</p>\n                <p>Los formularios son la base de cualquier interacción en la web: desde iniciar sesión hasta comprar productos.</p>\n                <p>Veamos cuánto aprendiste.</p>"
    }
   ],
   "quiz": [
    {
     "type": "multiple-choice",
     "question": "¿Qué etiqueta contiene todo un formulario?",
     "options": [
      "<input>",
      "<form>",
      "<fieldset>",
      "<div>"
     ],
     "answer": "<form>"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué atributo de <input> define el tipo de campo?",
     "options": [
      "name",
      "id",
      "type",
      "class"
     ],
     "answer": "type"
    },
    {
     "type": "multiple-choice",
     "question": "¿Para qué sirve el atributo 'name' en un input?",
     "options": [
      "Para CSS",
      "Para identificar el dato en el servidor",
      "Para el placeholder",
      "Para JavaScript"
     ],
     "answer": "Para identificar el dato en el servidor"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué etiqueta crea un menú desplegable?",
     "options": [
      "<dropdown>",
      "<select>",
      "<list>",
      "<menu>"
     ],
     "answer": "<select>"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cómo se conecta un label con un input?",
     "options": [
      "Con class",
      "Con for e id iguales",
      "Con name",
      "Con type"
     ],
     "answer": "Con for e id iguales"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué input type valida formato de correo?",
     "options": [
      "text",
      "email",
      "mail",
      "correo"
     ],
     "answer": "email"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace type='submit' en un botón?",
     "options": [
      "Limpia el formulario",
      "Envía el formulario",
      "Cancela",
      "Recarga la página"
     ],
     "answer": "Envía el formulario"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué etiqueta se usa para texto multilinea?",
     "options": [
      "<input type='text'>",
      "<textarea>",
      "<multiline>",
      "<text>"
     ],
     "answer": "<textarea>"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué es placeholder?",
     "options": [
      "El nombre del campo",
      "Texto guía dentro del campo",
      "El valor enviado",
      "Un label invisible"
     ],
     "answer": "Texto guía dentro del campo"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cada opción de un select se crea con?",
     "options": [
      "<li>",
      "<option>",
      "<item>",
      "<choice>"
     ],
     "answer": "<option>"
    }
   ]
  },
  {
   "title": "HTML Semántico: Dando Significado a la Estructura",
   "lesson": [
    {
     "title": "¿Por qué HTML Semántico?",
     "dialogo": "<p>Hasta ahora hemos usado <code>&lt;div&gt;</code> para todo, pero eso es como organizar tu casa metiendo todo en cajas genéricas sin etiquetas. HTML5 nos trajo etiquetas <strong>semánticas</strong> que describen QUÉ es cada parte de tu página.</p>\n                <p>Google, los lectores de pantalla y otros programadores te lo agradecerán.</p>"
    },
    {
     "title": "Header, Main y Footer: La Estructura Básica",
     "dialogo": "<p>Toda página web moderna se divide en tres secciones principales: cabecera, contenido principal y pie de página.</p>\n                <p>Estas tres etiquetas forman el esqueleto semántico de cualquier sitio web.</p>",
     "codigo": "<header>\n    <h1>Mi Sitio Web</h1>\n    <nav>\n        <a href=\"/\">Inicio</a>\n        <a href=\"/servicios\">Servicios</a>\n    </nav>\n</header>\n<main>\n    <p>Contenido principal aquí.</p>\n</main>\n<footer>\n    <p>&copy; 2026 Mi Sitio</p>\n</footer>",
     "tourSteps": [
      {
       "text": "<code>&lt;header&gt;</code> contiene el logo, título y navegación principal. No confundir con <code>&lt;head&gt;</code>.",
       "line": 1
      },
      {
       "text": "<code>&lt;main&gt;</code> debe haber SOLO UNO por página. Contiene el contenido único y central.",
       "line": 7
      },
      {
       "text": "<code>&lt;footer&gt;</code> contiene información de cierre: copyright, enlaces de contacto, etc.",
       "line": 10
      }
     ]
    },
    {
     "title": "Article y Section: Organizando Contenido",
     "dialogo": "<p>Dentro del <code>&lt;main&gt;</code>, podemos usar <code>&lt;article&gt;</code> para contenido independiente (un post, un producto, una noticia) y <code>&lt;section&gt;</code> para agrupar contenido relacionado.</p>",
     "codigo": "<main>\n    <article>\n        <h2>Noticia del Día</h2>\n        <p>Contenido de la noticia...</p>\n    </article>\n    <article>\n        <h2>Otra Noticia</h2>\n        <p>Más contenido...</p>\n    </article>\n</main>\n\n<section>\n    <h2>Servicios</h2>\n    <p>Descripción de servicios.</p>\n</section>",
     "tourSteps": [
      {
       "text": "<code>&lt;article&gt;</code> es contenido que tiene sentido por sí solo. Puede ser compartido, sindicado o reutilizado.",
       "line": 2
      },
      {
       "text": "<code>&lt;section&gt;</code> agrupa contenido temático. Siempre debe tener un encabezado dentro.",
       "line": 11
      }
     ]
    },
    {
     "title": "Aside y Figure: Contenido Complementario",
     "dialogo": "<p><code>&lt;aside&gt;</code> es para contenido relacionado pero no esencial: barras laterales, publicidad, widgets. <code>&lt;figure&gt;</code> es para contenido multimedia con su descripción.</p>",
     "codigo": "<aside>\n    <h3>Artículos Relacionados</h3>\n    <ul>\n        <li><a href=\"#\">Tutorial CSS</a></li>\n        <li><a href=\"#\">Guía JavaScript</a></li>\n    </ul>\n</aside>\n\n<figure>\n    <img src=\"grafico.png\" alt=\"Gráfico de ventas 2026\">\n    <figcaption>Figura 1: Ventas trimestrales 2026</figcaption>\n</figure>",
     "tourSteps": [
      {
       "text": "<code>&lt;aside&gt;</code> es contenido tangencial. Los lectores de pantalla pueden saltárselo si el usuario quiere.",
       "line": 1
      },
      {
       "text": "<code>&lt;figure&gt;</code> + <code>&lt;figcaption&gt;</code> juntos crean una imagen con su descripción. Mejor SEO y accesibilidad.",
       "line": 8
      }
     ]
    },
    {
     "title": "Misión Cumplida (Fin del Nivel 6)",
     "dialogo": "<p>¡Excelente! Ahora tu HTML tiene significado real. Las etiquetas semánticas son la base de la web moderna y accesible.</p>\n                <p>Google posicionará mejor tus páginas y las personas con discapacidad visual podrán navegarlas fácilmente.</p>"
    }
   ],
   "quiz": [
    {
     "type": "multiple-choice",
     "question": "¿Cuántas etiquetas <main> debe tener una página?",
     "options": [
      "2",
      "3",
      "Solo 1",
      "Ilimitadas"
     ],
     "answer": "Solo 1"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué etiqueta se usa para la navegación principal?",
     "options": [
      "<nav>",
      "<menu>",
      "<navbar>",
      "<links>"
     ],
     "answer": "<nav>"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cuál es la diferencia entre <article> y <section>?",
     "options": [
      "No hay diferencia",
      "<article> es contenido independiente",
      "<section> es más importante",
      "<article> solo es para blogs"
     ],
     "answer": "<article> es contenido independiente"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué etiqueta contiene el logo y navegación?",
     "options": [
      "<footer>",
      "<main>",
      "<header>",
      "<nav>"
     ],
     "answer": "<header>"
    },
    {
     "type": "multiple-choice",
     "question": "¿Para qué sirve <aside>?",
     "options": [
      "Contenido principal",
      "Contenido complementario lateral",
      "El pie de página",
      "Un formulario"
     ],
     "answer": "Contenido complementario lateral"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué etiqueta se usa para imágenes con descripción?",
     "options": [
      "<img>",
      "<figure>",
      "<picture>",
      "<div>"
     ],
     "answer": "<figure>"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué va dentro de <footer>?",
     "options": [
      "El título",
      "Copyright y enlaces de contacto",
      "Solo imágenes",
      "Formularios"
     ],
     "answer": "Copyright y enlaces de contacto"
    },
    {
     "type": "multiple-choice",
     "question": "¿HTML semántico ayuda al SEO?",
     "options": [
      "No, da igual",
      "Sí, Google lo entiende mejor",
      "Solo en Chrome",
      "Solo con JavaScript"
     ],
     "answer": "Sí, Google lo entiende mejor"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cuál es la diferencia entre <head> y <header>?",
     "options": [
      "Son iguales",
      "<head> es invisible, <header> es visible",
      "<header> es invisible",
      "No existe <header>"
     ],
     "answer": "<head> es invisible, <header> es visible"
    },
    {
     "type": "multiple-choice",
     "question": "¿<section> siempre debe tener?",
     "options": [
      "Un <div>",
      "Un encabezado",
      "Una imagen",
      "Un formulario"
     ],
     "answer": "Un encabezado"
    }
   ]
  },
  {
   "title": "Introducción a CSS: Pintando tu Página",
   "lesson": [
    {
     "title": "¿Qué es CSS y cómo funciona?",
     "dialogo": "<p>Si HTML es el esqueleto, CSS (Cascading Style Sheets) es la piel, la ropa y el maquillaje de tu página web. CSS controla los colores, fuentes, tamaños, espaciados y la posición de cada elemento.</p>\n                <p>CSS funciona con un sistema de <strong>selectores</strong>: le dices A QUÉ elemento aplicar el estilo, y luego defines QUÉ estilo aplicar.</p>",
     "codigo": "selector {\n    propiedad: valor;\n    otra-propiedad: otro-valor;\n}",
     "tourSteps": [
      {
       "text": "El <code>selector</code> indica a qué elemento HTML se aplican los estilos. Puede ser una etiqueta, una clase o un ID.",
       "line": 1
      },
      {
       "text": "Las <code>propiedades</code> son las características que quieres cambiar: color, tamaño, posición, etc.",
       "line": 2
      },
      {
       "text": "Los <code>valores</code> son los datos específicos. Cada propiedad tiene sus valores válidos.",
       "line": 2
      }
     ]
    },
    {
     "title": "Tres Formas de Aplicar CSS",
     "dialogo": "<p>Hay tres formas de meter CSS en tu página. Cada una tiene sus ventajas y se usa en diferentes situaciones.</p>",
     "codigo": "<!-- 1. Inline (directo en el elemento) -->\n<p style=\"color: red;\">Texto rojo</p>\n\n<!-- 2. Internal (en el <head>) -->\n<style>\n    p { color: blue; }\n</style>\n\n<!-- 3. External (archivo separado - LA MEJOR) -->\n<link rel=\"stylesheet\" href=\"estilos.css\">",
     "tourSteps": [
      {
       "text": "<strong>Inline:</strong> Directo en el atributo <code>style</code>. Fácil pero desordenado. Evítalo salvo casos excepcionales.",
       "line": 2
      },
      {
       "text": "<strong>Internal:</strong> Dentro de una etiqueta <code>&lt;style&gt;</code> en el head. Útil para una sola página.",
       "line": 5
      },
      {
       "text": "<strong>External:</strong> Un archivo <code>.css</code> separado. Es LA MEJOR práctica. Reutilizable, organizado y cacheable.",
       "line": 10
      }
     ]
    },
    {
     "title": "Selectores Básicos: Etiqueta, Clase e ID",
     "dialogo": "<p>Los selectores son las instrucciones que le dicen a CSS QUÉ elementos estilizar. Los tres más importantes son:</p>",
     "codigo": "/* Selector de etiqueta */\np {\n    color: #a9b1d6;\n}\n\n/* Selector de clase */\n.destacado {\n    background: yellow;\n}\n\n/* Selector de ID */\n#header-principal {\n    font-size: 24px;\n}",
     "tourSteps": [
      {
       "text": "El selector de <strong>etiqueta</strong> (<code>p</code>) afecta TODOS los párrafos de la página.",
       "line": 2
      },
      {
       "text": "El selector de <strong>clase</strong> (<code>.destacado</code>) afecta solo los elementos con <code>class=\"destacado\"</code>. Puedes repetir clases.",
       "line": 7
      },
      {
       "text": "El selector de <strong>ID</strong> (<code>#header-principal</code>) afecta UN SOLO elemento con <code>id=\"header-principal\"</code>.",
       "line": 12
      }
     ]
    },
    {
     "title": "Colores en CSS: Hex, RGB y Nombres",
     "dialogo": "<p>CSS te ofrece varias formas de definir colores. Cada una tiene su uso ideal.</p>",
     "codigo": ".ejemplo {\n    color: red;              /* Nombre */\n    color: #7aa2f7;          /* Hexadecimal */\n    color: rgb(122, 162, 247); /* RGB */\n    color: rgba(122, 162, 247, 0.5); /* RGBA con transparencia */\n    background-color: #1a1b26;\n}",
     "tourSteps": [
      {
       "text": "<strong>Nombres:</strong> <code>red</code>, <code>blue</code>, etc. Solo hay ~140 nombres válidos.",
       "line": 2
      },
      {
       "text": "<strong>Hex:</strong> <code>#7aa2f7</code> es el formato más usado. Son 6 dígitos hexadecimales que representan Rojo, Verde y Azul.",
       "line": 3
      },
      {
       "text": "<strong>RGBA:</strong> Igual que RGB pero con un cuarto valor: la transparencia (0=invisible, 1=opaco).",
       "line": 5
      }
     ]
    },
    {
     "title": "Misión Cumplida (Fin del Nivel 7)",
     "dialogo": "<p>¡Has dado el primer paso en el mundo del CSS! Ya sabes qué es CSS, las tres formas de aplicarlo, los selectores básicos y los formatos de color.</p>\n                <p>Ahora tu HTML puede verse increíble. Sigamos explorando.</p>"
    }
   ],
   "quiz": [
    {
     "type": "multiple-choice",
     "question": "¿Qué significa CSS?",
     "options": [
      "Cascading Style Sheets",
      "Computer Style Sheets",
      "Creative Style System",
      "Colorful Style Sheets"
     ],
     "answer": "Cascading Style Sheets"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cuál es la mejor forma de aplicar CSS?",
     "options": [
      "Inline",
      "Internal",
      "External (archivo separado)",
      "No importa"
     ],
     "answer": "External (archivo separado)"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cómo se selecciona un elemento por clase?",
     "options": [
      "#clase",
      ".clase",
      "@clase",
      "*clase"
     ],
     "answer": ".clase"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cómo se selecciona un elemento por ID?",
     "options": [
      ".id",
      "#id",
      "@id",
      "$id"
     ],
     "answer": "#id"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué formato de color permite transparencia?",
     "options": [
      "Hex",
      "RGB",
      "RGBA",
      "Nombre"
     ],
     "answer": "RGBA"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cuántos elementos pueden tener el mismo ID?",
     "options": [
      "Ilimitados",
      "Solo 1",
      "Hasta 5",
      "Depende del navegador"
     ],
     "answer": "Solo 1"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué es un selector?",
     "options": [
      "Un color",
      "La instrucción que dice a qué aplicar estilos",
      "Una propiedad",
      "Un valor"
     ],
     "answer": "La instrucción que dice a qué aplicar estilos"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cuántas clases puede tener un elemento?",
     "options": [
      "Solo 1",
      "Hasta 3",
      "Ilimitadas",
      "Ninguna"
     ],
     "answer": "Ilimitadas"
    },
    {
     "type": "multiple-choice",
     "question": "¿#7aa2f7 es un color en formato?",
     "options": [
      "RGB",
      "Hexadecimal",
      "RGBA",
      "Nombre"
     ],
     "answer": "Hexadecimal"
    },
    {
     "type": "multiple-choice",
     "question": "¿Dónde se enlaza un CSS externo?",
     "options": [
      "En <body>",
      "En <head> con <link>",
      "En <footer>",
      "No se puede"
     ],
     "answer": "En <head> con <link>"
    }
   ]
  },
  {
   "title": "El Modelo de Caja (Box Model)",
   "lesson": [
    {
     "title": "Todo es una Caja en CSS",
     "dialogo": "<p>A los ojos de CSS, <strong>cada elemento HTML es una caja rectangular</strong>. No importa si es un botón redondeado o una imagen circular, internamente es un rectángulo.</p>\n                <p>Cada caja tiene cuatro capas que debes memorizar: <strong>Content → Padding → Border → Margin</strong>. Es como una caja de regalo: el contenido está dentro, el padding es el papel de seda, el border es la caja, y el margin es el espacio entre cajas.</p>"
    },
    {
     "title": "Content: El Contenido de la Caja",
     "dialogo": "<p>El <strong>content</strong> es el espacio donde vive tu contenido real: texto, imagen, etc. Se controla con <code>width</code> (ancho) y <code>height</code> (alto).</p>",
     "codigo": ".caja {\n    width: 300px;\n    height: 200px;\n    background-color: #24283b;\n}",
     "tourSteps": [
      {
       "text": "<code>width</code> define el ancho del contenido. Puede ser en píxeles (px), porcentaje (%), rem, etc.",
       "line": 2
      },
      {
       "text": "<code>height</code> define la alto. Si no lo pones, el navegador calcula el alto automáticamente según el contenido.",
       "line": 3
      }
     ]
    },
    {
     "title": "Padding: Espacio Interior",
     "dialogo": "<p>El <strong>padding</strong> es el espacio entre el contenido y el borde de la caja. Es como el acolchado interior de una caja de envío.</p>\n                <p>Puede tener valores individuales por lado o un valor para todos.</p>",
     "codigo": ".caja {\n    padding: 20px;           /* Todos los lados */\n    padding: 10px 20px;      /* Vertical, Horizontal */\n    padding: 10px 20px 15px 30px; /* Arriba, Derecha, Abajo, Izquierda */\n    padding-top: 10px;\n    padding-right: 20px;\n}",
     "tourSteps": [
      {
       "text": "<code>padding: 20px</code> aplica 20px de espacio en TODOS los lados.",
       "line": 2
      },
      {
       "text": "Con dos valores: el primero es vertical (arriba/abajo), el segundo horizontal (izquierda/derecha).",
       "line": 3
      },
      {
       "text": "Con cuatro valores van en orden horario: Arriba, Derecha, Abajo, Izquierda (recuerda: <strong>A-D-A-I</strong>).",
       "line": 4
      }
     ]
    },
    {
     "title": "Border y Margin: Borde y Exterior",
     "dialogo": "<p>El <strong>border</strong> es el borde visible de la caja. El <strong>margin</strong> es el espacio FUERA del borde, que separa esta caja de las demás.</p>",
     "codigo": ".caja {\n    border: 2px solid #7aa2f7;\n    border-radius: 10px;\n    margin: 20px;\n    margin: 10px auto; /* Centrar horizontalmente */\n}",
     "tourSteps": [
      {
       "text": "<code>border: 2px solid #7aa2f7</code> define grosor (2px), estilo (solid) y color.",
       "line": 2
      },
      {
       "text": "<code>border-radius</code> redondea las esquinas. 50% hace un círculo perfecto.",
       "line": 3
      },
      {
       "text": "<code>margin: 10px auto</code> es el truco clásico para centrar una caja horizontalmente.",
       "line": 5
      }
     ]
    },
    {
     "title": "box-sizing: El Cambio de Juego",
     "dialogo": "<p>Por defecto, cuando pones <code>width: 300px</code> y <code>padding: 20px</code>, la caja en realidad mide 340px (300 + 20 + 20). ¡Esto es confuso!</p>\n                <p><code>box-sizing: border-box</code> hace que el width incluya padding y border. Es la propiedad más usada de CSS.</p>",
     "codigo": "* {\n    box-sizing: border-box;\n}\n\n/* Ahora width: 300px incluye padding y border */\n.caja {\n    width: 300px;\n    padding: 20px;\n    border: 2px solid red;\n    /* Ancho real: 300px, no 344px */\n}",
     "tourSteps": [
      {
       "text": "<code>*</code> es el selector universal. Afecta TODOS los elementos.",
       "line": 1
      },
      {
       "text": "Con <code>border-box</code>, el width que pones ES el width final. El navegador resta padding y border internamente.",
       "line": 1
      },
      {
       "text": "Esta propiedad debería estar en TODOS tus proyectos. Es la primera línea que escribes siempre.",
       "line": 1
      }
     ]
    },
    {
     "title": "Misión Cumplida (Fin del Nivel 8)",
     "dialogo": "<p>¡Has dominado el Box Model! Este concepto es fundamental en CSS y la causa #1 de frustración de los principiantes.</p>\n                <p>Recuerda: Content → Padding → Border → Margin. Y siempre usa <code>box-sizing: border-box</code>.</p>"
    }
   ],
   "quiz": [
    {
     "type": "multiple-choice",
     "question": "¿Cuál es el orden correcto del Box Model?",
     "options": [
      "Margin, Border, Padding, Content",
      "Content, Padding, Border, Margin",
      "Padding, Content, Border, Margin",
      "Border, Margin, Content, Padding"
     ],
     "answer": "Content, Padding, Border, Margin"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué es padding?",
     "options": [
      "Espacio fuera del borde",
      "Espacio entre contenido y borde",
      "El borde mismo",
      "El contenido"
     ],
     "answer": "Espacio entre contenido y borde"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué es margin?",
     "options": [
      "Espacio dentro del borde",
      "El contenido",
      "Espacio fuera del borde",
      "El padding"
     ],
     "answer": "Espacio fuera del borde"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace box-sizing: border-box?",
     "options": [
      "Agrega un borde",
      "El width incluye padding y border",
      "Hace la caja más grande",
      "Elimina el margin"
     ],
     "answer": "El width incluye padding y border"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cómo se centra una caja con margin?",
     "options": [
      "margin: auto",
      "margin: 10px auto",
      "margin: center",
      "margin: 0"
     ],
     "answer": "margin: 10px auto"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace border-radius: 50%?",
     "options": [
      "Hace un círculo",
      "Agrega borde",
      "Redondea ligeramente",
      "Elimina el borde"
     ],
     "answer": "Hace un círculo"
    },
    {
     "type": "multiple-choice",
     "question": "¿En qué orden van los 4 valores de padding?",
     "options": [
      "Izquierda, Arriba, Derecha, Abajo",
      "Arriba, Derecha, Abajo, Izquierda",
      "Abajo, Arriba, Izquierda, Derecha",
      "Derecha, Izquierda, Arriba, Abajo"
     ],
     "answer": "Arriba, Derecha, Abajo, Izquierda"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué selector afecta TODOS los elementos?",
     "options": [
      "#",
      ".",
      "*",
      "body"
     ],
     "answer": "*"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cuánto mide una caja con width: 300px, padding: 20px SIN border-box?",
     "options": [
      "300px",
      "320px",
      "340px",
      "360px"
     ],
     "answer": "340px"
    },
    {
     "type": "multiple-choice",
     "question": "¿border: 2px solid red define qué?",
     "options": [
      "Solo el color",
      "Grosor, estilo y color",
      "Solo el grosor",
      "Solo el estilo"
     ],
     "answer": "Grosor, estilo y color"
    }
   ]
  },
  {
   "title": "CSS Layout con Flexbox",
   "lesson": [
    {
     "title": "¿Qué es Flexbox y por qué lo necesitas?",
     "dialogo": "<p>Antes de Flexbox, alinear elementos horizontalmente en CSS era una pesadilla. Los programadores usaban trucos horribles como <code>float</code> y <code>clearfix</code>.</p>\n                <p><strong>Flexbox</strong> (Flexible Box Layout) llegó para salvarnos. Es un sistema de diseño unidimensional que te permite alinear, distribuir y ordenar elementos con facilidad.</p>"
    },
    {
     "title": "Activando Flexbox: display: flex",
     "dialogo": "<p>Para usar Flexbox, solo necesitas poner <code>display: flex</code> en el contenedor padre. Automáticamente, los hijos se convierten en <strong>flex items</strong> y se alinean en fila.</p>",
     "codigo": ".contenedor {\n    display: flex;\n    background: #24283b;\n    padding: 20px;\n}\n\n.item {\n    background: #7aa2f7;\n    padding: 20px;\n    margin: 5px;\n}",
     "tourSteps": [
      {
       "text": "<code>display: flex</code> activa Flexbox en el contenedor. Los hijos inmediatos se convierten en flex items.",
       "line": 2
      },
      {
       "text": "Por defecto, los flex items se alinean en <strong>fila horizontal</strong> (fila de izquierda a derecha).",
       "line": 1
      },
      {
       "text": "Los items no se estiran verticalmente por defecto. Toman solo el espacio que necesitan.",
       "line": 7
      }
     ]
    },
    {
     "title": "justify-content: Alineación Horizontal",
     "dialogo": "<p><code>justify-content</code> controla cómo se distribuyen los items a lo largo del <strong>eje principal</strong> (horizontal por defecto).</p>",
     "codigo": ".contenedor {\n    display: flex;\n    justify-content: flex-start;    /* Izquierda (default) */\n    justify-content: center;        /* Centro */\n    justify-content: flex-end;      /* Derecha */\n    justify-content: space-between; /* Espacio entre items */\n    justify-content: space-around;  /* Espacio alrededor */\n}",
     "tourSteps": [
      {
       "text": "<code>flex-start</code> pega todo a la izquierda. Es el valor por defecto.",
       "line": 3
      },
      {
       "text": "<code>center</code> centra los items. EL TRUCO MÁS USADO EN CSS para centrar horizontalmente.",
       "line": 4
      },
      {
       "text": "<code>space-between</code> pone el primero al inicio, el último al final, y espacio igual entre medias.",
       "line": 6
      }
     ]
    },
    {
     "title": "align-items: Alineación Vertical",
     "dialogo": "<p><code>align-items</code> controla la alineación en el <strong>eje secundario</strong> (vertical por defecto). Juntos con justify-content, son el dúo dinámico de Flexbox.</p>",
     "codigo": ".contenedor {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    height: 100vh;\n}",
     "tourSteps": [
      {
       "text": "La combinación <code>justify-content: center</code> + <code>align-items: center</code> centra un elemento PERFECTAMENTE en la pantalla.",
       "line": 3
      },
      {
       "text": "<code>height: 100vh</code> hace que el contenedor ocupe el 100% de la altura de la pantalla (Viewport Height).",
       "line": 5
      }
     ]
    },
    {
     "title": "flex-direction y gap",
     "dialogo": "<p><code>flex-direction</code> cambia la dirección del eje principal. <code>gap</code> agrega espacio entre items sin usar margin.</p>",
     "codigo": ".contenedor {\n    display: flex;\n    flex-direction: column;     /* Vertical en vez de horizontal */\n    gap: 20px;                  /* Espacio entre items */\n    flex-wrap: wrap;            /* Permitir salto de línea */\n}",
     "tourSteps": [
      {
       "text": "<code>flex-direction: column</code> pone los items en columna vertical en vez de fila horizontal.",
       "line": 3
      },
      {
       "text": "<code>gap: 20px</code> agrega 20px de espacio entre cada item. Mucho más limpio que usar margin.",
       "line": 4
      },
      {
       "text": "<code>flex-wrap: wrap</code> permite que los items salten a la siguiente línea si no caben.",
       "line": 5
      }
     ]
    },
    {
     "title": "Misión Cumplida (Fin del Nivel 9)",
     "dialogo": "<p>¡Flexbox es tu nueva mejor amiga! Con display flex, justify-content y align-items puedes crear casi cualquier layout.</p>\n                <p>Practica combinando estas propiedades y verás cómo las páginas cobran vida.</p>"
    }
   ],
   "quiz": [
    {
     "type": "multiple-choice",
     "question": "¿Qué propiedad activa Flexbox?",
     "options": [
      "flex: true",
      "display: flex",
      "flexbox: on",
      "flex-direction: row"
     ],
     "answer": "display: flex"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué dirección es la predeterminada en Flexbox?",
     "options": [
      "Columna",
      "Fila horizontal",
      "Diagonal",
      "Grid"
     ],
     "answer": "Fila horizontal"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cómo se centra horizontalmente con Flexbox?",
     "options": [
      "align-items: center",
      "justify-content: center",
      "text-align: center",
      "margin: auto"
     ],
     "answer": "justify-content: center"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace align-items: center?",
     "options": [
      "Centra horizontalmente",
      "Centra verticalmente",
      "Centra ambos ejes",
      "Nada"
     ],
     "answer": "Centra verticalmente"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué propiedad cambia el eje principal a vertical?",
     "options": [
      "align-items",
      "flex-direction: column",
      "justify-content: column",
      "flex: column"
     ],
     "answer": "flex-direction: column"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace space-between?",
     "options": [
      "Espacio igual por todos lados",
      "Primero al inicio, último al final, espacio entre",
      "Todo junto",
      "Centra los items"
     ],
     "answer": "Primero al inicio, último al final, espacio entre"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace gap en Flexbox?",
     "options": [
      "Agrega borde",
      "Espacio entre items",
      "Cambia el color",
      "Alinea los items"
     ],
     "answer": "Espacio entre items"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cómo se centra PERFECTAMENTE un elemento?",
     "options": [
      "Solo justify-content: center",
      "justify-content: center + align-items: center",
      "Solo align-items: center",
      "margin: auto"
     ],
     "answer": "justify-content: center + align-items: center"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace flex-wrap: wrap?",
     "options": [
      "Elimina items",
      "Permite salto de línea",
      "Centra todo",
      "Hace items verticales"
     ],
     "answer": "Permite salto de línea"
    },
    {
     "type": "multiple-choice",
     "question": "¿100vh significa?",
     "options": [
      "100 píxeles",
      "100% del ancho",
      "100% de la altura de la pantalla",
      "100% del viewport"
     ],
     "answer": "100% de la altura de la pantalla"
    }
   ]
  },
  {
   "title": "CSS Grid Layout: Diseño en Dos Dimensiones",
   "lesson": [
    {
     "title": "Flexbox vs Grid: ¿Cuál usar?",
     "dialogo": "<p>Si Flexbox es unidimensional (fila O columna), <strong>CSS Grid</strong> es bidimensional (filas Y columnas al mismo tiempo).</p>\n                <p>Usa Flexbox para componentes pequeños (barras de navegación, botones). Usa Grid para layouts de página completa (dashboard, galería de fotos).</p>"
    },
    {
     "title": "Creando una Grid Básica",
     "dialogo": "<p>Con <code>display: grid</code> activas el sistema Grid. Luego defines las columnas con <code>grid-template-columns</code>.</p>",
     "codigo": ".grid-container {\n    display: grid;\n    grid-template-columns: 1fr 1fr 1fr;\n    gap: 20px;\n    padding: 20px;\n}",
     "tourSteps": [
      {
       "text": "<code>display: grid</code> activa CSS Grid en el contenedor.",
       "line": 2
      },
      {
       "text": "<code>grid-template-columns: 1fr 1fr 1fr</code> crea 3 columnas iguales. <code>1fr</code> es '1 fracción' del espacio disponible.",
       "line": 3
      },
      {
       "text": "<code>gap: 20px</code> agrega espacio entre celdas. Funciona igual que en Flexbox.",
       "line": 4
      }
     ]
    },
    {
     "title": "Tamaños de Columna: fr, px, %, repeat()",
     "dialogo": "<p>Las columnas pueden tener diferentes tamaños y unidades. La función <code>repeat()</code> hace el código más limpio.</p>",
     "codigo": "/* Tres columnas iguales */\ngrid-template-columns: 1fr 1fr 1fr;\n\n/* Con repeat() */\ngrid-template-columns: repeat(3, 1fr);\n\n/* Diferentes tamaños */\ngrid-template-columns: 200px 1fr 2fr;\n\n/* Responsive automático */\ngrid-template-columns: repeat(auto-fit, minmax(250px, 1fr));",
     "tourSteps": [
      {
       "text": "<code>repeat(3, 1fr)</code> es lo mismo que <code>1fr 1fr 1fr</code> pero más limpio.",
       "line": 4
      },
      {
       "text": "<code>200px 1fr 2fr</code>: primera columna fija de 200px, la segunda toma 1 parte, la tercera toma 2 partes.",
       "line": 7
      },
      {
       "text": "<code>auto-fit</code> + <code>minmax()</code> crea columnas responsive automáticas. ES MÁGICO para galerías.",
       "line": 10
      }
     ]
    },
    {
     "title": "grid-template-rows y Áreas",
     "dialogo": "<p>Además de columnas, puedes definir filas. Y con <code>grid-template-areas</code> puedes crear layouts con nombres legibles.</p>",
     "codigo": ".layout {\n    display: grid;\n    grid-template-areas:\n        \"header header header\"\n        \"sidebar main aside\"\n        \"footer footer footer\";\n    grid-template-rows: auto 1fr auto;\n    min-height: 100vh;\n}\n.header { grid-area: header; }\n.sidebar { grid-area: sidebar; }\n.main { grid-area: main; }\n.aside { grid-area: aside; }\n.footer { grid-area: footer; }",
     "tourSteps": [
      {
       "text": "<code>grid-template-areas</code> te permite nombrar las áreas de tu layout con texto legible.",
       "line": 3
      },
      {
       "text": "<code>\"header header header\"</code> significa que el header ocupa las 3 columnas de la primera fila.",
       "line": 4
      },
      {
       "text": "<code>grid-area: header</code> asigna un elemento al área llamada 'header'.",
       "line": 10
      }
     ]
    },
    {
     "title": "Misión Cumplida (Fin del Nivel 10)",
     "dialogo": "<p>¡CSS Grid es increíblemente poderoso! Con grid-template-columns, repeat(), y grid-template-areas puedes crear cualquier layout imaginable.</p>\n                <p>La combinación de Flexbox para componentes y Grid para layouts es la técnica moderna de diseño web.</p>"
    }
   ],
   "quiz": [
    {
     "type": "multiple-choice",
     "question": "¿Qué propiedad activa CSS Grid?",
     "options": [
      "grid: true",
      "display: grid",
      "grid-template: on",
      "flex: grid"
     ],
     "answer": "display: grid"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué significa 1fr?",
     "options": [
      "1 píxel",
      "1 fracción del espacio disponible",
      "1 fila",
      "1 fuente"
     ],
     "answer": "1 fracción del espacio disponible"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cuál es la diferencia principal entre Flexbox y Grid?",
     "options": [
      "No hay diferencia",
      "Flexbox es 1D, Grid es 2D",
      "Grid es más antiguo",
      "Flexbox es mejor"
     ],
     "answer": "Flexbox es 1D, Grid es 2D"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace repeat(3, 1fr)?",
     "options": [
      "Crea 3 filas",
      "Crea 3 columnas iguales",
      "Repite el contenido 3 veces",
      "Agrega 3 gaps"
     ],
     "answer": "Crea 3 columnas iguales"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace grid-template-areas?",
     "options": [
      "Define tamaños de fila",
      "Permite nombrar áreas del layout",
      "Crea columnas automáticas",
      "Agrega espacio"
     ],
     "answer": "Permite nombrar áreas del layout"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cuándo usar Grid vs Flexbox?",
     "options": [
      "Siempre Grid",
      "Siempre Flexbox",
      "Grid para layouts, Flexbox para componentes",
      "Da igual"
     ],
     "answer": "Grid para layouts, Flexbox para componentes"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace auto-fit con minmax()?",
     "options": [
      "Fija el tamaño",
      "Crea columnas responsive automáticas",
      "Elimina columnas",
      "Centra las celdas"
     ],
     "answer": "Crea columnas responsive automáticas"
    },
    {
     "type": "multiple-choice",
     "question": "grid-template-columns: 200px 1fr 2fr ¿qué significa?",
     "options": [
      "3 columnas iguales",
      "Primera 200px, segunda 1/3, tercera 2/3",
      "Solo 200px total",
      "3 filas de 200px"
     ],
     "answer": "Primera 200px, segunda 1/3, tercera 2/3"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cómo se asigna un elemento a un área de grid?",
     "options": [
      "Con class",
      "Con grid-area",
      "Con id",
      "Con display"
     ],
     "answer": "Con grid-area"
    },
    {
     "type": "multiple-choice",
     "question": "¿gap funciona tanto en Flexbox como en Grid?",
     "options": [
      "Solo en Grid",
      "Solo en Flexbox",
      "Sí, en ambos",
      "En ninguno"
     ],
     "answer": "Sí, en ambos"
    }
   ]
  },
  {
   "title": "Responsive Design y Media Queries",
   "lesson": [
    {
     "title": "¿Qué es Diseño Responsive?",
     "dialogo": "<p>Tu página debe verse bien en TODO: computadoras de escritorio, tablets, celulares, smart TVs. El <strong>diseño responsive</strong> hace que tu web se adapte automáticamente al tamaño de la pantalla.</p>\n                <p>El truco está en la etiqueta <code>viewport</code> del head y las <strong>media queries</strong> de CSS.</p>",
     "codigo": "<!-- ESTO ES OBLIGATORIO en el <head> -->\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">",
     "tourSteps": [
      {
       "text": "Sin esta etiqueta <code>meta viewport</code>, los móviles mostrarán tu página como si fuera una pantalla de escritorio, miniaturizada y diminuta.",
       "line": 2
      },
      {
       "text": "<code>width=device-width</code> le dice al navegador: 'usa el ancho real del dispositivo como referencia'.",
       "line": 2
      }
     ]
    },
    {
     "title": "Media Queries: CSS Condicional",
     "dialogo": "<p>Las media queries son como <code>if</code> en CSS: \"SI la pantalla es menor a 768px, aplica estos estilos\".</p>\n                <p>El enfoque moderno es <strong>mobile-first</strong>: escribes CSS para móvil primero, luego usas media queries para pantallas más grandes.</p>",
     "codigo": "/* Estilos base (móvil) */\n.container {\n    padding: 10px;\n    font-size: 14px;\n}\n\n/* Tablet (768px o más) */\n@media (min-width: 768px) {\n    .container {\n        padding: 20px;\n        font-size: 16px;\n    }\n}\n\n/* Desktop (1024px o más) */\n@media (min-width: 1024px) {\n    .container {\n        padding: 40px;\n        max-width: 1200px;\n        margin: 0 auto;\n    }\n}",
     "tourSteps": [
      {
       "text": "Los estilos FUERA del <code>@media</code> son para móvil. Es el enfoque <strong>mobile-first</strong>.",
       "line": 2
      },
      {
       "text": "<code>@media (min-width: 768px)</code> significa: 'solo aplica esto si la pantalla mide 768px o más de ancho'.",
       "line": 7
      },
      {
       "text": "768px es el punto de quiebre típico para tablets. 1024px para escritorio.",
       "line": 13
      }
     ]
    },
    {
     "title": "Unidades Responsive: rem, em, vw, vh, %",
     "dialogo": "<p>Los píxeles (px) son fijos y no se adaptan. Para diseño responsive, usa unidades relativas:</p>\n                <ul class=\"ml-5 mt-2 space-y-2 list-disc\">\n                    <li><code>%</code> - Porcentaje del contenedor padre</li>\n                    <li><code>rem</code> - Relativo al tamaño de fuente raíz (16px default)</li>\n                    <li><code>vw</code> - 1% del ancho de la pantalla</li>\n                    <li><code>vh</code> - 1% del alto de la pantalla</li>\n                </ul>",
     "codigo": ".hero {\n    width: 100%;              /* Ancho completo del padre */\n    height: 100vh;            /* Alto completo de la pantalla */\n    font-size: 2rem;          /* 2 × 16px = 32px */\n    padding: 5vw;             /* 5% del ancho de pantalla */\n    max-width: 1200px;        /* Máximo absoluto */\n}",
     "tourSteps": [
      {
       "text": "<code>rem</code> es la unidad más usada para tamaños. Se basa en el font-size del <code>html</code> (default 16px).",
       "line": 4
      },
      {
       "text": "<code>vw</code> y <code>vh</code> son porcentajes del viewport. <code>100vw</code> = ancho total de la pantalla.",
       "line": 5
      },
      {
       "text": "<code>max-width</code> previene que tu contenido se estire demasiado en pantallas ultra anchas.",
       "line": 6
      }
     ]
    },
    {
     "title": "Misión Cumplida (Fin del Nivel 11)",
     "dialogo": "<p>¡Tu web ahora puede verse bien en cualquier dispositivo! Las media queries y las unidades relativas son la base del diseño responsive moderno.</p>\n                <p>Recuerda: siempre piensa mobile-first.</p>"
    }
   ],
   "quiz": [
    {
     "type": "multiple-choice",
     "question": "¿Qué es diseño responsive?",
     "options": [
      "Web que solo funciona en PC",
      "Web que se adapta a cualquier pantalla",
      "Web con muchas animaciones",
      "Web rápida"
     ],
     "answer": "Web que se adapta a cualquier pantalla"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué es una media query?",
     "options": [
      "Un tipo de JavaScript",
      "CSS condicional según el tamaño de pantalla",
      "Una base de datos",
      "Un framework"
     ],
     "answer": "CSS condicional según el tamaño de pantalla"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué significa mobile-first?",
     "options": [
      "Solo hacer webs para móvil",
      "Escribir CSS para móvil primero, luego expandir",
      "Ignorar el escritorio",
      "Hacer la web lenta"
     ],
     "answer": "Escribir CSS para móvil primero, luego expandir"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué unidad es relativa al font-size raíz?",
     "options": [
      "px",
      "rem",
      "pt",
      "cm"
     ],
     "answer": "rem"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace width=device-width en meta viewport?",
     "options": [
      "Fija el ancho",
      "Usa el ancho real del dispositivo",
      "Hace la web más ancha",
      "Nada"
     ],
     "answer": "Usa el ancho real del dispositivo"
    },
    {
     "type": "multiple-choice",
     "question": "¿100vh significa?",
     "options": [
      "100 píxeles",
      "100% del ancho",
      "100% del alto de la pantalla",
      "100 fuentes"
     ],
     "answer": "100% del alto de la pantalla"
    },
    {
     "type": "multiple-choice",
     "question": "@media (min-width: 768px) ¿cuándo se aplica?",
     "options": [
      "Siempre",
      "Si la pantalla mide 768px o más",
      "Solo en móviles",
      "Solo en tablets"
     ],
     "answer": "Si la pantalla mide 768px o más"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cuál NO es una unidad responsive?",
     "options": [
      "%",
      "rem",
      "px",
      "vw"
     ],
     "answer": "px"
    },
    {
     "type": "multiple-choice",
     "question": "¿Para qué sirve max-width?",
     "options": [
      "Para fijar el ancho mínimo",
      "Para limitar el ancho máximo",
      "Para centrar",
      "Para ocultar"
     ],
     "answer": "Para limitar el ancho máximo"
    },
    {
     "type": "multiple-choice",
     "question": "¿2rem equivale a cuántos píxeles (default)?",
     "options": [
      "16px",
      "32px",
      "2px",
      "20px"
     ],
     "answer": "32px"
    }
   ]
  },
  {
   "title": "Tailwind CSS: El Framework de Utilidades",
   "lesson": [
    {
     "title": "¿Qué es Tailwind CSS?",
     "dialogo": "<p>Tailwind CSS es un framework de CSS basado en <strong>utilidades</strong>. En vez de escribir CSS desde cero, usas clases predefinidas directamente en tu HTML.</p>\n                <p>Es como tener una caja de herramientas donde cada clase hace UNA cosa específica: <code>text-center</code> centra texto, <code>p-4</code> agrega padding, <code>bg-blue-500</code> pone fondo azul.</p>",
     "codigo": "<div class=\"bg-blue-500 text-white p-4 rounded-lg shadow-md\">\n    <h2 class=\"text-2xl font-bold mb-2\">Título</h2>\n    <p class=\"text-sm opacity-75\">Descripción</p>\n</div>",
     "tourSteps": [
      {
       "text": "<code>bg-blue-500</code> pone un fondo azul. El número 500 indica la intensidad (500 = medio).",
       "line": 1
      },
      {
       "text": "<code>p-4</code> agrega padding. En Tailwind, 1 unidad = 0.25rem (4px). Así que p-4 = 16px.",
       "line": 1
      },
      {
       "text": "<code>rounded-lg</code> redondea las esquinas. <code>shadow-md</code> agrega una sombra mediana.",
       "line": 1
      }
     ]
    },
    {
     "title": "Espaciado: p, m, gap en Tailwind",
     "dialogo": "<p>Tailwind usa un sistema de espaciado basado en múltiplos de 0.25rem (4px).</p>\n                <ul class=\"ml-5 mt-2 space-y-1 list-disc\">\n                    <li><code>p-1</code> = 4px, <code>p-2</code> = 8px, <code>p-4</code> = 16px, <code>p-8</code> = 32px</li>\n                    <li><code>m-4</code> = margin de 16px</li>\n                    <li><code>px-4</code> = padding horizontal, <code>py-4</code> = padding vertical</li>\n                    <li><code>mt-4</code> = margin-top, <code>mb-4</code> = margin-bottom</li>\n                </ul>",
     "codigo": "<div class=\"p-4 m-2\">\n    <!-- p-4 = padding 16px, m-2 = margin 8px -->\n</div>\n<div class=\"px-8 py-4\">\n    <!-- px-8 = padding horizontal 32px -->\n</div>\n<div class=\"mt-6 mb-4 ml-auto mr-0\">\n    <!-- Direcciones específicas -->\n</div>",
     "tourSteps": [
      {
       "text": "<code>p-4</code> = 16px de padding en todos los lados. La escala va de 0 a 96.",
       "line": 1
      },
      {
       "text": "<code>px-8</code> = padding solo horizontal (eje X). <code>py-4</code> = padding solo vertical (eje Y).",
       "line": 4
      },
      {
       "text": "<code>ml-auto</code> empuja el elemento a la derecha. Es el equivalente a <code>margin-left: auto</code>.",
       "line": 7
      }
     ]
    },
    {
     "title": "Colores y Tipografía en Tailwind",
     "dialogo": "<p>Tailwind tiene una paleta de colores completa y clases de tipografía listas para usar.</p>",
     "codigo": "<h1 class=\"text-3xl font-bold text-gray-900 dark:text-white\">\n    Título Principal\n</h1>\n<p class=\"text-base text-gray-600 leading-relaxed\">\n    Párrafo de contenido con espaciado cómodo.\n</p>\n<span class=\"text-blue-500 hover:text-blue-700 cursor-pointer\">\n    Enlace azul\n</span>",
     "tourSteps": [
      {
       "text": "<code>text-3xl</code> = tamaño de fuente grande. La escala va: xs, sm, base, lg, xl, 2xl, 3xl, etc.",
       "line": 1
      },
      {
       "text": "<code>dark:text-white</code> cambia el color SOLO en modo oscuro. Tailwind soporta temas oscuros nativamente.",
       "line": 1
      },
      {
       "text": "<code>hover:text-blue-700</code> cambia el color al pasar el mouse. Los estados se usan como prefijos.",
       "line": 6
      }
     ]
    },
    {
     "title": "Misión Cumplida (Fin del Nivel 12)",
     "dialogo": "<p>¡Tailwind CSS cambia la forma de trabajar! Ya no necesitas archivos CSS enormes. Todo se hace con clases directamente en el HTML.</p>\n                <p>Es rápido, consistente y muy productivo una vez que aprendes las utilidades.</p>"
    }
   ],
   "quiz": [
    {
     "type": "multiple-choice",
     "question": "¿Qué es Tailwind CSS?",
     "options": [
      "Un lenguaje de programación",
      "Un framework de utilidades CSS",
      "Un editor de código",
      "Un navegador"
     ],
     "answer": "Un framework de utilidades CSS"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cuántos píxeles es p-4 en Tailwind?",
     "options": [
      "4px",
      "8px",
      "16px",
      "32px"
     ],
     "answer": "16px"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace text-center?",
     "options": [
      "Cambia el color",
      "Centra el texto",
      "Agranda el texto",
      "Cambia la fuente"
     ],
     "answer": "Centra el texto"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace bg-blue-500?",
     "options": [
      "Texto azul",
      "Fondo azul",
      "Borde azul",
      "Sombra azul"
     ],
     "answer": "Fondo azul"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué significa px-4 en Tailwind?",
     "options": [
      "4 píxeles totales",
      "Padding horizontal de 16px",
      "Padding vertical de 4px",
      "Margen horizontal"
     ],
     "answer": "Padding horizontal de 16px"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace rounded-lg?",
     "options": [
      "Agrega borde",
      "Redondea las esquinas",
      "Agrega sombra",
      "Hace el texto curvo"
     ],
     "answer": "Redondea las esquinas"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace hover:text-blue-700?",
     "options": [
      "Siempre azul",
      "Azul al pasar el mouse",
      "Azul en móvil",
      "Azul oscuro"
     ],
     "answer": "Azul al pasar el mouse"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace dark:text-white?",
     "options": [
      "Texto blanco siempre",
      "Texto blanco en modo oscuro",
      "Fondo blanco",
      "Texto invisible"
     ],
     "answer": "Texto blanco en modo oscuro"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cuánto es 1 unidad de espaciado en Tailwind?",
     "options": [
      "1px",
      "4px (0.25rem)",
      "8px",
      "16px"
     ],
     "answer": "4px (0.25rem)"
    },
    {
     "type": "multiple-choice",
     "question": "¿ml-auto hace qué?",
     "options": [
      "Margen izquierdo automático (empuja a la derecha)",
      "Margen total automático",
      "Margen izquierdo de 0",
      "Nada"
     ],
     "answer": "Margen izquierdo automático (empuja a la derecha)"
    }
   ]
  },
  {
   "title": "Tailwind Layout: Flexbox y Grid con Utilidades",
   "lesson": [
    {
     "title": "Flexbox con Clases de Tailwind",
     "dialogo": "<p>Tailwind convierte todas las propiedades de Flexbox en clases cortas. Ya no necesitas escribir CSS para layouts flex.</p>",
     "codigo": "<div class=\"flex items-center justify-between gap-4 p-6\">\n    <div class=\"flex-shrink-0\">\n        <img class=\"w-12 h-12 rounded-full\" src=\"avatar.jpg\">\n    </div>\n    <div class=\"flex-grow\">\n        <h3 class=\"font-bold\">Usuario</h3>\n        <p class=\"text-sm text-gray-400\">En línea</p>\n    </div>\n</div>",
     "tourSteps": [
      {
       "text": "<code>flex</code> = display: flex. <code>items-center</code> = align-items: center. <code>justify-between</code> = justify-content: space-between.",
       "line": 1
      },
      {
       "text": "<code>flex-shrink-0</code> impide que el avatar se encoja cuando no hay espacio.",
       "line": 2
      },
      {
       "text": "<code>flex-grow</code> hace que este div ocupe TODO el espacio sobrante.",
       "line": 5
      }
     ]
    },
    {
     "title": "Grid con Clases de Tailwind",
     "dialogo": "<p>Igual que Flexbox, Grid tiene sus propias clases en Tailwind.</p>",
     "codigo": "<div class=\"grid grid-cols-3 gap-6 p-8\">\n    <div class=\"bg-gray-800 p-4 rounded\">Item 1</div>\n    <div class=\"bg-gray-800 p-4 rounded\">Item 2</div>\n    <div class=\"bg-gray-800 p-4 rounded\">Item 3</div>\n    <div class=\"col-span-2 bg-gray-800 p-4 rounded\">Item 4 (2 columnas)</div>\n    <div class=\"bg-gray-800 p-4 rounded\">Item 5</div>\n</div>",
     "tourSteps": [
      {
       "text": "<code>grid</code> = display: grid. <code>grid-cols-3</code> = 3 columnas iguales con 1fr.",
       "line": 1
      },
      {
       "text": "<code>col-span-2</code> hace que este item ocupe 2 columnas de las 3.",
       "line": 5
      }
     ]
    },
    {
     "title": "Responsive con Prefijos de Tailwind",
     "dialogo": "<p>Tailwind usa prefijos para responsive: <code>sm:</code> (640px), <code>md:</code> (768px), <code>lg:</code> (1024px), <code>xl:</code> (1280px).</p>\n                <p>Mobile-first: las clases sin prefijo son para móvil. Los prefijos se suman.</p>",
     "codigo": "<div class=\"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4\">\n    <!-- 1 columna en móvil, 2 en tablet, 3 en desktop -->\n</div>\n\n<h1 class=\"text-xl md:text-3xl lg:text-5xl font-bold\">\n    Título Responsive\n</h1>",
     "tourSteps": [
      {
       "text": "<code>grid-cols-1</code> es el default (móvil). <code>md:grid-cols-2</code> cambia a 2 columnas en tablet.",
       "line": 1
      },
      {
       "text": "<code>lg:grid-cols-3</code> cambia a 3 columnas en desktop. Cada prefijo SOBRESCRIBE al anterior.",
       "line": 1
      },
      {
       "text": "<code>text-xl md:text-3xl lg:text-5xl</code>: el texto crece progresivamente con el tamaño de pantalla.",
       "line": 5
      }
     ]
    },
    {
     "title": "Misión Cumplida (Fin del Nivel 13)",
     "dialogo": "<p>¡Ahora puedes crear layouts completos sin escribir una sola línea de CSS personalizado! Tailwind + Flexbox + Grid = poder total.</p>"
    }
   ],
   "quiz": [
    {
     "type": "multiple-choice",
     "question": "¿Qué clase activa Flexbox en Tailwind?",
     "options": [
      "flexbox",
      "flex",
      "display-flex",
      "fx"
     ],
     "answer": "flex"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace grid-cols-3?",
     "options": [
      "3 filas",
      "3 columnas",
      "3 gaps",
      "3 niveles"
     ],
     "answer": "3 columnas"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué prefijo se usa para 768px en Tailwind?",
     "options": [
      "sm:",
      "md:",
      "lg:",
      "xl:"
     ],
     "answer": "md:"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace col-span-2?",
     "options": [
      "2 filas",
      "Ocupa 2 columnas",
      "2 gaps",
      "Doble padding"
     ],
     "answer": "Ocupa 2 columnas"
    },
    {
     "type": "multiple-choice",
     "question": "¿Las clases sin prefijo en Tailwind son para?",
     "options": [
      "Desktop",
      "Tablet",
      "Móvil",
      "Impresora"
     ],
     "answer": "Móvil"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace items-center en un flex container?",
     "options": [
      "Centra horizontalmente",
      "Centra verticalmente",
      "Centra ambos",
      "Alinea al inicio"
     ],
     "answer": "Centra verticalmente"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace flex-grow?",
     "options": [
      "Encoge el elemento",
      "Ocupa el espacio sobrante",
      "Fija el tamaño",
      "Oculta el elemento"
     ],
     "answer": "Ocupa el espacio sobrante"
    },
    {
     "type": "multiple-choice",
     "question": "¿md:grid-cols-2 lg:grid-cols-3 significa?",
     "options": [
      "Siempre 3 columnas",
      "2 en tablet, 3 en desktop",
      "2 en móvil, 3 en tablet",
      "3 en todo"
     ],
     "answer": "2 en tablet, 3 en desktop"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace justify-between?",
     "options": [
      "Centra todo",
      "Espacio entre items",
      "Pega a la izquierda",
      "Pega a la derecha"
     ],
     "answer": "Espacio entre items"
    },
    {
     "type": "multiple-choice",
     "question": "¿flex-shrink-0 hace qué?",
     "options": [
      "Permite encogerse",
      "Impide que se encoja",
      "Duplica el tamaño",
      "Lo oculta"
     ],
     "answer": "Impide que se encoja"
    }
   ]
  },
  {
   "title": "Tailwind: Temas Oscuros, Estados y Animaciones",
   "lesson": [
    {
     "title": "Modo Oscuro con Tailwind",
     "dialogo": "<p>Tailwind soporta modo oscuro nativamente con el prefijo <code>dark:</code>. Solo necesitas agregar la clase <code>dark</code> al elemento <code>&lt;html&gt;</code>.</p>",
     "codigo": "<div class=\"bg-white dark:bg-gray-900 text-gray-900 dark:text-white p-6 rounded-lg\">\n    <h2 class=\"text-xl font-bold dark:text-blue-400\">\n        Título Adaptable\n    </h2>\n    <p class=\"text-gray-600 dark:text-gray-300\">\n        Texto que se adapta al tema.\n    </p>\n</div>",
     "tourSteps": [
      {
       "text": "<code>bg-white dark:bg-gray-900</code>: fondo blanco en claro, gris oscuro en modo oscuro.",
       "line": 1
      },
      {
       "text": "Simplemente agrega <code>dark:</code> antes de cualquier utilidad de color para que funcione en modo oscuro.",
       "line": 1
      },
      {
       "text": "JavaScript controla el toggle: <code>document.documentElement.classList.toggle('dark')</code>.",
       "line": 1
      }
     ]
    },
    {
     "title": "Estados Interactivos: hover, focus, active",
     "dialogo": "<p>Tailwind usa prefijos para estados del usuario. Son como condicionales CSS.</p>",
     "codigo": "<button class=\"bg-blue-500 hover:bg-blue-700 active:bg-blue-900 \n    focus:outline-none focus:ring-2 focus:ring-blue-400\n    text-white font-bold py-2 px-4 rounded transition-colors\">\n    Mi Botón\n</button>\n\n<input class=\"border-2 border-gray-300 focus:border-blue-500 \n    focus:ring-2 focus:ring-blue-200 rounded p-2\" \n    placeholder=\"Escribe aquí...\">",
     "tourSteps": [
      {
       "text": "<code>hover:bg-blue-700</code> cambia el fondo al pasar el mouse.",
       "line": 1
      },
      {
       "text": "<code>focus:ring-2</code> agrega un anillo de enfoque cuando el usuario hace clic o tabula al elemento.",
       "line": 2
      },
      {
       "text": "<code>transition-colors</code> hace que los cambios de color sean suaves con una transición CSS.",
       "line": 3
      }
     ]
    },
    {
     "title": "Animaciones Básicas con Tailwind",
     "dialogo": "<p>Tailwind incluye animaciones predefinidas y la utilidad <code>animate-</code> para aplicarlas.</p>",
     "codigo": "<div class=\"animate-spin\">🌀 Girando</div>\n<div class=\"animate-pulse bg-gray-700 h-4 w-32 rounded\">Cargando...</div>\n<div class=\"animate-bounce\">⬆️ Saltando</div>\n\n<div class=\"transition-all duration-300 hover:scale-110 hover:shadow-xl\">\n    Efecto Hover Suave\n</div>",
     "tourSteps": [
      {
       "text": "<code>animate-spin</code> hace girar el elemento infinitamente. Ideal para íconos de carga.",
       "line": 1
      },
      {
       "text": "<code>animate-pulse</code> crea un efecto de pulso. Perfecto para esqueletos de carga.",
       "line": 2
      },
      {
       "text": "<code>hover:scale-110</code> agranda el elemento al pasar el mouse. <code>transition-all</code> hace el cambio suave.",
       "line": 6
      }
     ]
    },
    {
     "title": "Misión Cumplida (Fin del Nivel 14)",
     "dialogo": "<p>¡Tu web ahora tiene modo oscuro, interactividad y animaciones! Tailwind hace todo esto increíblemente fácil.</p>"
    }
   ],
   "quiz": [
    {
     "type": "multiple-choice",
     "question": "¿Qué prefijo se usa para modo oscuro en Tailwind?",
     "options": [
      "night:",
      "dark:",
      "theme:",
      "black:"
     ],
     "answer": "dark:"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace hover:bg-blue-700?",
     "options": [
      "Fondo siempre azul",
      "Fondo azul al pasar el mouse",
      "Fondo azul en móvil",
      "Texto azul"
     ],
     "answer": "Fondo azul al pasar el mouse"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace animate-spin?",
     "options": [
      "Agranda el elemento",
      "Gira infinitamente",
      "Salta",
      "Desaparece"
     ],
     "answer": "Gira infinitamente"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace transition-colors?",
     "options": [
      "Cambia colores",
      "Hace suave el cambio de color",
      "Elimina transiciones",
      "Cambia el fondo"
     ],
     "answer": "Hace suave el cambio de color"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace focus:ring-2?",
     "options": [
      "Agrega borde",
      "Agrega anillo de enfoque",
      "Cambia el tamaño",
      "Elimina el foco"
     ],
     "answer": "Agrega anillo de enfoque"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace hover:scale-110?",
     "options": [
      "Reduce 10%",
      "Aumenta 10% al hover",
      "Aumenta 110%",
      "Fija el tamaño"
     ],
     "answer": "Aumenta 10% al hover"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué clase aplica modo oscuro al HTML?",
     "options": [
      "dark-theme",
      "dark",
      "night",
      "theme-dark"
     ],
     "answer": "dark"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace animate-pulse?",
     "options": [
      "Gira",
      "Efecto de pulso",
      "Salta",
      "Desaparece"
     ],
     "answer": "Efecto de pulso"
    },
    {
     "type": "multiple-choice",
     "question": "¿duration-300 significa?",
     "options": [
      "300 minutos",
      "300 milisegundos",
      "300 segundos",
      "300 píxeles"
     ],
     "answer": "300 milisegundos"
    },
    {
     "type": "multiple-choice",
     "question": "¿active:bg-blue-900 se activa cuándo?",
     "options": [
      "Al cargar",
      "Al hacer clic y mantener",
      "Al pasar el mouse",
      "Siempre"
     ],
     "answer": "Al hacer clic y mantener"
    }
   ]
  },
  {
   "title": "Introducción a JavaScript: El Lenguaje de la Web",
   "lesson": [
    {
     "title": "¿Qué es JavaScript y por qué es esencial?",
     "dialogo": "<p>HTML dibuja. CSS pinta. <strong>JavaScript hace que las cosas sucedan</strong>. Es el lenguaje de programación que le da vida a la web.</p>\n                <p>Cada vez que haces clic en un botón, se envía un formulario, aparece una animación o se actualiza una página sin recargar, hay JavaScript detrás.</p>\n                <p>JavaScript se ejecuta en el navegador del usuario (frontend) y también en servidores (backend con Node.js).</p>"
    },
    {
     "title": "Variables: let, const y var",
     "dialogo": "<p>Las variables son cajas donde guardas datos. En JavaScript moderno usamos <code>const</code> (para valores que no cambian) y <code>let</code> (para valores que sí cambian).</p>\n                <div class=\"mt-4 p-4 bg-red-900/30 border border-red-500 rounded-lg\">\n                    <strong class=\"text-red-400\">🔥 Regla de Oro:</strong>\n                    <p class=\"text-sm\">Usa <code>const</code> por defecto. Solo usa <code>let</code> cuando sepas que el valor cambiará. Nunca uses <code>var</code> (es obsoleto).</p>\n                </div>",
     "codigo": "const nombre = \"Steven\";\nlet edad = 25;\nlet activo = true;\n\n// const NO puede cambiar:\n// nombre = \"Otro\"; // ERROR\n\n// let SÍ puede cambiar:\nedad = 26; // Perfecto\n\nconsole.log(nombre); // \"Steven\"\nconsole.log(edad);   // 26",
     "tourSteps": [
      {
       "text": "<code>const nombre = \"Steven\"</code>: constante que no puede cambiar. Si intentas reasignarla, JavaScript lanza un error.",
       "line": 1
      },
      {
       "text": "<code>let edad = 25</code>: variable que SÍ puede cambiar su valor. Perfecta para contadores, estados, etc.",
       "line": 2
      },
      {
       "text": "<code>console.log()</code> muestra valores en la consola del navegador (F12 para abrirla). Es tu mejor herramienta de depuración.",
       "line": 10
      }
     ]
    },
    {
     "title": "Tipos de Datos en JavaScript",
     "dialogo": "<p>JavaScript tiene varios tipos de datos fundamentales. A diferencia de Python, no necesitas declarar el tipo: JavaScript lo detecta automáticamente.</p>",
     "codigo": "const texto = \"Hola Mundo\";      // String (texto)\nconst numero = 42;              // Number (número)\nconst decimal = 3.14;           // Number (decimal)\nconst activo = true;            // Boolean (verdadero/falso)\nconst vacio = null;             // Null (vacío intencional)\nlet indefinido;                 // Undefined (sin asignar)\n\nconsole.log(typeof texto);      // \"string\"\nconsole.log(typeof numero);     // \"number\"\nconsole.log(typeof activo);     // \"boolean\"",
     "tourSteps": [
      {
       "text": "<strong>String</strong>: texto entre comillas simples, dobles o backticks. Siempre con comillas.",
       "line": 1
      },
      {
       "text": "<strong>Number</strong>: números enteros y decimales. No hay 'int' y 'float' separados como en Python.",
       "line": 2
      },
      {
       "text": "<strong>null</strong> es vacío intencional. <strong>undefined</strong> es que la variable existe pero no tiene valor asignado.",
       "line": 5
      }
     ]
    },
    {
     "title": "Operadores Básicos",
     "dialogo": "<p>JavaScript tiene los operadores matemáticos clásicos y operadores de comparación para tomar decisiones.</p>",
     "codigo": "const suma = 10 + 5;       // 15\nconst resta = 10 - 5;      // 5\nconst mult = 10 * 5;       // 50\nconst div = 10 / 3;        // 3.333...\nconst resto = 10 % 3;      // 1 (módulo)\nconst potencia = 2 ** 3;   // 8\n\n// Comparación\nconsole.log(5 == \"5\");     // true (compara valor)\nconsole.log(5 === \"5\");    // false (compara valor Y tipo)\nconsole.log(5 != \"5\");     // false\nconsole.log(5 !== \"5\");    // true",
     "tourSteps": [
      {
       "text": "<code>==</code> compara solo el valor. <code>===</code> compara valor Y tipo. SIEMPRE usa <code>===</code>.",
       "line": 9
      },
      {
       "text": "<code>%</code> (módulo) devuelve el resto de una división. Es útil para saber si un número es par (<code>% 2 === 0</code>).",
       "line": 5
      },
      {
       "text": "<code>**</code> es la potenciación. <code>2 ** 3</code> = 2 × 2 × 2 = 8.",
       "line": 6
      }
     ]
    },
    {
     "title": "Misión Cumplida (Fin del Nivel 15)",
     "dialogo": "<p>¡Bienvenido al mundo de JavaScript! Ya sabes sobre variables (const/let), tipos de datos, operadores y la consola.</p>\n                <p>JavaScript es el lenguaje más popular del mundo. Lo usarás para frontend, backend, móviles, juegos y mucho más.</p>"
    }
   ],
   "quiz": [
    {
     "type": "multiple-choice",
     "question": "¿Qué palabra clave crea una variable que NO puede cambiar?",
     "options": [
      "let",
      "var",
      "const",
      "static"
     ],
     "answer": "const"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué imprime console.log(typeof 'Hola')?",
     "options": [
      "Hola",
      "string",
      "text",
      "char"
     ],
     "answer": "string"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cuál es la diferencia entre == y ===?",
     "options": [
      "Ninguna",
      "=== compara tipo también",
      "== es más rápido",
      "=== es para strings"
     ],
     "answer": "=== compara tipo también"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cuánto da 10 % 3?",
     "options": [
      "3",
      "1",
      "0",
      "3.33"
     ],
     "answer": "1"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué operador se usa para potencia?",
     "options": [
      "^",
      "**",
      "pow",
      "^^"
     ],
     "answer": "**"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cuál es el valor de typeof null?",
     "options": [
      "null",
      "undefined",
      "object",
      "boolean"
     ],
     "answer": "object"
    },
    {
     "type": "multiple-choice",
     "question": "¿Nunca debes usar qué palabra para variables?",
     "options": [
      "const",
      "let",
      "var",
      "function"
     ],
     "answer": "var"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cómo se declara un texto en JavaScript?",
     "options": [
      "Sin comillas",
      "Con comillas",
      "Con paréntesis",
      "Con llaves"
     ],
     "answer": "Con comillas"
    },
    {
     "type": "multiple-choice",
     "question": "¿5 === '5' devuelve?",
     "options": [
      "true",
      "false",
      "error",
      "5"
     ],
     "answer": "false"
    },
    {
     "type": "multiple-choice",
     "question": "¿console.log() sirve para?",
     "options": [
      "Enviar datos",
      "Mostrar en consola del navegador",
      "Guardar archivos",
      "Imprimir en papel"
     ],
     "answer": "Mostrar en consola del navegador"
    }
   ]
  },
  {
   "title": "Condicionales y Bucles en JavaScript",
   "lesson": [
    {
     "title": "if, else if y else: Tomando Decisiones",
     "dialogo": "<p>Así como en Python, JavaScript puede tomar decisiones con <code>if</code>, <code>else if</code> y <code>else</code>. La diferencia es que JavaScript usa llaves <code>{}</code> en vez de indentación.</p>",
     "codigo": "const edad = 18;\n\nif (edad >= 18) {\n    console.log(\"Eres mayor de edad\");\n} else if (edad >= 13) {\n    console.log(\"Eres adolescente\");\n} else {\n    console.log(\"Eres niño\");\n}",
     "tourSteps": [
      {
       "text": "<code>if (condición) { }</code>: las llaves <code>{}</code> definen el bloque de código que se ejecuta si la condición es verdadera.",
       "line": 3
      },
      {
       "text": "<code>else if</code> agrega condiciones adicionales si la anterior fue falsa.",
       "line": 5
      },
      {
       "text": "<code>else</code> captura todo lo que no cumplió ninguna condición anterior.",
       "line": 7
      }
     ]
    },
    {
     "title": "Operadores Lógicos: &&, ||, !",
     "dialogo": "<p>Para combinar condiciones usamos operadores lógicos. Son como las compuertas de un circuito eléctrico.</p>",
     "codigo": "const edad = 20;\nconst tieneLicencia = true;\n\n// AND (&&): Ambas deben ser true\nif (edad >= 18 && tieneLicencia) {\n    console.log(\"Puedes conducir\");\n}\n\n// OR (||): Al menos una debe ser true\nif (edad < 13 || edad > 65) {\n    console.log(\"Tienes descuento\");\n}\n\n// NOT (!): Invierte el valor\nif (!tieneLicencia) {\n    console.log(\"No puedes conducir\");\n}",
     "tourSteps": [
      {
       "text": "<code>&&</code> (AND): ambas condiciones deben ser true para que el resultado sea true.",
       "line": 4
      },
      {
       "text": "<code>||</code> (OR): al menos una condición debe ser true.",
       "line": 9
      },
      {
       "text": "<code>!</code> (NOT): invierte el valor. <code>!true</code> = false, <code>!false</code> = true.",
       "line": 14
      }
     ]
    },
    {
     "title": "Bucle for: Repetición Controlada",
     "dialogo": "<p>El bucle <code>for</code> repite código un número específico de veces. Tiene tres partes: inicialización, condición y actualización.</p>",
     "codigo": "for (let i = 0; i < 5; i++) {\n    console.log(\"Vuelta: \" + i);\n}\n// Imprime: 0, 1, 2, 3, 4\n\nfor (let i = 1; i <= 10; i++) {\n    console.log(i + \" x 5 = \" + (i * 5));\n}",
     "tourSteps": [
      {
       "text": "<code>let i = 0</code>: inicialización. Se ejecuta UNA vez al inicio.",
       "line": 1
      },
      {
       "text": "<code>i < 5</code>: condición. El bucle se repite MIENTRAS sea true.",
       "line": 1
      },
      {
       "text": "<code>i++</code>: actualización. Se ejecuta después de cada vuelta. <code>i++</code> es lo mismo que <code>i = i + 1</code>.",
       "line": 1
      }
     ]
    },
    {
     "title": "Bucle while: Repetición Condicional",
     "dialogo": "<p>El bucle <code>while</code> repite MIENTRAS la condición sea true. No sabe cuántas veces se repetirá.</p>\n                <div class=\"mt-4 p-4 bg-red-900/30 border border-red-500 rounded-lg\">\n                    <strong class=\"text-red-400\">🔥 Cuidado:</strong>\n                    <p class=\"text-sm\">Si la condición nunca se vuelve false, tendrás un bucle infinito que colgará tu navegador.</p>\n                </div>",
     "codigo": "let intentos = 0;\nconst clave = \"abc123\";\n\nwhile (intentos < 3) {\n    const entrada = prompt(\"Dame la clave:\");\n    if (entrada === clave) {\n        console.log(\"¡Acceso concedido!\");\n        break;\n    }\n    intentos++;\n    console.log(\"Intento fallido: \" + intentos);\n}",
     "tourSteps": [
      {
       "text": "<code>while (intentos < 3)</code>: se repite mientras haya menos de 3 intentos.",
       "line": 4
      },
      {
       "text": "<code>break</code> rompe el bucle inmediatamente. Se sale sin importar la condición.",
       "line": 8
      },
      {
       "text": "<code>intentos++</code> incrementa el contador. SIN ESTO, el bucle sería infinito.",
       "line": 10
      }
     ]
    },
    {
     "title": "Misión Cumplida (Fin del Nivel 16)",
     "dialogo": "<p>¡Dominas las decisiones y repeticiones en JavaScript! if/else para decidir, for/while para repetir. Son las herramientas más poderosas de la programación.</p>"
    }
   ],
   "quiz": [
    {
     "type": "multiple-choice",
     "question": "¿Qué operador significa 'Y' lógico?",
     "options": [
      "||",
      "&&",
      "!",
      "??"
     ],
     "answer": "&&"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué operador invierte un booleano?",
     "options": [
      "&&",
      "||",
      "!",
      "~"
     ],
     "answer": "!"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cuántas veces se ejecuta for (let i = 0; i < 5; i++)?",
     "options": [
      "4",
      "5",
      "6",
      "Infinitas"
     ],
     "answer": "5"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace break en un bucle?",
     "options": [
      "Pausa 1 segundo",
      "Sale del bucle inmediatamente",
      "Reinicia el bucle",
      "Continúa al siguiente"
     ],
     "answer": "Sale del bucle inmediatamente"
    },
    {
     "type": "multiple-choice",
     "question": "¿JavaScript usa llaves {} o indentación?",
     "options": [
      "Indentación",
      "Llaves {}",
      "Ambas",
      "Ninguna"
     ],
     "answer": "Llaves {}"
    },
    {
     "type": "multiple-choice",
     "question": "¿5 >= 5 devuelve?",
     "options": [
      "false",
      "true",
      "error",
      "5"
     ],
     "answer": "true"
    },
    {
     "type": "multiple-choice",
     "question": "¿true || false devuelve?",
     "options": [
      "false",
      "true",
      "error",
      "null"
     ],
     "answer": "true"
    },
    {
     "type": "multiple-choice",
     "question": "¿!true devuelve?",
     "options": [
      "true",
      "false",
      "error",
      "null"
     ],
     "answer": "false"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cuál es el riesgo de while sin cambio de condición?",
     "options": [
      "Nada",
      "Bucle infinito",
      "Error de sintaxis",
      "Se salta una vuelta"
     ],
     "answer": "Bucle infinito"
    },
    {
     "type": "multiple-choice",
     "question": "¿i++ es equivalente a?",
     "options": [
      "i = i + 1",
      "i = 1",
      "i + 1",
      "i == 1"
     ],
     "answer": "i = i + 1"
    }
   ]
  },
  {
   "title": "Funciones y Arrays en JavaScript",
   "lesson": [
    {
     "title": "Funciones: Código Reutilizable",
     "dialogo": "<p>Las funciones son bloques de código reutilizable. Las escribes una vez y las llamas cuando las necesites. Son el principio DRY (Don't Repeat Yourself).</p>",
     "codigo": "function saludar(nombre) {\n    return \"¡Hola, \" + nombre + \"!\";\n}\n\nconst resultado = saludar(\"Steven\");\nconsole.log(resultado); // \"¡Hola, Steven!\"\n\n// Arrow function (forma moderna)\nconst sumar = (a, b) => {\n    return a + b;\n};\nconsole.log(sumar(5, 3)); // 8",
     "tourSteps": [
      {
       "text": "<code>function saludar(nombre)</code>: <code>nombre</code> es un parámetro. Se reemplaza por el valor real al llamar la función.",
       "line": 1
      },
      {
       "text": "<code>return</code> devuelve un valor. La función termina cuando encuentra un <code>return</code>.",
       "line": 2
      },
      {
       "text": "<code>const sumar = (a, b) => {}</code> es una <strong>arrow function</strong>. Es la forma moderna de escribir funciones.",
       "line": 8
      }
     ]
    },
    {
     "title": "Arrays: Listas de Datos",
     "dialogo": "<p>Los arrays son listas ordenadas. Pueden contener cualquier tipo de dato: números, strings, objetos, incluso otros arrays.</p>",
     "codigo": "const frutas = [\"Manzana\", \"Banana\", \"Naranja\"];\nconst numeros = [10, 20, 30, 40, 50];\n\nconsole.log(frutas[0]);\nconsole.log(frutas.length);\n\nfrutas.push(\"Uva\");\nfrutas.pop();\nfrutas.unshift(\"Pera\");\nfrutas.shift();",
     "tourSteps": [
      {
       "text": "Los corchetes <code>[]</code> crean un array. El índice empieza en 0, no en 1.",
       "line": 1
      },
      {
       "text": "<code>.length</code> devuelve cuántos elementos hay.",
       "line": 5
      },
      {
       "text": "<code>.push()</code> agrega al final. <code>.pop()</code> elimina el último. Son las operaciones más comunes.",
       "line": 7
      }
     ]
    },
    {
     "title": "Métodos de Array: map, filter, find",
     "dialogo": "<p>Los métodos de array son funciones que vienen incluidas. Transforman, filtran o buscan datos sin necesidad de bucles manuales.</p>",
     "codigo": "const numeros = [1, 2, 3, 4, 5];\n\n// map: transforma cada elemento\nconst dobles = numeros.map(n => n * 2);\nconsole.log(dobles); // [2, 4, 6, 8, 10]\n\n// filter: filtra elementos que cumplen condición\nconst pares = numeros.filter(n => n % 2 === 0);\nconsole.log(pares); // [2, 4]\n\n// find: encuentra el primero que cumple\nconst mayor3 = numeros.find(n => n > 3);\nconsole.log(mayor3); // 4",
     "tourSteps": [
      {
       "text": "<code>.map()</code> crea un NUEVO array transformando cada elemento. No modifica el original.",
       "line": 4
      },
      {
       "text": "<code>.filter()</code> crea un NUEVO array con solo los elementos que cumplen la condición.",
       "line": 8
      },
      {
       "text": "<code>.find()</code> devuelve el PRIMER elemento que cumple la condición, no un array.",
       "line": 12
      }
     ]
    },
    {
     "title": "Misión Cumplida (Fin del Nivel 17)",
     "dialogo": "<p>¡Las funciones y arrays son el corazón de JavaScript! Con map, filter y find puedes manipular datos de forma elegante y eficiente.</p>"
    }
   ],
   "quiz": [
    {
     "type": "multiple-choice",
     "question": "¿Qué devuelve return?",
     "options": [
      "Nada",
      "Un valor a quien llamó la función",
      "Imprime en pantalla",
      "Cierra la función"
     ],
     "answer": "Un valor a quien llamó la función"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cuál es el primer índice de un array?",
     "options": [
      "1",
      "0",
      "-1",
      "Depende"
     ],
     "answer": "0"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace .push()?",
     "options": [
      "Elimina el último",
      "Agrega al final",
      "Agrega al inicio",
      "Ordena"
     ],
     "answer": "Agrega al final"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace .map()?",
     "options": [
      "Filtra elementos",
      "Transforma cada elemento en uno nuevo",
      "Busca un elemento",
      "Elimina elementos"
     ],
     "answer": "Transforma cada elemento en uno nuevo"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace .filter()?",
     "options": [
      "Transforma todos",
      "Devuelve solo los que cumplen condición",
      "Busca el primero",
      "Elimina todos"
     ],
     "answer": "Devuelve solo los que cumplen condición"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué es una arrow function?",
     "options": [
      "Una función vieja",
      "Forma moderna de escribir funciones",
      "Un tipo de variable",
      "Un bucle"
     ],
     "answer": "Forma moderna de escribir funciones"
    },
    {
     "type": "multiple-choice",
     "question": "¿[1,2,3].length devuelve?",
     "options": [
      "2",
      "3",
      "4",
      "0"
     ],
     "answer": "3"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace .pop()?",
     "options": [
      "Agrega al final",
      "Elimina el último",
      "Agrega al inicio",
      "Busca un elemento"
     ],
     "answer": "Elimina el último"
    },
    {
     "type": "multiple-choice",
     "question": "¿.find() devuelve?",
     "options": [
      "Un array",
      "El primer elemento que cumple",
      "Un booleano",
      "Nada"
     ],
     "answer": "El primer elemento que cumple"
    },
    {
     "type": "multiple-choice",
     "question": "¿DRY significa?",
     "options": [
      "Do Repeat Yourself",
      "Don't Repeat Yourself",
      "Data Ready Yield",
      "Dynamic Runtime Yield"
     ],
     "answer": "Don't Repeat Yourself"
    }
   ]
  },
  {
   "title": "El DOM y Eventos: Interactividad Real",
   "lesson": [
    {
     "title": "¿Qué es el DOM?",
     "dialogo": "<p>El DOM (Document Object Model) es la representación en memoria de tu página HTML. Cuando el navegador lee tu HTML, lo convierte en un árbol de objetos que JavaScript puede manipular.</p>\n                <p>Cada etiqueta HTML se convierte en un <strong>nodo</strong> del árbol. JavaScript puede leer, modificar, crear y eliminar estos nodos.</p>"
    },
    {
     "title": "Seleccionando Elementos del DOM",
     "dialogo": "<p>Para manipular un elemento, primero necesitas seleccionarlo. JavaScript tiene varios métodos para esto.</p>",
     "codigo": "// Por ID (devuelve UN elemento)\nconst titulo = document.getElementById('mi-titulo');\n\n// Por selector CSS (devuelve el PRIMERO)\nconst boton = document.querySelector('.btn-primary');\n\n// Por selector CSS (devuelve TODOS)\nconst items = document.querySelectorAll('.item');\n\n// Modificar contenido\ntitulo.textContent = \"Nuevo Título\";\ntitulo.innerHTML = \"<em>Título con HTML</em>\";",
     "tourSteps": [
      {
       "text": "<code>getElementById()</code> busca por ID. Es el más rápido porque los IDs deben ser únicos.",
       "line": 2
      },
      {
       "text": "<code>querySelector()</code> usa selectores CSS. Es el más versátil.",
       "line": 5
      },
      {
       "text": "<code>querySelectorAll()</code> devuelve TODOS los elementos que coinciden. Es una NodeList.",
       "line": 8
      },
      {
       "text": "<code>textContent</code> cambia el texto. <code>innerHTML</code> cambia el HTML interno.",
       "line": 12
      }
     ]
    },
    {
     "title": "Eventos: Respondiendo al Usuario",
     "dialogo": "<p>Los eventos son acciones que ocurren en la página: clics, teclas, scroll, carga de página. JavaScript puede <strong>escuchar</strong> estos eventos y reaccionar.</p>",
     "codigo": "const boton = document.querySelector('#mi-boton');\n\n// Evento de clic\nboton.addEventListener('click', () => {\n    alert('¡Hiciste clic!');\n});\n\n// Evento de teclado\ndocument.addEventListener('keydown', (evento) => {\n    console.log('Tecla presionada: ' + evento.key);\n});\n\n// Evento de submit en formulario\nform.addEventListener('submit', (evento) => {\n    evento.preventDefault(); // Evita recarga\n    console.log('Formulario enviado');\n});",
     "tourSteps": [
      {
       "text": "<code>addEventListener('click', () => {})</code> escucha clics en el elemento. La función se ejecuta cada vez que hagan clic.",
       "line": 4
      },
      {
       "text": "<code>evento.key</code> contiene la tecla presionada. El objeto <code>evento</code> tiene mucha información útil.",
       "line": 9
      },
      {
       "text": "<code>preventDefault()</code> previene el comportamiento por defecto. Es esencial para formularios que no quieres que recarguen la página.",
       "line": 14
      }
     ]
    },
    {
     "title": "Manipulando Clases y Estilos",
     "dialogo": "<p>Con JavaScript puedes agregar, quitar y alternar clases CSS, y también cambiar estilos directamente.</p>",
     "codigo": "const caja = document.querySelector('.caja');\n\n// Agregar clase\ncaja.classList.add('activo');\n\n// Quitar clase\ncaja.classList.remove('oculto');\n\n// Alternar clase (agrega si no tiene, quita si la tiene)\ncaja.classList.toggle('visible');\n\n// Cambiar estilos directamente\ncaja.style.backgroundColor = 'blue';\ncaja.style.padding = '20px';",
     "tourSteps": [
      {
       "text": "<code>classList.add()</code> agrega una clase CSS al elemento.",
       "line": 4
      },
      {
       "text": "<code>classList.toggle()</code> es mágico: si la clase existe la quita, si no existe la agrega.",
       "line": 10
      },
      {
       "text": "<code>elemento.style.propiedad</code> cambia estilos directamente. Las propiedades CSS con guiones se escriben en camelCase.",
       "line": 14
      }
     ]
    },
    {
     "title": "Misión Cumplida (Fin del Nivel 18)",
     "dialogo": "<p>¡Tu web ahora es interactiva! Con el DOM y los eventos puedes crear cualquier interacción: menús, modales, carruseles, juegos...</p>\n                <p>El DOM es donde HTML, CSS y JavaScript se encuentran.</p>"
    }
   ],
   "quiz": [
    {
     "type": "multiple-choice",
     "question": "¿Qué es el DOM?",
     "options": [
      "Un lenguaje",
      "Representación del HTML en memoria",
      "Un navegador",
      "Un framework"
     ],
     "answer": "Representación del HTML en memoria"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué método selecciona por ID?",
     "options": [
      "querySelector",
      "getElementById",
      "getElement",
      "selectById"
     ],
     "answer": "getElementById"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué método usa selectores CSS?",
     "options": [
      "getElementById",
      "querySelector",
      "selectElement",
      "findByCSS"
     ],
     "answer": "querySelector"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace addEventListener?",
     "options": [
      "Agrega un elemento",
      "Escucha un evento",
      "Cambia un estilo",
      "Crea una clase"
     ],
     "answer": "Escucha un evento"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace classList.toggle()?",
     "options": [
      "Agrega clase",
      "Quita clase",
      "Agrega o quita alternando",
      "Reemplaza clase"
     ],
     "answer": "Agrega o quita alternando"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace preventDefault()?",
     "options": [
      "Previene errores",
      "Detiene comportamiento por defecto",
      "Previene clics",
      "Bloquea la página"
     ],
     "answer": "Detiene comportamiento por defecto"
    },
    {
     "type": "multiple-choice",
     "question": "¿textContent vs innerHTML?",
     "options": [
      "Son iguales",
      "textContent es texto plano, innerHTML puede tener HTML",
      "innerHTML es más rápido",
      "textContent acepta HTML"
     ],
     "answer": "textContent es texto plano, innerHTML puede tener HTML"
    },
    {
     "type": "multiple-choice",
     "question": "¿querySelectorAll() devuelve?",
     "options": [
      "Un elemento",
      "Un array",
      "Una NodeList",
      "Un string"
     ],
     "answer": "Una NodeList"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cómo se cambia backgroundColor en JS?",
     "options": [
      "elemento.style.backgroundcolor",
      "elemento.style.backgroundColor",
      "elemento.backgroundColor",
      "elemento.css.backgroundColor"
     ],
     "answer": "elemento.style.backgroundColor"
    },
    {
     "type": "multiple-choice",
     "question": "¿evento.key contiene?",
     "options": [
      "El elemento clickeado",
      "La tecla presionada",
      "Las coordenadas",
      "El ID del elemento"
     ],
     "answer": "La tecla presionada"
    }
   ]
  },
  {
   "title": "JavaScript Asíncrono: fetch y Promesas",
   "lesson": [
    {
     "title": "¿Qué es Código Asíncrono?",
     "dialogo": "<p>Imagina que pides una pizza. No te quedas parado mirando la puerta durante 30 minutos. Haces otras cosas y cuando llega la pizza, te avisan.</p>\n                <p>El código asíncrono funciona igual: inicias una operación lenta (pedir datos a un servidor) y mientras tanto JavaScript sigue ejecutando otras cosas.</p>"
    },
    {
     "title": "Promesas: El Fundamento",
     "dialogo": "<p>Una <strong>Promesa (Promise)</strong> es un objeto que representa un valor que puede existir ahora, en el futuro, o nunca. Tiene tres estados: pendiente, cumplida o rechazada.</p>",
     "codigo": "const miPromesa = new Promise((resolve, reject) => {\n    setTimeout(() => {\n        const exito = true;\n        if (exito) {\n            resolve(\"¡Datos recibidos!\");\n        } else {\n            reject(\"Error al conectar\");\n        }\n    }, 2000);\n});\n\nmiPromesa\n    .then(datos => console.log(datos))\n    .catch(error => console.error(error));",
     "tourSteps": [
      {
       "text": "<code>new Promise()</code> crea una promesa. Recibe una función con <code>resolve</code> (éxito) y <code>reject</code> (error).",
       "line": 1
      },
      {
       "text": "<code>setTimeout()</code> simula una operación que toma tiempo (2000ms = 2 segundos).",
       "line": 2
      },
      {
       "text": "<code>.then()</code> se ejecuta si la promesa se cumple. <code>.catch()</code> si se rechaza.",
       "line": 12
      }
     ]
    },
    {
     "title": "fetch: Pidiendo Datos a Internet",
     "dialogo": "<p><code>fetch()</code> es la función nativa de JavaScript para hacer peticiones HTTP. Devuelve una promesa que se resuelve con la respuesta del servidor.</p>",
     "codigo": "// GET: Obtener datos\nfetch('https://api.ejemplo.com/usuarios')\n    .then(response => response.json())\n    .then(data => {\n        console.log(data);\n    })\n    .catch(error => {\n        console.error('Error:', error);\n    });",
     "tourSteps": [
      {
       "text": "<code>fetch('url')</code> hace una petición GET a esa URL. Devuelve una promesa.",
       "line": 2
      },
      {
       "text": "<code>response.json()</code> convierte la respuesta de texto crudo a un objeto JavaScript. También devuelve una promesa.",
       "line": 3
      },
      {
       "text": "<code>.catch()</code> captura errores de red o del servidor.",
       "line": 7
      }
     ]
    },
    {
     "title": "async/await: Forma Moderna y Limpia",
     "dialogo": "<p><code>async/await</code> es la forma moderna de manejar promesas. Hace que el código asíncrono se vea síncrono y sea más fácil de leer.</p>",
     "codigo": "async function obtenerUsuarios() {\n    try {\n        const response = await fetch('https://api.ejemplo.com/usuarios');\n        const data = await response.json();\n        console.log(data);\n    } catch (error) {\n        console.error('Error:', error);\n    }\n}\n\n// Arrow function async\nconst obtenerDatos = async () => {\n    const res = await fetch('/api/datos');\n    const datos = await res.json();\n    return datos;\n};",
     "tourSteps": [
      {
       "text": "<code>async</code> antes de <code>function</code> indica que la función usa await.",
       "line": 1
      },
      {
       "text": "<code>await</code> pausa la función HASTA que la promesa se resuelva. El código se ve lineal y limpio.",
       "line": 3
      },
      {
       "text": "<code>try/catch</code> captura errores. Es el equivalente a .catch() pero con sintaxis más limpia.",
       "line": 2
      }
     ]
    },
    {
     "title": "Misión Cumplida (Fin del Nivel 19)",
     "dialogo": "<p>¡Has desbloqueado el nivel avanzado de JavaScript! Las promesas, fetch y async/await son la base de toda comunicación con servidores.</p>\n                <p>Cada vez que una página carga datos sin recargar, hay fetch() detrás.</p>"
    }
   ],
   "quiz": [
    {
     "type": "multiple-choice",
     "question": "¿Qué es una Promise?",
     "options": [
      "Un error",
      "Un valor futuro que puede cumplirse o rechazarse",
      "Una función",
      "Un bucle"
     ],
     "answer": "Un valor futuro que puede cumplirse o rechazarse"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace fetch()?",
     "options": [
      "Crea una función",
      "Hace peticiones HTTP",
      "Guarda datos",
      "Elimina elementos"
     ],
     "answer": "Hace peticiones HTTP"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace .then()?",
     "options": [
      "Atrapa errores",
      "Se ejecuta si la promesa se cumple",
      "Rechaza la promesa",
      "Crea una promesa"
     ],
     "answer": "Se ejecuta si la promesa se cumple"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace await?",
     "options": [
      "Crea una promesa",
      "Pausa hasta que la promesa se resuelva",
      "Rechaza la promesa",
      "Ignora la promesa"
     ],
     "answer": "Pausa hasta que la promesa se resuelva"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace response.json()?",
     "options": [
      "Envía JSON",
      "Convierte la respuesta a objeto JS",
      "Crea un JSON",
      "Elimina la respuesta"
     ],
     "answer": "Convierte la respuesta a objeto JS"
    },
    {
     "type": "multiple-choice",
     "question": "¿async/await reemplaza a .then()?",
     "options": [
      "No, son incompatibles",
      "Sí, es forma moderna de manejar promesas",
      "Solo para errores",
      "Solo para fetch"
     ],
     "answer": "Sí, es forma moderna de manejar promesas"
    },
    {
     "type": "multiple-choice",
     "question": "¿.catch() captura?",
     "options": [
      "Éxitos",
      "Errores de la promesa",
      "Datos",
      "Variables"
     ],
     "answer": "Errores de la promesa"
    },
    {
     "type": "multiple-choice",
     "question": "¿Una función async devuelve?",
     "options": [
      "Un valor directo",
      "Una promesa",
      "Nada",
      "Un error"
     ],
     "answer": "Una promesa"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué es código asíncrono?",
     "options": [
      "Código que se ejecuta en orden",
      "Código que no bloquea mientras espera",
      "Código lento",
      "Código con errores"
     ],
     "answer": "Código que no bloquea mientras espera"
    },
    {
     "type": "multiple-choice",
     "question": "¿try/catch es equivalente a?",
     "options": [
      "if/else",
      ".then()/.catch()",
      "for/while",
      "const/let"
     ],
     "answer": ".then()/.catch()"
    }
   ]
  },
  {
   "title": "Proyecto Final: Página Web Completa",
   "lesson": [
    {
     "title": "Planificación del Proyecto",
     "dialogo": "<p>¡Has llegado al nivel final! Es hora de combinar TODO lo aprendido: HTML semántico, CSS (Tailwind), Flexbox, Grid, responsive design y JavaScript.</p>\n                <p>Construiremos una <strong>página web completa</strong> con navegación, secciones, un formulario funcional y animaciones.</p>"
    },
    {
     "title": "La Estructura HTML del Proyecto",
     "dialogo": "<p>Primero creamos el esqueleto HTML con todas las secciones semánticas.</p>",
     "codigo": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <title>Mi Portafolio</title>\n</head>\n<body>\n    <header>\n        <nav><!-- Navegación --></nav>\n    </header>\n    <main>\n        <section id=\"inicio\"><!-- Hero --></section>\n        <section id=\"sobre-mi\"><!-- Sobre mí --></section>\n        <section id=\"proyectos\"><!-- Proyectos --></section>\n        <section id=\"contacto\"><!-- Formulario --></section>\n    </main>\n    <footer><!-- Footer --></footer>\n</body>\n</html>",
     "tourSteps": [
      {
       "text": "Usamos <code>&lt;section&gt;</code> con <code>id</code> para cada sección. Esto permite navegación con enlaces ancla.",
       "line": 13
      },
      {
       "text": "La estructura es: header con nav, main con sections, y footer. Es la estructura estándar de la web moderna.",
       "line": 12
      }
     ]
    },
    {
     "title": "Estilos con Tailwind CSS",
     "dialogo": "<p>Ahora aplicamos los estilos usando las clases de Tailwind que aprendimos.</p>",
     "codigo": "<section id=\"inicio\" class=\"min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 to-purple-900\">\n    <div class=\"text-center px-4\">\n        <h1 class=\"text-5xl md:text-7xl font-bold text-white mb-6\">\n            Hola, soy Desarrollador\n        </h1>\n        <p class=\"text-xl text-gray-300 mb-8 max-w-2xl mx-auto\">\n            Creo experiencias web increíbles con código limpio.\n        </p>\n        <a href=\"#proyectos\" class=\"bg-blue-500 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition-all hover:scale-105\">\n            Ver Proyectos\n        </a>\n    </div>\n</section>",
     "tourSteps": [
      {
       "text": "<code>min-h-screen</code> hace que la sección ocupe al menos toda la pantalla.",
       "line": 1
      },
      {
       "text": "<code>bg-gradient-to-br from-blue-900 to-purple-900</code> crea un degradado de azul a púrpura.",
       "line": 1
      },
      {
       "text": "<code>hover:scale-105 transition-all</code> hace que el botón crezca suavemente al pasar el mouse.",
       "line": 10
      }
     ]
    },
    {
     "title": "JavaScript para Interactividad",
     "dialogo": "<p>Agregamos JavaScript para el menú móvil, scroll suave y envío del formulario.</p>",
     "codigo": "// Menú móvil responsive\nconst menuBtn = document.querySelector('#menu-btn');\nconst nav = document.querySelector('nav');\n\nmenuBtn.addEventListener('click', () => {\n    nav.classList.toggle('hidden');\n    nav.classList.toggle('flex');\n});\n\n// Scroll suave para enlaces\ndocument.querySelectorAll('a[href^=\"#\"]').forEach(link => {\n    link.addEventListener('click', (e) => {\n        e.preventDefault();\n        const target = document.querySelector(link.href);\n        target.scrollIntoView({ behavior: 'smooth' });\n    });\n});\n\n// Formulario de contacto\nconst form = document.querySelector('#contact-form');\nform.addEventListener('submit', async (e) => {\n    e.preventDefault();\n    const datos = new FormData(form);\n    console.log('Enviando:', Object.fromEntries(datos));\n    alert('¡Mensaje enviado!');\n});",
     "tourSteps": [
      {
       "text": "El menú móvil usa <code>classList.toggle()</code> para mostrar/ocultar la navegación.",
       "line": 5
      },
      {
       "text": "<code>scrollIntoView({ behavior: 'smooth' })</code> hace scroll suave al elemento objetivo.",
       "line": 12
      },
      {
       "text": "<code>new FormData(form)</code> captura todos los datos del formulario automáticamente.",
       "line": 19
      }
     ]
    },
    {
     "title": "¡Proyecto Completado!",
     "dialogo": "<p>¡FELICIDADES! Has completado los 20 niveles del curso de Desarrollo Web.</p>\n                <p>Ahora sabes:</p>\n                <ul class=\"ml-5 mt-2 space-y-2 list-disc\">\n                    <li>HTML semántico y accesible</li>\n                    <li>CSS con Flexbox, Grid y Responsive Design</li>\n                    <li>Tailwind CSS para estilos rápidos</li>\n                    <li>JavaScript: variables, funciones, DOM, eventos, async/await</li>\n                    <li>Cómo construir una página web completa desde cero</li>\n                </ul>\n                <p class=\"mt-4\">El mundo de la web es infinito. Sigue practicando, construyendo proyectos y nunca dejes de aprender.</p>"
    }
   ],
   "quiz": [
    {
     "type": "multiple-choice",
     "question": "¿Cuál es el orden correcto de una página web?",
     "options": [
      "CSS, HTML, JS",
      "HTML, CSS, JS",
      "JS, CSS, HTML",
      "Da igual"
     ],
     "answer": "HTML, CSS, JS"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué etiqueta se usa para navegación?",
     "options": [
      "<nav>",
      "<menu>",
      "<header>",
      "<links>"
     ],
     "answer": "<nav>"
    },
    {
     "type": "multiple-choice",
     "question": "¿min-h-screen en Tailwind significa?",
     "options": [
      "Mínimo 50vh",
      "Al menos toda la pantalla",
      "Mínimo 100px",
      "Pantalla fija"
     ],
     "answer": "Al menos toda la pantalla"
    },
    {
     "type": "multiple-choice",
     "question": "¿scrollIntoView con behavior: 'smooth' hace qué?",
     "options": [
      "Salto instantáneo",
      "Scroll suave",
      "Oculta el elemento",
      "Centra en pantalla"
     ],
     "answer": "Scroll suave"
    },
    {
     "type": "multiple-choice",
     "question": "¿new FormData(form) captura?",
     "options": [
      "Solo el primer campo",
      "Todos los datos del formulario",
      "Solo texto",
      "Solo números"
     ],
     "answer": "Todos los datos del formulario"
    },
    {
     "type": "multiple-choice",
     "question": "¿bg-gradient-to-br significa?",
     "options": [
      "Gradiente de arriba a abajo",
      "Gradiente de bottom-right",
      "Gradiente de top-left a bottom-right",
      "Gradiente circular"
     ],
     "answer": "Gradiente de top-left a bottom-right"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cuántos niveles tiene este curso?",
     "options": [
      "10",
      "15",
      "20",
      "25"
     ],
     "answer": "20"
    },
    {
     "type": "multiple-choice",
     "question": "¿querySelectorAll('a[href^=\"#\"]') selecciona?",
     "options": [
      "Todos los enlaces",
      "Enlaces que empiezan con #",
      "Enlaces externos",
      "Solo el primer enlace"
     ],
     "answer": "Enlaces que empiezan con #"
    },
    {
     "type": "multiple-choice",
     "question": "¿Qué hace e.preventDefault() en submit?",
     "options": [
      "Envía el formulario",
      "Evita la recarga de página",
      "Limpia el formulario",
      "Valida los campos"
     ],
     "answer": "Evita la recarga de página"
    },
    {
     "type": "multiple-choice",
     "question": "¿Cuál es el flujo correcto de aprendizaje web?",
     "options": [
      "JS → CSS → HTML",
      "HTML → CSS → JS",
      "CSS → JS → HTML",
      "Todos al mismo tiempo"
     ],
     "answer": "HTML → CSS → JS"
    }
   ]
  }
 ],
 "practica": [
  {
   "title": "Práctica 1: Mi Primera Página HTML",
   "content": "<h3>Ejercicios Básicos</h3>\n        <p>Crea una página HTML que:</p>\n        <ol>\n        <li>Tenga la estructura básica correcta (DOCTYPE, html, head, body)</li>\n        <li>Un título en la pestaña del navegador</li>\n        <li>Un encabezado principal y un párrafo de bienvenida</li>\n        </ol>\n        <div class=\"code-block rounded-lg overflow-hidden mt-4\"><div class=\"code-block-header px-4 py-2 flex items-center gap-2\"><span class=\"w-3 h-3 bg-red-500 rounded-full\"></span><span class=\"w-3 h-3 bg-yellow-500 rounded-full\"></span><span class=\"w-3 h-3 bg-green-500 rounded-full\"></span></div><pre class=\"p-4\"><code class=\"language-html\">&lt;!DOCTYPE html&gt;\n&lt;html lang=\"es\"&gt;\n&lt;head&gt;\n    &lt;title&gt;Mi Primera Página&lt;/title&gt;\n&lt;/head&gt;\n&lt;body&gt;\n    &lt;h1&gt;¡Bienvenido a mi sitio!&lt;/h1&gt;\n    &lt;p&gt;Este es mi primer párrafo.&lt;/p&gt;\n&lt;/body&gt;\n&lt;/html&gt;</code></pre></div>"
  },
  {
   "title": "Práctica 1.1: Encontrar Errores en HTML",
   "content": "<h3>Encuentra los Errores</h3>\n        <p>Haz clic en las partes del código que están incorrectas para corregirlas.</p>\n        <div class=\"command-list mt-2 mb-2\">\n            <strong>Comandos disponibles:</strong> DOCTYPE, html, head, body, title, h1, p\n            <div class=\"command-counter mt-1\">\n                <span id=\"command-counter-1\">Usados: 0/7</span>\n            </div>\n        </div>\n        <div id=\"error-code-1\" class=\"code-block rounded-lg overflow-hidden mt-4\"><div class=\"code-block-header px-4 py-2 flex items-center gap-2\"><span class=\"w-3 h-3 bg-red-500 rounded-full\"></span><span class=\"w-3 h-3 bg-yellow-500 rounded-full\"></span><span class=\"w-3 h-3 bg-green-500 rounded-full\"></span></div><pre class=\"p-4\"><code class=\"language-html\">&lt;html&gt;\n&lt;head&gt;\n    Mi Página\n&lt;/head&gt;\n&lt;body&gt;\n    &lt;h1&gt;Hola&lt;h1&gt;\n    &lt;p&gt;Bienvenido\n&lt;/body&gt;\n&lt;/html&gt;</code></pre></div>\n        <button id=\"give-up-1\" class=\"btn-primary mt-4\">Rendirme y Ver Solución</button>\n        <div id=\"solution-1\" class=\"hidden mt-4\">\n            <p><strong>Solución:</strong></p>\n            <pre><code class=\"language-html\">&lt;!DOCTYPE html&gt;\n&lt;html lang=\"es\"&gt;\n&lt;head&gt;\n    &lt;title&gt;Mi Página&lt;/title&gt;\n&lt;/head&gt;\n&lt;body&gt;\n    &lt;h1&gt;Hola&lt;/h1&gt;\n    &lt;p&gt;Bienvenido&lt;/p&gt;\n&lt;/body&gt;\n&lt;/html&gt;</code></pre>\n        </div>"
  },
  {
   "title": "Práctica 1.2: Completar Código HTML",
   "content": "<h3>Completa el Código</h3>\n        <p>Arrastra los comandos disponibles a los huecos correctos.</p>\n        <div class=\"command-list mt-2 mb-2\">\n            <strong>Comandos disponibles:</strong>\n            <div class=\"command-palette mt-2 flex flex-wrap gap-2\" id=\"command-palette-1\">\n                <div class=\"command-item bg-blue-500 text-white px-3 py-1 rounded cursor-move\" draggable=\"true\" data-command=\"html\">html</div>\n                <div class=\"command-item bg-blue-500 text-white px-3 py-1 rounded cursor-move\" draggable=\"true\" data-command=\"head\">head</div>\n                <div class=\"command-item bg-blue-500 text-white px-3 py-1 rounded cursor-move\" draggable=\"true\" data-command=\"body\">body</div>\n                <div class=\"command-item bg-blue-500 text-white px-3 py-1 rounded cursor-move\" draggable=\"true\" data-command=\"title\">title</div>\n                <div class=\"command-item bg-blue-500 text-white px-3 py-1 rounded cursor-move\" draggable=\"true\" data-command=\"h1\">h1</div>\n                <div class=\"command-item bg-blue-500 text-white px-3 py-1 rounded cursor-move\" draggable=\"true\" data-command=\"p\">p</div>\n            </div>\n            <div class=\"command-counter mt-1\">\n                <span id=\"command-counter-fill-1\">Completados: 0/6</span>\n            </div>\n        </div>\n        <div class=\"code-block rounded-lg overflow-hidden mt-4\"><div class=\"code-block-header px-4 py-2 flex items-center gap-2\"><span class=\"w-3 h-3 bg-red-500 rounded-full\"></span><span class=\"w-3 h-3 bg-yellow-500 rounded-full\"></span><span class=\"w-3 h-3 bg-green-500 rounded-full\"></span></div><pre class=\"p-4\"><code class=\"language-html\">&lt;<span class=\"drop-zone border-2 border-dashed border-gray-400 p-1 rounded\" data-fill=\"1\"></span> lang=\"es\"&gt;\n&lt;<span class=\"drop-zone border-2 border-dashed border-gray-400 p-1 rounded\" data-fill=\"2\"></span>&gt;\n    &lt;<span class=\"drop-zone border-2 border-dashed border-gray-400 p-1 rounded\" data-fill=\"3\"></span>&gt;Mi Sitio&lt;/<span class=\"drop-zone border-2 border-dashed border-gray-400 p-1 rounded\" data-fill=\"3\"></span>&gt;\n&lt;/<span class=\"drop-zone border-2 border-dashed border-gray-400 p-1 rounded\" data-fill=\"2\"></span>&gt;\n&lt;<span class=\"drop-zone border-2 border-dashed border-gray-400 p-1 rounded\" data-fill=\"4\"></span>&gt;\n    &lt;<span class=\"drop-zone border-2 border-dashed border-gray-400 p-1 rounded\" data-fill=\"5\"></span>&gt;Hola Mundo&lt;/<span class=\"drop-zone border-2 border-dashed border-gray-400 p-1 rounded\" data-fill=\"5\"></span>&gt;\n    &lt;<span class=\"drop-zone border-2 border-dashed border-gray-400 p-1 rounded\" data-fill=\"6\"></span>&gt;Bienvenido&lt;/<span class=\"drop-zone border-2 border-dashed border-gray-400 p-1 rounded\" data-fill=\"6\"></span>&gt;\n&lt;/<span class=\"drop-zone border-2 border-dashed border-gray-400 p-1 rounded\" data-fill=\"4\"></span>&gt;</code></pre></div>\n        <div class=\"mt-4\">\n            <button id=\"reset-fill-1\" class=\"btn-primary ml-2\">Reiniciar</button>\n        </div>\n        <div id=\"fill-feedback-1\" class=\"mt-2\"></div>"
  },
  {
   "title": "Práctica 2: Estilos CSS Básicos",
   "content": "<h3>Ejercicios con CSS</h3>\n        <p>Crea una hoja de estilos que:</p>\n        <ol>\n        <li>Cambie el color de fondo del body</li>\n        <li>Defina un color de texto para los párrafos</li>\n        <li>Agregue margen y padding a los elementos</li>\n        </ol>\n        <div class=\"code-block rounded-lg overflow-hidden mt-4\"><div class=\"code-block-header px-4 py-2 flex items-center gap-2\"><span class=\"w-3 h-3 bg-red-500 rounded-full\"></span><span class=\"w-3 h-3 bg-yellow-500 rounded-full\"></span><span class=\"w-3 h-3 bg-green-500 rounded-full\"></span></div><pre class=\"p-4\"><code class=\"language-css\">body {\n    background-color: #1a1b26;\n    color: #a9b1d6;\n    font-family: sans-serif;\n    margin: 0;\n    padding: 20px;\n}\n\np {\n    color: #73daca;\n    line-height: 1.6;\n    margin-bottom: 1rem;\n}</code></pre></div>"
  },
  {
   "title": "Práctica 2.1: Encontrar Errores en CSS",
   "content": "<h3>Encuentra los Errores</h3>\n        <p>Haz clic en las partes del código que están incorrectas.</p>\n        <div class=\"command-list mt-2 mb-2\">\n            <strong>Comandos disponibles:</strong> body, background-color, color, font-family, margin, padding\n            <div class=\"command-counter mt-1\">\n                <span id=\"command-counter-2\">Usados: 0/6</span>\n            </div>\n        </div>\n        <div id=\"error-code-2\" class=\"code-block rounded-lg overflow-hidden mt-4\"><div class=\"code-block-header px-4 py-2 flex items-center gap-2\"><span class=\"w-3 h-3 bg-red-500 rounded-full\"></span><span class=\"w-3 h-3 bg-yellow-500 rounded-full\"></span><span class=\"w-3 h-3 bg-green-500 rounded-full\"></span></div><pre class=\"p-4\"><code class=\"language-css\">body\n    background-color #1a1b26\n    color: a9b1d6;\n    font-family: sans-serif\n    margin: 0;\n    padding 20px;\n}</code></pre></div>\n        <button id=\"give-up-2\" class=\"btn-primary mt-4\">Rendirme y Ver Solución</button>\n        <div id=\"solution-2\" class=\"hidden mt-4\">\n            <p><strong>Solución:</strong></p>\n            <pre><code class=\"language-css\">body {\n    background-color: #1a1b26;\n    color: #a9b1d6;\n    font-family: sans-serif;\n    margin: 0;\n    padding: 20px;\n}</code></pre>\n        </div>"
  },
  {
   "title": "Práctica 2.2: Completar Código CSS",
   "content": "<h3>Completa el Código</h3>\n        <p>Arrastra los comandos disponibles a los huecos correctos.</p>\n        <div class=\"command-list mt-2 mb-2\">\n            <strong>Comandos disponibles:</strong>\n            <div class=\"command-palette mt-2 flex flex-wrap gap-2\" id=\"command-palette-2\">\n                <div class=\"command-item bg-blue-500 text-white px-3 py-1 rounded cursor-move\" draggable=\"true\" data-command=\"background-color\">background-color</div>\n                <div class=\"command-item bg-blue-500 text-white px-3 py-1 rounded cursor-move\" draggable=\"true\" data-command=\"color\">color</div>\n                <div class=\"command-item bg-blue-500 text-white px-3 py-1 rounded cursor-move\" draggable=\"true\" data-command=\"margin\">margin</div>\n                <div class=\"command-item bg-blue-500 text-white px-3 py-1 rounded cursor-move\" draggable=\"true\" data-command=\"padding\">padding</div>\n                <div class=\"command-item bg-blue-500 text-white px-3 py-1 rounded cursor-move\" draggable=\"true\" data-command=\"font-size\">font-size</div>\n                <div class=\"command-item bg-blue-500 text-white px-3 py-1 rounded cursor-move\" draggable=\"true\" data-command=\"border\">border</div>\n            </div>\n            <div class=\"command-counter mt-1\">\n                <span id=\"command-counter-fill-2\">Completados: 0/6</span>\n            </div>\n        </div>\n        <div class=\"code-block rounded-lg overflow-hidden mt-4\"><div class=\"code-block-header px-4 py-2 flex items-center gap-2\"><span class=\"w-3 h-3 bg-red-500 rounded-full\"></span><span class=\"w-3 h-3 bg-yellow-500 rounded-full\"></span><span class=\"w-3 h-3 bg-green-500 rounded-full\"></span></div><pre class=\"p-4\"><code class=\"language-css\">.tarjeta {\n    <span class=\"drop-zone border-2 border-dashed border-gray-400 p-1 rounded\" data-fill=\"7\"></span>: white;\n    <span class=\"drop-zone border-2 border-dashed border-gray-400 p-1 rounded\" data-fill=\"8\"></span>: #333;\n    <span class=\"drop-zone border-2 border-dashed border-gray-400 p-1 rounded\" data-fill=\"9\"></span>: 16px;\n    <span class=\"drop-zone border-2 border-dashed border-gray-400 p-1 rounded\" data-fill=\"10\"></span>: 10px;\n    <span class=\"drop-zone border-2 border-dashed border-gray-400 p-1 rounded\" data-fill=\"11\"></span>: 20px;\n    <span class=\"drop-zone border-2 border-dashed border-gray-400 p-1 rounded\" data-fill=\"12\"></span>: 1px solid #ccc;\n}</code></pre></div>\n        <div class=\"mt-4\">\n            <button id=\"reset-fill-2\" class=\"btn-primary ml-2\">Reiniciar</button>\n        </div>\n        <div id=\"fill-feedback-2\" class=\"mt-2\"></div>"
  },
  {
   "title": "Práctica 3: Selectores y Flexbox",
   "content": "<h3>Ejercicios con Layouts</h3>\n        <p>Crea un layout que:</p>\n        <ol>\n        <li>Use Flexbox para alinear elementos horizontalmente</li>\n        <li>Agregue espacio entre los elementos con gap</li>\n        <li>Centre el contenido en la página</li>\n        </ol>\n        <div class=\"code-block rounded-lg overflow-hidden mt-4\"><div class=\"code-block-header px-4 py-2 flex items-center gap-2\"><span class=\"w-3 h-3 bg-red-500 rounded-full\"></span><span class=\"w-3 h-3 bg-yellow-500 rounded-full\"></span><span class=\"w-3 h-3 bg-green-500 rounded-full\"></span></div><pre class=\"p-4\"><code class=\"language-css\">.contenedor {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    gap: 20px;\n    flex-wrap: wrap;\n    min-height: 100vh;\n}\n\n.tarjeta {\n    background: #24283b;\n    border-radius: 12px;\n    padding: 20px;\n    width: 300px;\n}</code></pre></div>"
  },
  {
   "title": "Práctica 4: JavaScript y el DOM",
   "content": "<h3>Ejercicios con JavaScript</h3>\n        <p>Crea un script que:</p>\n        <ol>\n        <li>Seleccione un elemento del DOM por su ID</li>\n        <li>Cambie su texto cuando se haga clic</li>\n        <li>Agregue una clase CSS dinámicamente</li>\n        </ol>\n        <div class=\"code-block rounded-lg overflow-hidden mt-4\"><div class=\"code-block-header px-4 py-2 flex items-center gap-2\"><span class=\"w-3 h-3 bg-red-500 rounded-full\"></span><span class=\"w-3 h-3 bg-yellow-500 rounded-full\"></span><span class=\"w-3 h-3 bg-green-500 rounded-full\"></span></div><pre class=\"p-4\"><code class=\"language-javascript\">const boton = document.getElementById('mi-boton');\nconst titulo = document.querySelector('h1');\n\nboton.addEventListener('click', () => {\n    titulo.textContent = '¡Haz hecho clic!';\n    titulo.classList.add('activo');\n});</code></pre></div>"
  },
  {
   "title": "Práctica 5: Proyecto Final - Página Web Completa",
   "content": "<h3>Aplicación Completa</h3>\n        <p>Crea una página web que:</p>\n        <ol>\n        <li>Tenga estructura HTML semántica (header, main, footer)</li>\n        <li>Use CSS con Flexbox/Grid para el layout</li>\n        <li>Incluya JavaScript para interactividad</li>\n        <li>Sea responsive y se adapte a móviles</li>\n        </ol>\n        <div class=\"code-block rounded-lg overflow-hidden mt-4\"><div class=\"code-block-header px-4 py-2 flex items-center gap-2\"><span class=\"w-3 h-3 bg-red-500 rounded-full\"></span><span class=\"w-3 h-3 bg-yellow-500 rounded-full\"></span><span class=\"w-3 h-3 bg-green-500 rounded-full\"></span></div><pre class=\"p-4\"><code class=\"language-html\">&lt;!DOCTYPE html&gt;\n&lt;html lang=\"es\"&gt;\n&lt;head&gt;\n    &lt;meta charset=\"UTF-8\"&gt;\n    &lt;meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"&gt;\n    &lt;title&gt;Mi Portafolio&lt;/title&gt;\n    &lt;style&gt;\n        * { margin: 0; padding: 0; box-sizing: border-box; }\n        body { font-family: sans-serif; }\n        header { background: #1a1b26; color: white; padding: 2rem; text-align: center; }\n        main { max-width: 800px; margin: 0 auto; padding: 2rem; }\n        footer { background: #1a1b26; color: white; text-align: center; padding: 1rem; }\n        .tarjeta { background: #24283b; border-radius: 8px; padding: 1.5rem; margin: 1rem 0; }\n    &lt;/style&gt;\n&lt;/head&gt;\n&lt;body&gt;\n    &lt;header&gt;\n        &lt;h1&gt;Mi Portafolio&lt;/h1&gt;\n        &lt;p&gt;Desarrollador Web&lt;/p&gt;\n    &lt;/header&gt;\n    &lt;main&gt;\n        &lt;div class=\"tarjeta\"&gt;\n            &lt;h2&gt;Sobre Mí&lt;/h2&gt;\n            &lt;p&gt;Apasionado por la tecnología.&lt;/p&gt;\n        &lt;/div&gt;\n    &lt;/main&gt;\n    &lt;footer&gt;\n        &lt;p&gt;&amp;copy; 2026 Mi Portafolio&lt;/p&gt;\n    &lt;/footer&gt;\n    &lt;script&gt;\n        document.querySelector('.tarjeta').addEventListener('click', function() {\n            this.style.transform = 'scale(1.02)';\n        });\n    &lt;/script&gt;\n&lt;/body&gt;\n&lt;/html&gt;</code></pre></div>"
  }
 ]
};
