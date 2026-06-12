// js/app.js

// ==========================================
// 📝 LISTADO DE ESTUDIANTES 
// ==========================================
const ESTUDIANTES = [
    { nombre: 'Jorge Barnouti', tienda: 'juan', salon: '2DO GRADO' },
    { nombre: 'Thayler Cardenas', tienda: 'juan', salon: '2DO GRADO' },
    { nombre: 'Yineska Moya', tienda: 'juan', salon: '2DO GRADO' },
    { nombre: 'Andrea García', tienda: 'juan', salon: '2DO GRADO' },
    { nombre: 'Daniel Carrero', tienda: 'juan', salon: '2DO GRADO' },
    { nombre: 'Santiago Martínez', tienda: 'juan', salon: '4TO GRADO' },
    { nombre: 'Thayna Marcano', tienda: 'juan', salon: '5TO GRADO' },
    { nombre: 'Isabella Deluques', tienda: 'juan', salon: '6TO GRADO' },
    { nombre: 'Thiago Moya', tienda: 'juan', salon: '6TO GRADO' },
    { nombre: 'Samuel Colina', tienda: 'juan', salon: '1ER AÑO' },
    { nombre: 'Abdiel Castillo', tienda: 'juan', salon: '1ER AÑO' },
    { nombre: 'Pedro Figueroa', tienda: 'juan', salon: '1ER AÑO' },
    { nombre: 'Simón Salazar', tienda: 'juan', salon: '1ER AÑO' },
    { nombre: 'Andrea Julio', tienda: 'juan', salon: '1ER AÑO' },
    { nombre: 'Xavier Garantón', tienda: 'juan', salon: '1ER AÑO' },
    { nombre: 'Yyeliannys Farias', tienda: 'juan', salon: '1ER AÑO' },
    { nombre: 'Camilo Adrián', tienda: 'juan', salon: '2DO AÑO' },
    { nombre: 'Adriana Fernández', tienda: 'juan', salon: '2DO AÑO' },
    { nombre: 'Mircec Zambrano', tienda: 'juan', salon: '2DO AÑO' },
    { nombre: 'Miguel Villarroel', tienda: 'juan', salon: '2DO AÑO' },
    { nombre: 'Antonella Ramos', tienda: 'juan', salon: '2DO AÑO' },
    { nombre: 'Sofia Naar', tienda: 'juan', salon: '3ER AÑO' },
    { nombre: 'Lushia Salazar', tienda: 'juan', salon: '3ER AÑO' },
    { nombre: 'Brian Salazar', tienda: 'juan', salon: '3ER AÑO' },
    { nombre: 'Joseph Silva', tienda: 'juan', salon: '3ER AÑO' },
    { nombre: 'Jesús Pedroza', tienda: 'juan', salon: '3ER AÑO' },
    { nombre: 'Michelle Rodríguez', tienda: 'juan', salon: '4TO AÑO' },
    { nombre: 'Sofía González', tienda: 'juan', salon: '4TO AÑO' },
    { nombre: 'Fabián Ávila', tienda: 'juan', salon: '4TO AÑO' },
    { nombre: 'Aldamir Moraos', tienda: 'juan', salon: '5TO AÑO' },
    { nombre: 'Ángelo Rodríguez', tienda: 'juan', salon: '5TO AÑO' },
    { nombre: 'Emperatriz Gavidia', tienda: 'juan', salon: '5TO AÑO' },
    { nombre: 'Camila Figueroa', tienda: 'juan', salon: '5TO AÑO' },
    { nombre: 'Eloy Lugo', tienda: 'juan', salon: '5TO AÑO' },
    { nombre: 'Camila Marcano', tienda: 'juan', salon: '5TO AÑO' },
    
    { nombre: 'Sophia Loaiza', tienda: 'mateo', salon: '1ER GRADO' },
    { nombre: 'Axel García', tienda: 'mateo', salon: '2DO GRADO' },
    { nombre: 'Nicolle Rodríguez', tienda: 'mateo', salon: '2DO GRADO' },
    { nombre: 'Yadiel Oliveros', tienda: 'mateo', salon: '2DO GRADO' },
    { nombre: 'Andrés Becerra', tienda: 'mateo', salon: '3ER GRADO' },
    { nombre: 'Diego Moreno', tienda: 'mateo', salon: '4TO GRADO' },
    { nombre: 'Lucas Guerra', tienda: 'mateo', salon: '4TO GRADO' },
    { nombre: 'Valeria Rodríguez', tienda: 'mateo', salon: '6TO GRADO' },
    { nombre: 'Fiorella Esperandio', tienda: 'mateo', salon: '6TO GRADO' },
    { nombre: 'Mario Rosas', tienda: 'mateo', salon: '6TO GRADO' },
    { nombre: 'Abraham Rangel', tienda: 'mateo', salon: '1ER AÑO' },
    { nombre: 'Johan Velásquez', tienda: 'mateo', salon: '1ER AÑO' },
    { nombre: 'Mariec Guevara', tienda: 'mateo', salon: '1ER AÑO' },
    { nombre: 'Austin Boadas', tienda: 'mateo', salon: '1ER AÑO' },
    { nombre: 'Abel Narváez', tienda: 'mateo', salon: '1ER AÑO' },
    { nombre: 'Luis Luna', tienda: 'mateo', salon: '1ER AÑO' },
    { nombre: 'Anarella Reyes', tienda: 'mateo', salon: '1ER AÑO' },
    { nombre: 'Lucianne Laborí', tienda: 'mateo', salon: '2DO AÑO' },
    { nombre: 'Mariana Rodríguez', tienda: 'mateo', salon: '2DO AÑO' },
    { nombre: 'Yeliannys Millán', tienda: 'mateo', salon: '2DO AÑO' },
    { nombre: 'Issabella García', tienda: 'mateo', salon: '2DO AÑO' },
    { nombre: 'Rafael Romero', tienda: 'mateo', salon: '2DO AÑO' },
    { nombre: 'Vidalis Landaeta', tienda: 'mateo', salon: '2DO AÑO' },
    { nombre: 'Bárbara Abreu', tienda: 'mateo', salon: '3ER AÑO' },
    { nombre: 'Jeremy Figueroa', tienda: 'mateo', salon: '3ER AÑO' },
    { nombre: 'Eduardo Machado', tienda: 'mateo', salon: '3ER AÑO' },
    { nombre: 'Erick Valladares', tienda: 'mateo', salon: '4TO AÑO' },
    { nombre: 'Wilmary García', tienda: 'mateo', salon: '4TO AÑO' },
    { nombre: 'Adalmary Landaeta', tienda: 'mateo', salon: '4TO AÑO' },
    { nombre: 'Fabián García', tienda: 'mateo', salon: '5TO AÑO' },
    { nombre: 'Johander Valladares', tienda: 'mateo', salon: '5TO AÑO' },
    { nombre: 'Ángel Fajardo', tienda: 'mateo', salon: '5TO AÑO' },
    { nombre: 'Hellen Acosta', tienda: 'mateo', salon: '5TO AÑO' },
    { nombre: 'Ariadna Rojas', tienda: 'mateo', salon: '5TO AÑO' },
    { nombre: 'Samuel Luna', tienda: 'mateo', salon: '5TO AÑO' },
    
    { nombre: 'Alejandra Malaver', tienda: 'marcos', salon: '2DO GRADO' },
    { nombre: 'Francisco Hernández', tienda: 'marcos', salon: '2DO GRADO' },
    { nombre: 'Franco Fermín', tienda: 'marcos', salon: '3ER GRADO' },
    { nombre: 'Fabricio Rodríguez', tienda: 'marcos', salon: '4TO GRADO' },
    { nombre: 'Diana Mendoza', tienda: 'marcos', salon: '5TO GRADO' },
    { nombre: 'Sebastián Malaver', tienda: 'marcos', salon: '6TO GRADO' },
    { nombre: 'Estefanía Pachecco', tienda: 'marcos', salon: '6TO GRADO' },
    { nombre: 'María Chávez', tienda: 'marcos', salon: '1ER AÑO' },
    { nombre: 'Fabricio Flores', tienda: 'marcos', salon: '1ER AÑO' },
    { nombre: 'Alejandra Frontado', tienda: 'marcos', salon: '1ER AÑO' },
    { nombre: 'Dereck Espinoza', tienda: 'marcos', salon: '1ER AÑO' },
    { nombre: 'Carlos Rodríguez', tienda: 'marcos', salon: '1ER AÑO' },
    { nombre: 'Fabián Mendoza', tienda: 'marcos', salon: '1ER AÑO' },
    { nombre: 'Sheyla Carrión', tienda: 'marcos', salon: '2DO AÑO' },
    { nombre: 'Hellen Hernández', tienda: 'marcos', salon: '2DO AÑO' },
    { nombre: 'Andrea Aguilera', tienda: 'marcos', salon: '2DO AÑO' },
    { nombre: 'Cristhofer Ramos', tienda: 'marcos', salon: '2DO AÑO' },
    { nombre: 'Cristal Codallo', tienda: 'marcos', salon: '2DO AÑO' },
    { nombre: 'Diego González', tienda: 'marcos', salon: '2DO AÑO' },
    { nombre: 'Emily Jiménez', tienda: 'marcos', salon: '3ER AÑO' },
    { nombre: 'Julieth Sánchez', tienda: 'marcos', salon: '3ER AÑO' },
    { nombre: 'Luismerys Rodríguez', tienda: 'marcos', salon: '3ER AÑO' },
    { nombre: 'Luis Rojas', tienda: 'marcos', salon: '3ER AÑO' },
    { nombre: 'Andrés Luna', tienda: 'marcos', salon: '3ER AÑO' },
    { nombre: 'Christian Ramírez', tienda: 'marcos', salon: '3ER AÑO' },
    { nombre: 'Aquiles García', tienda: 'marcos', salon: '4TO AÑO' },
    { nombre: 'Juan Acosta', tienda: 'marcos', salon: '4TO AÑO' },
    { nombre: 'Santiago Guevara', tienda: 'marcos', salon: '4TO AÑO' },
    { nombre: 'Valeria Rodríguez', tienda: 'marcos', salon: '4TO AÑO' },
    { nombre: 'Anayle Figueroa', tienda: 'marcos', salon: '4TO AÑO' },
    { nombre: 'Angeline Ramírez', tienda: 'marcos', salon: '4TO AÑO' },
    
    { nombre: 'Rodolfo Cedeño', tienda: 'lucas', salon: '1ER GRADO' },
    { nombre: 'Eduard Núñez', tienda: 'lucas', salon: '3ER GRADO' },
    { nombre: 'Isael Silva', tienda: 'lucas', salon: '5TO GRADO' },
    { nombre: 'Cameron Castillejo', tienda: 'lucas', salon: '6TO GRADO' },
    { nombre: 'Ibrahinnys Laborí', tienda: 'lucas', salon: '6TO GRADO' },
    { nombre: 'Andrea Rodríguez', tienda: 'lucas', salon: '6TO GRADO' },
    { nombre: 'Fredmary Laborí', tienda: 'lucas', salon: '1ER AÑO' },
    { nombre: 'Ismel Indriago', tienda: 'lucas', salon: '1ER AÑO' },
    { nombre: 'Samuel Esparragoza', tienda: 'lucas', salon: '1ER AÑO' },
    { nombre: 'Jarvis López', tienda: 'lucas', salon: '1ER AÑO' },
    { nombre: 'Romaim Maestre', tienda: 'lucas', salon: '1ER AÑO' },
    { nombre: 'Samuel Gutiérrez', tienda: 'lucas', salon: '1ER AÑO' },
    { nombre: 'Juan Maldonado', tienda: 'lucas', salon: '2DO AÑO' },
    { nombre: 'Kimberly Caraballo', tienda: 'lucas', salon: '2DO AÑO' },
    { nombre: 'Sofia Rivas', tienda: 'lucas', salon: '2DO AÑO' },
    { nombre: 'Samantha García', tienda: 'lucas', salon: '2DO AÑO' },
    { nombre: 'Samantha Marín', tienda: 'lucas', salon: '3ER AÑO' },
    { nombre: 'Giannina Bellorín', tienda: 'lucas', salon: '3ER AÑO' },
    { nombre: 'Luis Cazorla', tienda: 'lucas', salon: '3ER AÑO' },
    { nombre: 'Clarise Masson', tienda: 'lucas', salon: '3ER AÑO' },
    { nombre: 'Marianyelis Jiménez', tienda: 'lucas', salon: '3ER AÑO' },
    { nombre: 'José Romero', tienda: 'lucas', salon: '3ER AÑO' },
    { nombre: 'Karmen Rojas', tienda: 'lucas', salon: '4TO AÑO' },
    { nombre: 'Dayana Puche', tienda: 'lucas', salon: '4TO AÑO' },
    { nombre: 'Santiago Mayora', tienda: 'lucas', salon: '4TO AÑO' },
    { nombre: 'Victoria Pachecco', tienda: 'lucas', salon: '5TO AÑO' },
    { nombre: 'Edinson Caraballo', tienda: 'lucas', salon: '5TO AÑO' },
    { nombre: 'Andrés Suniaga', tienda: 'lucas', salon: '5TO AÑO' }
];

