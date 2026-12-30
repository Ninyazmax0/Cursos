// ========================================
// EDITOR DE PERFILES - Profile Editing System
// ========================================
// Sistema para editar bio, tags, avatar y redes sociales de usuarios

import { db } from './firebase-config.js';
import { doc, getDoc, setDoc } from 'https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js';
import { uploadToFirebaseStorage } from './firebase-storage.js';
import { showGlobalToast } from './ui-utils.js';

// Escapado HTML para prevenir XSS (texto de usuario insertado en el DOM)
function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str ?? '';
    return div.innerHTML;
}

function fallbackAvatar(name) {
    return 'https://ui-avatars.com/api/?name=' + encodeURIComponent(name || 'Estudiante') + '&background=1a1b26&color=c0caf5';
}

let currentTags = [];
let uploadedAvatarDataUrl = null;
let originalAvatarSrc = '';

// Mostrar modal de edición
export async function openEditProfileModal(userData) {
    let user = { ...(userData || {}) };

    // Refrescar desde Firestore para no editar datos viejos de localStorage
    if (user.id) {
        try {
            const snap = await getDoc(doc(db, 'users', user.id));
            if (snap.exists()) user = { ...user, ...snap.data(), id: snap.id };
        } catch (error) {
            console.warn('No se pudo refrescar el perfil desde Firestore:', error);
        }
    }

    document.getElementById('edit-profile-modal')?.remove();
    uploadedAvatarDataUrl = null;
    currentTags = Array.isArray(user.tags) ? user.tags.slice(0, 5) : [];
    originalAvatarSrc = user.avatar || fallbackAvatar(user.name);

    const socialFields = [
        { key: 'github', icon: 'github', label: 'GitHub', ph: 'usuario' },
        { key: 'instagram', icon: 'instagram', label: 'Instagram', ph: '@usuario' },
        { key: 'twitter', icon: 'twitter', label: 'Twitter / X', ph: '@usuario' },
        { key: 'linkedin', icon: 'linkedin', label: 'LinkedIn', ph: 'usuario' },
        { key: 'website', icon: 'link', label: 'Sitio web', ph: 'https://…' }
    ];

    const modalHTML = `
        <div id="edit-profile-modal" class="pf-modal" role="dialog" aria-modal="true" aria-labelledby="pf-edit-title">
            <div class="pf-modal-panel">
                <header class="pf-modal-head">
                    <div>
                        <p class="pf-kicker">Archivo / identidad</p>
                        <h2 id="pf-edit-title">Editar perfil</h2>
                        <p class="pf-modal-sub">Tu historia, tus habilidades, tu avatar y tus enlaces.</p>
                    </div>
                    <button type="button" class="pf-icon-btn" onclick="closeEditProfileModal()" aria-label="Cerrar">
                        <i data-lucide="x"></i>
                    </button>
                </header>

                <form id="edit-profile-form" class="pf-modal-body" novalidate>
                    <section class="pf-field">
                        <div class="pf-field-head">
                            <label for="edit-bio">Tu historia</label>
                            <span><span id="bio-count">0</span>/200</span>
                        </div>
                        <textarea
                            id="edit-bio"
                            maxlength="200"
                            rows="3"
                            class="pf-textarea"
                            placeholder="Escribe algo que te represente…"
                        >${escapeHtml(user.bio || '')}</textarea>
                    </section>

                    <section class="pf-field">
                        <div class="pf-field-head">
                            <label for="new-tag-input">Habilidades</label>
                            <span>Máx. 5</span>
                        </div>
                        <div class="pf-tag-editor">
                            <div id="tags-container" class="pf-tags"></div>
                            <div class="pf-tag-row">
                                <input
                                    type="text"
                                    id="new-tag-input"
                                    maxlength="20"
                                    class="pf-input"
                                    placeholder="Escribe una habilidad y pulsa Enter…"
                                    autocomplete="off"
                                >
                                <button type="button" onclick="addTag()" class="pf-mini-btn">Añadir</button>
                            </div>
                        </div>
                    </section>

                    <section class="pf-field">
                        <div class="pf-field-head">
                            <span>Avatar</span>
                            <span>JPG, PNG o WebP</span>
                        </div>
                        <div class="pf-avatar-editor">
                            <div class="pf-avatar-current">
                                <img id="avatar-current" src="${escapeHtml(originalAvatarSrc)}" alt="Avatar actual">
                            </div>
                            <div class="pf-avatar-controls">
                                <div class="pf-upload-row">
                                    <label for="avatar-upload" class="pf-file-btn">
                                        <i data-lucide="upload"></i>
                                        Subir imagen
                                    </label>
                                    <input type="file" id="avatar-upload" accept="image/*" class="hidden" onchange="handleAvatarUpload(event)">
                                    <span id="upload-status" class="pf-upload-status"></span>
                                </div>

                                <div id="avatar-preview-container" class="pf-upload-preview hidden">
                                    <img id="avatar-preview" alt="Vista previa">
                                    <span>Nueva imagen lista para guardar</span>
                                    <button type="button" onclick="clearAvatarUpload()" class="pf-link-btn">Quitar</button>
                                </div>

                                <div id="avatar-selector" class="pf-avatar-options"></div>

                                <input
                                    type="url"
                                    id="edit-avatar-url"
                                    class="pf-input"
                                    value="${escapeHtml(user.avatar && user.avatar.startsWith('http') ? user.avatar : '')}"
                                    placeholder="O pega una URL: https://…"
                                    autocomplete="off"
                                >
                            </div>
                        </div>
                    </section>

                    <section class="pf-field">
                        <div class="pf-field-head">
                            <span>Redes sociales</span>
                            <span>Opcional</span>
                        </div>
                        <div class="pf-social-editor">
                            ${socialFields.map(({ key, icon, label, ph }) => `
                                <div class="pf-social-row">
                                    <span class="pf-social-row-icon"><i data-lucide="${icon}"></i></span>
                                    <div class="pf-social-row-body">
                                        <label for="edit-${key}">${label}</label>
                                        <input
                                            type="text"
                                            id="edit-${key}"
                                            value="${escapeHtml(user.socialLinks?.[key] || '')}"
                                            placeholder="${ph}"
                                            autocomplete="off"
                                        >
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </section>

                    <input type="hidden" id="edit-frame-input" value="${escapeHtml(user.equippedAura || 'aura-none')}">
                    <p id="edit-profile-error" class="pf-form-error hidden" role="alert"></p>
                </form>

                <footer class="pf-modal-foot">
                    <button type="button" class="pf-btn pf-btn-ghost" onclick="closeEditProfileModal()">Cancelar</button>
                    <button type="submit" form="edit-profile-form" id="save-profile-btn" class="pf-btn pf-btn-primary">
                        Guardar cambios
                    </button>
                </footer>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);

    if (typeof lucide !== 'undefined') lucide.createIcons();

    // Avatares predefinidos (si el proyecto los define)
    import('./predefined-profiles.js').then(({ PREDEFINED_AVATARS }) => {
        const avatarSelector = document.getElementById('avatar-selector');
        if (!avatarSelector || !Array.isArray(PREDEFINED_AVATARS) || PREDEFINED_AVATARS.length === 0) return;

        avatarSelector.innerHTML = PREDEFINED_AVATARS.map(av => `
            <img src="${escapeHtml(av.url)}" alt="${escapeHtml(av.name)}" title="${escapeHtml(av.name)}" data-avatar-url="${escapeHtml(av.url)}">
        `).join('');

        avatarSelector.querySelectorAll('img[data-avatar-url]').forEach(img => {
            img.addEventListener('click', () => {
                const url = img.getAttribute('data-avatar-url');
                const urlInput = document.getElementById('edit-avatar-url');
                const current = document.getElementById('avatar-current');
                if (urlInput) urlInput.value = url;
                if (current) current.src = url;
                uploadedAvatarDataUrl = null;
            });
        });
    }).catch(() => {});

    // Contador de bio
    const bioTextarea = document.getElementById('edit-bio');
    const bioCount = document.getElementById('bio-count');
    if (bioTextarea && bioCount) {
        const syncCount = () => { bioCount.textContent = bioTextarea.value.length; };
        syncCount();
        bioTextarea.addEventListener('input', syncCount);
    }

    // Vista previa al cambiar la URL
    const urlInput = document.getElementById('edit-avatar-url');
    if (urlInput) {
        urlInput.addEventListener('input', () => {
            const value = urlInput.value.trim();
            const current = document.getElementById('avatar-current');
            if (!value) {
                if (current) current.src = originalAvatarSrc;
                uploadedAvatarDataUrl = null;
                return;
            }
            if (current && /^https?:\/\//i.test(value)) current.src = value;
        });
    }

    // Enter en el campo de etiquetas: añadir, no enviar el formulario
    const tagInput = document.getElementById('new-tag-input');
    if (tagInput) {
        tagInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                window.addTag();
            }
        });
    }

    renderTags();

    // Enviar formulario
    const form = document.getElementById('edit-profile-form');
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            await saveProfileChanges(user.id);
        });
    }

    // Cerrar con Escape o clic en el fondo
    const modal = document.getElementById('edit-profile-modal');
    if (modal) {
        const onKey = (e) => {
            if (e.key === 'Escape') closeEditProfileModal();
        };
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeEditProfileModal();
        });
        document.addEventListener('keydown', onKey);
        modal._pfKeyHandler = onKey;
    }
}

