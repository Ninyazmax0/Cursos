import { serializeProject, parseProjectImport } from './vfs.js';

export function exportProject(project, documentRef = document) {
    const blob = new Blob([serializeProject(project)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = documentRef.createElement('a');
    link.href = url;
    link.download = 'arcadia-nucleo.arcadia.json';
    link.hidden = true;
    documentRef.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function readProjectFile(file) {
    if (!file || typeof file.size !== 'number') {
        throw new Error('Selecciona un proyecto .arcadia.json.');
    }
    if (file.size > 2 * 1024 * 1024) {
        throw new Error('El archivo de proyecto es demasiado grande.');
    }
    return parseProjectImport(await file.text());
}