const TIENDAS = {
    juan: { nombre: 'JUAN', colorClass: 'color-juan', logo: 'img/Juan.png', frase: 'El águila' },
    mateo: { nombre: 'MATEO', colorClass: 'color-mateo', logo: 'img/Mateo.png', frase: 'El ángel' },
    marcos: { nombre: 'MARCOS', colorClass: 'color-marcos', logo: 'img/Marcos.png', frase: 'El león' },
    lucas: { nombre: 'LUCAS', colorClass: 'color-lucas', logo: 'img/Lucas.png', frase: 'El toro' }
};

// ==========================================
// 📝 HISTORIAL DE PUNTOS
// ==========================================
const REGISTROS = [
    { fecha: '2026-MAY-15', tienda: 'juan', puntos: 150, motivo: 'PRIMER Lugar en FÚTBOL' },
    { fecha: '2026-MAY-15', tienda: 'mateo', puntos: 5, motivo: 'CUARTO Lugar en FÚTBOL' },
    { fecha: '2026-MAY-15', tienda: 'marcos', puntos: 75, motivo: 'SEGUNDO Lugar en FÚTBOL' },
    { fecha: '2026-MAY-15', tienda: 'lucas', puntos: 30, motivo: 'TERCER Lugar en FÚTBOL' },
    { fecha: '2026-MAY-15', tienda: 'juan', puntos: 30, motivo: 'TERCER Lugar en PELOTICA DE GOMA' },
    { fecha: '2026-MAY-15', tienda: 'mateo', puntos: 5, motivo: 'CUARTO Lugar en PELOTICA DE GOMA' },
    { fecha: '2026-MAY-15', tienda: 'marcos', puntos: 75, motivo: 'SEGUNDO Lugar en PELOTICA DE GOMA' },
    { fecha: '2026-MAY-15', tienda: 'lucas', puntos: 150, motivo: 'PRIMER Lugar en PELOTICA DE GOMA' },
    { fecha: '2026-MAY-16', tienda: 'marcos', puntos: 300, motivo: 'GANADOR de la BARRA BRAVA del DÍA DE LAS MADRES' },
    { fecha: '2026-MAY-16', tienda: 'mateo', puntos: 5, motivo: 'PARTICIPACIÓN en la BARRA BRAVA del DÍA DE LAS MADRES' },
    { fecha: '2026-MAY-16', tienda: 'lucas', puntos: 5, motivo: 'PARTICIPACIÓN en la BARRA BRAVA del DÍA DE LAS MADRES' },
    { fecha: '2026-MAY-16', tienda: 'juan', puntos: 5, motivo: 'PARTICIPACIÓN en la BARRA BRAVA del DÍA DE LAS MADRES' },
    { fecha: '2026-MAY-22', tienda: 'juan', puntos: 80, motivo: 'SEGUNDO Lugar en TRIVIA' },
    { fecha: '2026-MAY-22', tienda: 'mateo', puntos: 40, motivo: 'TERCER Lugar en TRIVIA' },
    { fecha: '2026-MAY-22', tienda: 'marcos', puntos: 10, motivo: 'CUARTO Lugar en TRIVIA' },
    { fecha: '2026-MAY-22', tienda: 'lucas', puntos: 200, motivo: 'PRIMER Lugar en TRIVIA' },
    { fecha: '2026-MAY-22', tienda: 'juan', puntos: 30, motivo: 'TERCER Lugar en FÚTBOL' },
    { fecha: '2026-MAY-22', tienda: 'mateo', puntos: 75, motivo: 'SEGUNDO Lugar en FÚTBOL' },
    { fecha: '2026-MAY-22', tienda: 'marcos', puntos: 150, motivo: 'PRIMER Lugar en FÚTBOL' },
    { fecha: '2026-MAY-22', tienda: 'lucas', puntos: 5, motivo: 'CUARTO Lugar en FÚTBOL' },
    { fecha: '2026-MAY-29', tienda: 'juan', puntos: 40, motivo: 'TERCER Lugar en TRIVIA (Empate)' },
    { fecha: '2026-MAY-29', tienda: 'mateo', puntos: 200, motivo: 'PRIMER Lugar en TRIVIA' },
    { fecha: '2026-MAY-29', tienda: 'marcos', puntos: 40, motivo: 'TERCER Lugar en TRIVIA (Empate)' },
    { fecha: '2026-MAY-29', tienda: 'lucas', puntos: 80, motivo: 'SEGUNDO Lugar en TRIVIA' },
    { fecha: '2026-MAY-29', tienda: 'juan', puntos: 5, motivo: 'CUARTO Lugar en AJEDREZ' },
    { fecha: '2026-MAY-29', tienda: 'mateo', puntos: 30, motivo: 'TERCER Lugar en AJEDREZ' },
    { fecha: '2026-MAY-29', tienda: 'marcos', puntos: 150, motivo: 'PRIMER Lugar en AJEDREZ (Empate)' },
    { fecha: '2026-MAY-29', tienda: 'lucas', puntos: 150, motivo: 'PRIMER Lugar en AJEDREZ (Empate)' },
    { fecha: '2026-MAY-29', tienda: 'juan', puntos: 30, motivo: 'TERCER Lugar en DAMAS CHINAS' },
    { fecha: '2026-MAY-29', tienda: 'mateo', puntos: 150, motivo: 'PRIMER Lugar en DAMAS CHINAS' },
    { fecha: '2026-MAY-29', tienda: 'marcos', puntos: 75, motivo: 'SEGUNDO Lugar en DAMAS CHINAS' },
    { fecha: '2026-MAY-29', tienda: 'lucas', puntos: 30, motivo: 'TERCER Lugar en DAMAS CHINAS' },
    { fecha: '2026-JUN-05', tienda: 'juan', puntos: 80, motivo: 'SEGUNDO Lugar en TRIVIA' },
    { fecha: '2026-JUN-05', tienda: 'mateo', puntos: 80, motivo: 'SEGUNDO Lugar en TRIVIA' },
    { fecha: '2026-JUN-05', tienda: 'marcos', puntos: 200, motivo: 'PRIMER Lugar en TRIVIA' },
    { fecha: '2026-JUN-05', tienda: 'lucas', puntos: 10, motivo: 'CUARTO Lugar en TRIVIA' },
    { fecha: '2026-JUN-05', tienda: 'juan', puntos: 75, motivo: 'SEGUNDO Lugar en PELOTICA DE GOMA' },
    { fecha: '2026-JUN-05', tienda: 'mateo', puntos: 5, motivo: 'CUARTO Lugar en PELOTICA DE GOMA' },
    { fecha: '2026-JUN-05', tienda: 'marcos', puntos: 150, motivo: 'PRIMER Lugar en PELOTICA DE GOMA' },
    { fecha: '2026-JUN-05', tienda: 'lucas', puntos: 30, motivo: 'TERCER Lugar en PELOTICA DE GOMA' },
    { fecha: '2026-JUN-12', tienda: 'juan', puntos: 80, motivo: 'SEGUNDO Lugar en TRIVIA' },
    { fecha: '2026-JUN-12', tienda: 'mateo', puntos: 30, motivo: 'TERCER Lugar en TRIVIA' },
    { fecha: '2026-JUN-12', tienda: 'marcos', puntos: 200, motivo: 'PRIMER Lugar en TRIVIA' },
    { fecha: '2026-JUN-12', tienda: 'lucas', puntos: 10, motivo: 'CUARTO Lugar en TRIVIA' }
];