// Cerrar modal
window.closeEditProfileModal = function () {
    const modal = document.getElementById('edit-profile-modal');
    if (modal) {
        if (modal._pfKeyHandler) document.removeEventListener('keydown', modal._pfKeyHandler);
        modal.remove();
    }
    uploadedAvatarDataUrl = null;
};

// Agregar tag
window.addTag = function () {
    const input = document.getElementById('new-tag-input');
    if (!input) return;

    const tag = input.value.trim().replace(/\s+/g, ' ').slice(0, 20);
    if (!tag) return;

    if (currentTags.length >= 5) {
        showGlobalToast('Límite alcanzado', 'Puedes tener como máximo 5 etiquetas.', 'warning');
        return;
    }
    if (currentTags.some(t => t.toLowerCase() === tag.toLowerCase())) {
        showGlobalToast('Etiqueta repetida', 'Esa etiqueta ya está en tu perfil.', 'warning');
        return;
    }

    currentTags.push(tag);
    input.value = '';
    input.focus();
    renderTags();
};

// Remover tag
window.removeTag = function (tag) {
    currentTags = currentTags.filter(t => t !== tag);
    renderTags();
};

// Renderizar tags
export function renderTags() {
    const container = document.getElementById('tags-container');
    if (!container) return;

    container.innerHTML = '';

    currentTags.forEach(tag => {
        const chip = document.createElement('span');
        chip.className = 'pf-tag pf-tag-editable';

        const label = document.createElement('span');
        label.textContent = tag;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'pf-tag-remove';
        btn.setAttribute('aria-label', `Eliminar etiqueta ${tag}`);
        btn.innerHTML = '<i data-lucide="x"></i>';
        btn.addEventListener('click', () => window.removeTag(tag));

        chip.appendChild(label);
        chip.appendChild(btn);
        container.appendChild(chip);
    });

    if (typeof lucide !== 'undefined') lucide.createIcons();
}

