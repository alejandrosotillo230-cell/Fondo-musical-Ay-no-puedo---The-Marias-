export function createFrasesState(initiallyEnabled = true) {
    let puedeMostrarFrases = initiallyEnabled;

    return {
        puedeMostrarFrases: () => puedeMostrarFrases,
        bloquear: () => { puedeMostrarFrases = false; },
        desbloquear: () => { puedeMostrarFrases = true; }
    };
}