// ==========================================
// ⚙️ LÓGICA INTERNA OPTIMIZADA
// ==========================================

// Optimización: Uso de reduce() para un cálculo más declarativo y funcional
function obtenerPuntosTotales() {
    return REGISTROS.reduce((totals, reg) => {
        if (totals[reg.tienda] !== undefined) {
            totals[reg.tienda] += reg.puntos;
        }
        return totals;
    }, { juan: 0, mateo: 0, marcos: 0, lucas: 0 });
}

// Optimización: Clonación y ordenamiento rápido sin instanciar múltiples objetos Date
function obtenerHistorialFiltrado(filtro = 'todos') {
    let historial = [...REGISTROS];
    
    if (filtro !== 'todos') {
        historial = historial.filter(reg => reg.tienda === filtro);
    }
    
    // Al usar el formato YYYY-MM-DD podemos comparar directamente los strings, es más veloz.
    return historial.sort((a, b) => b.fecha.localeCompare(a.fecha));
}

// Renderizado Tabla (para index.html)
function renderizarTabla() {
    const container = document.getElementById('tabla-cuerpo');
    if (!container) return;

    const puntos = obtenerPuntosTotales();
    
    // Optimización: Mapeo limpio y eliminación de lógica condicional pesada en el template
    const ranking = Object.keys(puntos)
        .map(key => ({ id: key, ...TIENDAS[key], puntos: puntos[key] }))
        .sort((a, b) => b.puntos - a.puntos);

    container.innerHTML = ranking.map((tienda, index) => `
        <div class="tarjeta-tienda" style="border-left: 4px solid var(--${tienda.colorClass})">
            <div class="info-tienda">
                <img src="${tienda.logo}" alt="${tienda.nombre}" class="logo-tienda" onerror="this.src='https://via.placeholder.com/50?text=?'">
                <div>
                    <span class="nombre-tienda ${tienda.colorClass}">#${index + 1} - ${tienda.nombre}</span>
                    <span class="subnombre-tienda">${tienda.frase}</span>
                </div>
            </div>
            <div class="puntos-tienda ${tienda.colorClass}">
                ${tienda.puntos}
            </div>
        </div>
    `).join('');
}

// Renderizado Historial (para historial.html)
function renderizarHistorial(filtro = 'todos') {
    const container = document.getElementById('lista-historial');
    if (!container) return;

    const historial = obtenerHistorialFiltrado(filtro);

    if (historial.length === 0) {
        container.innerHTML = `
            <div class="item-historial">
                <p class="texto-secundario">No hay registros para este filtro.</p>
            </div>`;
        return;
    }

    container.innerHTML = historial.map(reg => {
        const dataTienda = TIENDAS[reg.tienda];
        return `
            <div class="item-historial">
                <div class="info-tienda">
                    <div class="fecha-item">${reg.fecha}</div>
                    <div class="motivo-item">
                        <strong class="${dataTienda.colorClass}">${dataTienda.nombre}</strong> - ${reg.motivo}
                    </div>
                </div>
                <div class="detalle-item">
                    <span class="puntos-item ${dataTienda.colorClass}">+${reg.puntos}</span>
                </div>
            </div>
        `;
    }).join('');
}

// Inicialización automática unificada
document.addEventListener('DOMContentLoaded', () => {
    renderizarTabla();
    renderizarHistorial('todos');
});