// Guardar cambios
export async function saveProfileChanges(userId) {
    const bioEl = document.getElementById('edit-bio');
    if (!bioEl) return;

    const saveBtn = document.getElementById('save-profile-btn');
    const errorEl = document.getElementById('edit-profile-error');
    const originalBtnHTML = saveBtn ? saveBtn.innerHTML : '';

    const setError = (message) => {
        if (!errorEl) return;
        errorEl.textContent = message;
        errorEl.classList.remove('hidden');
    };
    const clearError = () => errorEl?.classList.add('hidden');

    const bio = bioEl.value.trim();
    let avatarUrl = (document.getElementById('edit-avatar-url')?.value || '').trim();
    const github = (document.getElementById('edit-github')?.value || '').trim();
    const instagram = (document.getElementById('edit-instagram')?.value || '').trim();
    const twitter = (document.getElementById('edit-twitter')?.value || '').trim();
    const linkedin = (document.getElementById('edit-linkedin')?.value || '').trim();
    const website = (document.getElementById('edit-website')?.value || '').trim();

    // Si subió imagen, usar la versión comprimida
    if (uploadedAvatarDataUrl) avatarUrl = uploadedAvatarDataUrl;

    const updatedData = {
        bio,
        tags: [...currentTags],
        socialLinks: {
            github,
            instagram,
            twitter,
            linkedin,
            website
        },
        equippedAura: document.getElementById('edit-frame-input')?.value || 'aura-none'
    };
    if (avatarUrl) updatedData.avatar = avatarUrl;

    clearError();
    if (saveBtn) {
        saveBtn.disabled = true;
        saveBtn.innerHTML = '<span class="pf-spinner"></span> Guardando…';
    }

    try {
        // merge: true evita fallar si el documento aún no existe y no pisa campos ajenos
        await setDoc(doc(db, 'users', userId), updatedData, { merge: true });

        const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
        if (currentUser && currentUser.id === userId) {
            Object.assign(currentUser, updatedData);
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
        }

        // Logro: perfil actualizado (no debe bloquear el guardado)
        try {
            const { checkAchievement } = await import('./achievements.js');
            await checkAchievement('profile_updated');
        } catch (error) {
            console.warn('No se pudo comprobar el logro profile_updated:', error);
        }

        showGlobalToast('Perfil actualizado', 'Tus cambios se guardaron correctamente.', 'success');
        closeEditProfileModal();
        setTimeout(() => window.location.reload(), 650);
    } catch (error) {
        console.error('Error al guardar perfil:', error);
        setError('No se pudo guardar. Revisa tu conexión e intenta de nuevo.');
        showGlobalToast('Error al guardar', 'No se pudo actualizar tu perfil.', 'error');
        if (saveBtn) {
            saveBtn.disabled = false;
            saveBtn.innerHTML = originalBtnHTML;
            if (typeof lucide !== 'undefined') lucide.createIcons();
        }
    }
}

