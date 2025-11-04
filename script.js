$(document).ready(function () {
    // modo claro/oscuro
    $('#toggle-theme').on('click', function () {
        $('body').toggleClass('dark-mode');
        $('#quiz-app').toggleClass('dark-mode');
        const isDark = $('body').hasClass('dark-mode');
        $('#icon-theme').toggleClass('bi-moon', !isDark).toggleClass('bi-sun', isDark);
        $(this).toggleClass('btn-outline-secondary', !isDark).toggleClass('btn-warning', isDark);
    });

    // preguntas del quiz
    const preguntas = [
        {
            pregunta: '¿Cuál es la película chilena ganadora del Óscar a Mejor Película Extranjera?',
            opciones: ['Machuca', 'Gloria', 'Una mujer fantástica', 'No'],
            respuesta: 2,
        },
        {
            pregunta: "¿Quién dirigió la película '<em>El Club</em>' (2015)?",
            opciones: ['Pablo Larraín', 'Sebastián Lelio', 'Andrés Wood', 'Patricio Guzmán'],
            respuesta: 0,
        },
        {
            pregunta: "¿En qué año se estrenó '<em>Machuca</em>'?",
            opciones: ['2000', '2004', '2008', '2012'],
            respuesta: 1,
        },
        {
            pregunta: '¿Cuál de estos actores NO es chileno?',
            opciones: ['Luis Gnecco', 'Alfredo Castro', 'Gael García Bernal', 'Antonia Zegers'],
            respuesta: 2,
        },
        {
            pregunta: '¿Qué película chilena trata sobre la dictadura y un plebiscito?',
            opciones: ['No', 'Tony Manero', 'La Nana', 'Violeta se fue a los cielos'],
            respuesta: 0,
        },
        {
            pregunta: "¿Quién dirigió la película chilena 'La nana', considerada un hito en el cine nacional?",
            opciones: ['Pablo Larraín', 'Sebastián Lelio', 'Andrés Wood', 'Sebastián Silva'],
            respuesta: 3,
        },
        {
            pregunta: "¿Quién protagonizó la película 'No' estrenada en 2012?",
            opciones: ['Luis Gnecco', 'Alfredo Castro', 'Gael García Bernal', 'Antonia Zegers'],
            respuesta: 2,
        },
        {
            pregunta: "¿Qué director chileno es conocido por la trilogía 'Tony Manero', 'Post Mortem' y 'No'?",
            opciones: ['Pablo Larraín', 'Sebastián Lelio', 'Andrés Wood', 'Patricio Guzmán'],
            respuesta: 0,
        },
        {
            pregunta: "La película 'El club' dirigida por Pablo Larraín aborda temas relacionados con:",
            opciones: ['La dictadura militar', 'Escándalos en la Iglesia Católica', 'La inmigración', 'El narcotráfco'],
            respuesta: 1,
        },
        {
            pregunta: 'El director Sebastián Lelio también dirigió cuál de estas películas:',
            opciones: ['No', 'El club', 'Gloria', 'Machuca'],
            respuesta: 2,
        },
        {
            pregunta: '¿Qué película chilena ganó la Concha de Oro en el Festival de San Sebastián 2001?',
            opciones: ['La Nana', 'Tony Manero', 'Taxi para tres', 'Turistas'],
            respuesta: 2,
        },
    ];

    let preguntasAleatorias = [];
    let preguntaActual = 0;
    let puntaje = 0;
    let quizIniciado = false;

    // fisher-Yates
    function mezclarPreguntas(array) {
        let arr = array.slice();
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr.slice(0, 5);
    }

    function mostrarPregunta() {
        const q = preguntasAleatorias[preguntaActual];
        let opcionesHtml = '';
        q.opciones.forEach((op, idx) => {
            opcionesHtml += `<button class="btn btn-answer btn-outline-primary" data-idx="${idx}">${op}</button>`;
        });
        $('#quiz-content').html(`
            <div class="mb-4">
                <h4>Pregunta ${preguntaActual + 1} de ${preguntasAleatorias.length}</h4>
                <p class="fs-5 mb-3">${q.pregunta}</p>
            </div>
            <div id="opciones" class="mb-3">${opcionesHtml}</div>
            <div id="feedback" class="result mb-3"></div>
            <button id="siguiente-btn" class="btn btn-success mt-2" style="display:none;">Siguiente</button>
        `);
        if ($('body').hasClass('dark-mode')) {
            $('#quiz-app').addClass('dark-mode');
        } else {
            $('#quiz-app').removeClass('dark-mode');
        }
    }

    $(document).on('click', '#start-btn', function () {
        preguntaActual = 0;
        puntaje = 0;
        quizIniciado = true;
        preguntasAleatorias = mezclarPreguntas(preguntas);
        mostrarPregunta();
    });

    $(document).on('click', '.btn-answer', function () {
        if (!quizIniciado) return;
        const idx = parseInt($(this).data('idx'));
        const correcta = preguntasAleatorias[preguntaActual].respuesta;
        if (idx === correcta) {
            $('#feedback').text('¡Correcto!').css('color', '#198754');
            puntaje++;
        } else {
            $('#feedback').text('Incorrecto.').css('color', '#dc3545');
        }
        $('.btn-answer').attr('disabled', true);
        $(`.btn-answer[data-idx="${correcta}"]`).addClass('btn-success').removeClass('btn-outline-primary');
        $(this).not(`.btn-answer[data-idx="${correcta}"]`).addClass('btn-danger').removeClass('btn-outline-primary');
        $('#siguiente-btn').show();
    });

    $(document).on('click', '#siguiente-btn', function () {
        preguntaActual++;
        if (preguntaActual < preguntasAleatorias.length) {
            mostrarPregunta();
        } else {
            mostrarResultado();
        }
    });

    function mostrarResultado() {
        $('#quiz-content').html(`
            <div class="text-center">
                <h2>¡Quiz finalizado!</h2>
                <p class="fs-4">Tu puntaje: <strong>${puntaje} / ${preguntasAleatorias.length}</strong></p>
                <button id="reiniciar-btn" class="btn btn-primary mt-3">Reiniciar Quiz</button>
            </div>
        `);
        if ($('body').hasClass('dark-mode')) {
            $('#quiz-app').addClass('dark-mode');
        } else {
            $('#quiz-app').removeClass('dark-mode');
        }
        quizIniciado = false;
    }

    $(document).on('click', '#reiniciar-btn', function () {
        preguntaActual = 0;
        puntaje = 0;
        quizIniciado = true;
        preguntasAleatorias = mezclarPreguntas(preguntas);
        mostrarPregunta();
    });
});
