# 🔥 Status Code 418 - Academia Interactiva

![Estado](https://img.shields.io/badge/estado-privado-red.svg)
![Propietarios](https://img.shields.io/badge/propietarios-Steven%20%26%20Amelia-blue.svg)
![Licencia](https://img.shields.io/badge/license-All%20Rights%20Reserved-orange.svg)

**Proyecto privado educativo de Steven y Amelia**

Una plataforma educativa interactiva para aprender programación con Firebase en tiempo real.

---

## 🌟 Características

- 💻 **Cursos Interactivos**: Web, Python, Ruby y Bases de Datos
- 🔥 **Firebase en Tiempo Real**: Sincronización automática entre usuarios
- 🏆 **Sistema de Rangos y XP**: Leaderboard competitivo en tiempo real
- 🎨 **Tokyo Night Theme**: Diseño moderno con animaciones
- 👤 **Perfiles de Usuario**: Editables con bio, tags y redes sociales
- 🤖 **Bot Asistente**: Chat de ayuda integrado en los cursos
- 👥 **Multi-usuario**: Ve el progreso de otros estudiantes en vivo

---

## Arcadia: Núcleo

`arcadia_nucleo.html` es una experiencia de aprendizaje mediante creación. El jugador modifica un mundo persistente con cuatro misiones: JSON, JavaScript, HTML/CSS y una API local de inventario con Python. Incluye Lumen, una estrella guía que enseña cada concepto desde cero —sin escribir por el jugador y sin dedos para hacerlo—, una aventura guiada de funciones con demostraciones, glosario y pistas graduadas, pruebas de comportamiento, tres estrellas por misión y objetivos secretos.

El proyecto se guarda únicamente en IndexedDB del navegador, con checkpoints, importación y exportación `.arcadia.json`. Núcleo no carga Firebase ni credenciales. El código del jugador se ejecuta en contextos aislados, sin acceso al documento principal, al almacenamiento de la academia ni a la red. La API de Python es una simulación local explícita, no un servicio remoto.

Para probarlo, inicia `node server.js` y abre `http://localhost:8080/arcadia_nucleo.html`.

---

## 🎯 Cursos Disponibles

| Curso | Niveles | Descripción |
|-------|---------|-------------|
| 🌐 **Desarrollo Web** | 20 | HTML, CSS, JavaScript |
| 🐍 **Python** | 20 | Desde básico hasta avanzado |
| 💎 **Ruby** | 20 | Elegancia y simplicidad |
| 🗄️ **Bases de Datos** | 20 | SQL y diseño de datos |

**Total**: 80 niveles interactivos

---

## 🏆 Sistema de Rangos

El sistema calcula XP basado en niveles completados y puntajes de quizzes:

- 🥚 **Novato**: 0-9 niveles
- 👩‍💻 **Aprendiz**: 10-29 niveles
- 🚀 **Desarrollador**: 30-49 niveles
- 🧠 **Ingeniero**: 50-69 niveles
- 👽 **Hacker**: 70-79 niveles
- 🦄 **Leyenda**: 80 niveles (Juego Completado)

---

## 🔧 Tecnologías Utilizadas

- **Frontend**: HTML5, CSS3 (Tailwind), JavaScript (ES6 Modules)
- **Base de Datos**: Firebase Firestore (tiempo real)
- **Almacenamiento**: Firebase Storage (avatares)
- **Editor Código**: Monaco Editor / Prism.js
- **Iconos**: Lucide Icons
- **Tema**: Tokyo Night

---

## 📚 Estructura Principal

```
verdadera-academia/
├── index.html              # Login & Dashboard
├── perfil_usuario.html     # Perfil editable con estadísticas
├── leaderboard.html        # Ranking en vivo
├── story.html             # Historia de Status Code 418
├── admin.html             # Panel administrativo (Admins only)
├── web_course.html        # Curso Web
├── python_course.html     # Curso Python
├── ruby_course.html       # Curso Ruby (con Bot)
├── database_course.html   # Curso DB
└── assets/
    └── js/
        ├── firebase-config.js      # Configuración Core
        ├── chat-system.js          # Bot Asistente
        ├── profile-editor.js       # Editor de Perfiles
        ├── predefined-profiles.js  # Lógica Admin (Steven/Amelia)
        └── data-cleanup.js         # Mantenimiento automático
```

---

## 👥 Fundadores

<div align="center">

### Steven
**Fundador & Frontend Lead**  
*"Si hay un píxel fuera de lugar, no duermo."*

### Amelia
**Co-Fundadora & Backend Lead**  
*"Arreglando la lógica del universo, un commit a la vez."*

</div>

---

## 📖 Historia

**Status Code 418** nació de la amistad de dos mejores amigos que querían crear algo especial. Este proyecto es el resultado de esa visión compartida de Octubre a Diciembre 2025.

Ver [story.html](story.html) para conocer la historia completa.

---

## ⚠️ Nota Importante

Este es un proyecto educativo **privado** desarrollado por Steven y Amelia. 

**© 2025 Status Code 418 - Steven & Amelia**  
*All Rights Reserved*

**Status Code 418**: *"I'm a teapot"* ☕✨