// Compatibilidad con llamadas antiguas
export function initializeModalTags(tags) {
    currentTags = Array.isArray(tags) ? tags.slice(0, 5) : [];
    renderTags();
}

// ========================================
// SUBIR IMAGEN DE PERFIL
// ========================================

window.handleAvatarUpload = async function (event) {
    const file = event.target.files[0];
    if (!file) return;

    const status = document.getElementById('upload-status');
    const setStatus = (text, cls = '') => {
        if (!status) return;
        status.textContent = text;
        status.className = 'pf-upload-status' + (cls ? ' ' + cls : '');
    };

    if (!file.type.startsWith('image/')) {
        setStatus('Formato no válido', 'is-error');
        showGlobalToast('Archivo no válido', 'Selecciona una imagen JPG, PNG o WebP.', 'warning');
        event.target.value = '';
        return;
    }

    if (file.size > 8 * 1024 * 1024) {
        setStatus('Imagen demasiado grande', 'is-error');
        showGlobalToast('Imagen demasiado grande', 'El máximo es 8 MB.', 'warning');
        event.target.value = '';
        return;
    }

    try {
        setStatus('Optimizando…');
        const base64 = await uploadToFirebaseStorage(file);
        uploadedAvatarDataUrl = base64;

        const preview = document.getElementById('avatar-preview');
        const previewContainer = document.getElementById('avatar-preview-container');
        const current = document.getElementById('avatar-current');

        if (preview) preview.src = base64;
        if (current) current.src = base64;
        if (previewContainer) previewContainer.classList.remove('hidden');
        setStatus('Imagen lista', 'is-ok');
    } catch (error) {
        console.error('Error procesando avatar:', error);
        setStatus('No se pudo procesar', 'is-error');
        showGlobalToast('Error', 'No se pudo procesar la imagen. Prueba con otra.', 'error');
        event.target.value = '';
    }
};

window.clearAvatarUpload = function () {
    uploadedAvatarDataUrl = null;
    const input = document.getElementById('avatar-upload');
    if (input) input.value = '';
    const previewContainer = document.getElementById('avatar-preview-container');
    if (previewContainer) previewContainer.classList.add('hidden');
    const status = document.getElementById('upload-status');
    if (status) {
        status.textContent = '';
        status.className = 'pf-upload-status';
    }
    const current = document.getElementById('avatar-current');
    if (current) current.src = originalAvatarSrc;
};
