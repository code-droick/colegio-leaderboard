// js/app.js

// ==========================================
// 📝 INSTRUCCIONES PARA EL ADMINISTRADOR:
// Para agregar puntos, simplemente agrega un 
// nuevo objeto al array de REGISTROS abajo.
// Ejemplo:
// { fecha: '2023-10-25', tienda: 'juan', puntos: 10, motivo: 'Ayudó en la misa' }
// ==========================================

const TIENDAS = {
    juan: { nombre: 'JUAN', colorClass: 'color-juan', logo: 'img/Juan.png', frase: 'El águila' },
    mateo: { nombre: 'MATEO', colorClass: 'color-mateo', logo: 'img/Mateo.png', frase: 'El ángel' },
    marcos: { nombre: 'MARCOS', colorClass: 'color-marcos', logo: 'img/Marcos.png', frase: 'El león' },
    lucas: { nombre: 'LUCAS', colorClass: 'color-lucas', logo: 'img/Lucas.png', frase: 'El toro' }
};

// ==========================================
// 📝 HISTORIAL DE PUNTOS (EDITA AQUÍ)
// ==========================================
const REGISTROS = [
    // Ejemplo de formato:
    // { fecha: '2023-10-25', tienda: 'juan', puntos: 10, motivo: 'Ejemplo de razón' }

    // --- PUNTOS A OBTENER ---
    // FUTBOL Y PELOTICA
    // PRIMER LUGAR: 150 puntos
    // SEGUNDO LUGAR: 75 puntos
    // TERCER LUGAR: 30 puntos
    // CUARTO LUGAR: 5 puntos

    // TRIVIA
    // PRIMER LUGAR: 200 puntos
    // SEGUNDO LUGAR: 80 puntos
    // TERCER LUGAR: 40 puntos
    // CUARTO LUGAR: 10 puntos
    
    // --- REEMPLAZA ESTO CON LOS DATOS REALES ---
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
    { fecha: '2026-JUN-12', tienda: 'lucas', puntos: 10, motivo: 'CUARTO Lugar en TRIVIA' },
    
];
// ==========================================

// --- LÓGICA INTERNA ---

function obtenerPuntosTotales() {
    const totals = { juan: 0, mateo: 0, marcos: 0, lucas: 0 };
    
    REGISTROS.forEach(reg => {
        if(totals[reg.tienda] !== undefined) {
            totals[reg.tienda] += reg.puntos;
        }
    });
    
    return totals;
}

// Nueva función que acepta filtro (opcional)
function obtenerHistorialFiltrado(filtro = 'todos') {
    let historial = [...REGISTROS];
    
    // Si hay un filtro específico, excluir esa tienda
    if (filtro !== 'todos') {
        historial = historial.filter(reg => reg.tienda === filtro);
    }
    
    // Ordenar por fecha (más reciente primero)
    return historial.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
}

// Renderizado Tabla (para index.html)
function renderizarTabla() {
    const container = document.getElementById('tabla-cuerpo');
    if(!container) return;

    const puntos = obtenerPuntosTotales();
    
    const ranking = Object.keys(puntos).map(key => {
        return { id: key, ...TIENDAS[key], puntos: puntos[key] };
    }).sort((a, b) => b.puntos - a.puntos);

    container.innerHTML = ranking.map((tienda, index) => `
        <div class="tarjeta-tienda" style="border-left: 4px solid var(--${tienda.id === 'juan' ? 'color-juan' : tienda.id === 'mateo' ? 'color-mateo' : tienda.id === 'marcos' ? 'color-marcos' : 'color-lucas'})">
            <div class="info-tienda">
                <img src="${tienda.logo}" alt="${tienda.nombre}" class="logo-tienda" onerror="this.src='https://via.placeholder.com/50?text=?''">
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
// Ahora acepta el parámetro 'filtro' para mostrar solo esa tienda
function renderizarHistorial(filtro = 'todos') {
    const container = document.getElementById('lista-historial');
    if(!container) return;

    const historial = obtenerHistorialFiltrado(filtro);
    const totales = obtenerPuntosTotales();

    if(historial.length === 0) {
        container.innerHTML = '<div class="item-historial"><p class="texto-secundario">No hay registros para este filtro.</p></div>';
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

// Inicialización automática
document.addEventListener('DOMContentLoaded', () => {
    if(document.getElementById('tabla-cuerpo')) renderizarTabla();
    if(document.getElementById('lista-historial')) renderizarHistorial('todos');
});