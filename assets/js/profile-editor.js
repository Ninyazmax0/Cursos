// ========================================
// EDITOR DE PERFILES - Profile Editing System
// ========================================
// Sistema para editar bio, tags y redes sociales de usuarios

import { db } from './firebase-config.js';
import { doc, updateDoc, getDoc } from 'https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js';

// Escapado HTML para prevenir XSS (texto de usuario insertado en el DOM)
function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str ?? '';
    return div.innerHTML;
}

// Mostrar modal de edición
export function openEditProfileModal(userData) {
    const modalHTML = `
        <div id="edit-profile-modal" class="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <div class="bg-[#1a1b2e] border border-[#2f3350] rounded-2xl w-full max-w-lg max-h-[90vh] overflow-hidden shadow-[0_0_60px_rgba(0,0,0,0.8)] flex flex-col">
                
                <!-- Header -->
                <div class="relative px-6 pt-6 pb-4 border-b border-[#2f3350] bg-[#1a1b2e]">
                    <div class="flex items-center justify-between">
                        <div class="flex items-center gap-3">
                            <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/25 to-pink-500/25 border border-purple-500/40 flex items-center justify-center">
                                <i data-lucide="pen-line" class="w-5 h-5 text-purple-400"></i>
                            </div>
                            <div>
                                <h2 class="text-lg font-bold text-white">Editar Identidad</h2>
                                <p class="text-xs text-gray-500">Personaliza tu perfil</p>
                            </div>
                        </div>
                        <button onclick="closeEditProfileModal()" class="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-all">
                            <i data-lucide="x" class="w-4 h-4"></i>
                        </button>
                    </div>
                </div>
                
                <!-- Scrollable Content -->
                <form id="edit-profile-form" class="flex-1 overflow-y-auto px-6 py-5 space-y-6">
                    
                    <!-- Bio -->
                    <div class="space-y-2">
                        <div class="flex items-center gap-2">
                            <i data-lucide="book-open" class="w-4 h-4 text-purple-400"></i>
                            <label class="text-xs font-bold text-gray-300 uppercase tracking-wider">Tu Historia</label>
                        </div>
                        <div class="relative">
                            <textarea
                                id="edit-bio"
                                maxlength="200"
                                rows="3"
                                class="w-full px-4 py-3 bg-[#24283b] border border-[#3b4060] rounded-xl text-sm text-gray-200 resize-none focus:outline-none focus:border-purple-500/60 focus:shadow-[0_0_12px_rgba(168,85,247,0.1)] transition-all placeholder-gray-600"
                                placeholder="Escribe algo legendario..."
                            >${escapeHtml(userData.bio || '')}</textarea>
                            <div class="absolute bottom-2 right-3 text-[10px] text-gray-600 font-mono">
                                <span id="bio-count">0</span>/200
                            </div>
                        </div>
                    </div>
                    
                    <!-- Tags -->
                    <div class="space-y-2">
                        <div class="flex items-center justify-between">
                            <div class="flex items-center gap-2">
                                <i data-lucide="tag" class="w-4 h-4 text-purple-400"></i>
                                <label class="text-xs font-bold text-gray-300 uppercase tracking-wider">Habilidades</label>
                            </div>
                            <span class="text-[10px] text-gray-600">Max 5</span>
                        </div>
                        <div class="bg-[#24283b] border border-[#3b4060] rounded-xl p-3 focus-within:border-purple-500/40 transition-all">
                            <div id="tags-container" class="flex flex-wrap gap-2 mb-2"></div>
                            <div class="flex items-center gap-2">
                                <input
                                    type="text"
                                    id="new-tag-input"
                                    maxlength="20"
                                    class="flex-1 bg-transparent border-none text-sm text-gray-200 placeholder-gray-600 focus:ring-0 p-0"
                                    placeholder="Escribe y presiona Enter..."
                                >
                                <button type="button" onclick="addTag()" class="text-[11px] font-bold text-purple-400 hover:text-purple-300 transition-colors px-2 py-1 rounded-lg hover:bg-purple-500/10">
                                    + AGREGAR
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Avatar -->
                    <div class="space-y-2">
                        <div class="flex items-center gap-2">
                            <i data-lucide="image" class="w-4 h-4 text-purple-400"></i>
                            <label class="text-xs font-bold text-gray-300 uppercase tracking-wider">Avatar</label>
                        </div>
                        
                        <div class="bg-[#24283b] border border-[#3b4060] rounded-xl p-4 space-y-3">
                            <!-- Predefined avatars -->
                            <div class="flex gap-2 overflow-x-auto pb-1" id="avatar-selector"></div>
                            
                            <!-- Upload -->
                            <div class="flex items-center gap-3">
                                <label for="avatar-upload" class="cursor-pointer flex items-center gap-2 px-3 py-2 bg-purple-500/15 hover:bg-purple-500/25 border border-purple-500/30 text-purple-400 rounded-lg text-xs font-medium transition-all">
                                    <i data-lucide="upload" class="w-3.5 h-3.5"></i>
                                    Subir imagen
                                </label>
                                <input type="file" id="avatar-upload" accept="image/*" class="hidden" onchange="handleAvatarUpload(event)">
                                <span id="upload-status" class="text-[11px] text-gray-500"></span>
                            </div>
                            
                            <!-- Preview -->
                            <div id="avatar-preview-container" class="hidden items-center gap-3 p-2 bg-[#1a1b2e] rounded-lg border border-[#3b4060]">
                                <img id="avatar-preview" class="w-10 h-10 rounded-full object-cover border-2 border-purple-500/50">
                                <div class="flex-1">
                                    <p class="text-[11px] text-gray-400">Vista previa</p>
                                    <button type="button" onclick="clearAvatarUpload()" class="text-[11px] text-red-400 hover:text-red-300">Eliminar</button>
                                </div>
                            </div>
                            
                            <!-- URL -->
                            <div class="flex items-center gap-2 bg-[#1a1b2e] border border-[#3b4060] rounded-lg px-3 py-2 focus-within:border-purple-500/40 transition-all">
                                <i data-lucide="link" class="w-3.5 h-3.5 text-gray-600"></i>
                                <input
                                    type="url"
                                    id="edit-avatar-url"
                                    value="${escapeHtml(userData.avatar && userData.avatar.startsWith('http') ? userData.avatar : '')}"
                                    class="flex-1 bg-transparent border-none text-xs text-gray-300 placeholder-gray-600 focus:ring-0 p-0"
                                    placeholder="https://..."
                                >
                            </div>
                        </div>
                        
                        <div class="flex items-center gap-2 px-1">
                            <i data-lucide="info" class="w-3 h-3 text-gray-600"></i>
                            <span class="text-[10px] text-gray-600">Los marcos se cambian desde "Mis Marcos"</span>
                        </div>
                        <input type="hidden" id="edit-frame-input" value="${escapeHtml(userData.equippedAura || 'aura-none')}">
                    </div>

                    <!-- Social Links -->
                    <div class="space-y-2">
                        <div class="flex items-center gap-2">
                            <i data-lucide="globe" class="w-4 h-4 text-purple-400"></i>
                            <label class="text-xs font-bold text-gray-300 uppercase tracking-wider">Redes Sociales</label>
                        </div>
                        <div class="space-y-2">
                            ${[
                                { key: 'github', icon: 'github', label: 'GitHub', ph: 'usuario' },
                                { key: 'instagram', icon: 'instagram', label: 'Instagram', ph: '@usuario' },
                                { key: 'twitter', icon: 'twitter', label: 'Twitter / X', ph: '@usuario' },
                                { key: 'linkedin', icon: 'linkedin', label: 'LinkedIn', ph: 'usuario' },
                                { key: 'website', icon: 'link', label: 'Sitio Web', ph: 'https://...' }
                            ].map(({ key, icon, label, ph }) => `
                                <div class="flex items-center gap-3 bg-[#24283b] border border-[#3b4060] rounded-xl px-3 py-2.5 focus-within:border-purple-500/50 focus-within:shadow-[0_0_10px_rgba(168,85,247,0.08)] transition-all group">
                                    <div class="w-8 h-8 rounded-lg bg-[#1a1b2e] border border-[#3b4060] flex items-center justify-center flex-shrink-0 group-focus-within:border-purple-500/40 transition-colors">
                                        <i data-lucide="${icon}" class="w-4 h-4 text-gray-500 group-focus-within:text-purple-400 transition-colors"></i>
                                    </div>
                                    <div class="flex-1 min-w-0">
                                        <p class="text-[10px] text-gray-600 font-medium mb-0.5">${label}</p>
                                        <input
                                            type="text"
                                            id="edit-${key}"
                                            value="${escapeHtml(userData.socialLinks?.[key] || '')}"
                                            class="w-full bg-transparent border-none text-sm text-gray-200 focus:ring-0 p-0 placeholder-gray-600 truncate"
                                            placeholder="${ph}"
                                        >
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                </form>
                
                <!-- Footer -->
                <div class="px-6 py-4 border-t border-[#2f3350] bg-[#1a1b2e]">
                    <div class="flex gap-3">
                        <button
                            type="button"
                            onclick="closeEditProfileModal()"
                            class="px-5 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 border border-[#3b4060] transition-all"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            form="edit-profile-form"
                            class="flex-1 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl text-sm font-bold hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:brightness-110 transition-all"
                        >
                            Guardar Cambios
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Populate Avatar Selector
    import('./predefined-profiles.js').then(({ PREDEFINED_AVATARS, PROFILE_AURAS }) => {
        // Avatars
        const avatarSelector = document.getElementById('avatar-selector');
        if(avatarSelector) {
            avatarSelector.innerHTML = PREDEFINED_AVATARS.map(av => `
                <img src="${av.url}" title="${av.name}" onclick="selectAvatar('${av.url}')" 
                     class="w-10 h-10 rounded-full cursor-pointer hover:scale-110 transition-transform border-2 border-transparent hover:border-purple-500">
            `).join('');
            
            window.selectAvatar = (url) => {
                document.getElementById('edit-avatar-url').value = url;
            };
        }

        // Auras/Frames
        const frameSelector = document.getElementById('frame-selector');
        if (frameSelector && PROFILE_AURAS) {
            // Solo mostrar marcos que el usuario POSEE
            const inventory = userData.inventory?.auras || [];
            
            frameSelector.innerHTML = PROFILE_AURAS.map(aura => {
                const isOwned = inventory.includes(aura.id) || aura.price === 0;
                if (!isOwned && aura.id !== 'aura-none') return '';

                if(aura.id === 'aura-none') {
                     return `
                        <div onclick="selectFrame('${aura.id}')" 
                             class="group relative w-20 h-20 rounded-xl border border-gray-700 hover:border-purple-500 cursor-pointer flex flex-col items-center justify-center gap-1 transition-all duration-300 hover:scale-110 hover:shadow-[0_0_12px_rgba(168,85,247,0.3)] ${userData.equippedAura === aura.id ? 'ring-2 ring-purple-500 bg-purple-500/20 shadow-[0_0_12px_rgba(168,85,247,0.3)]' : ''}"
                             id="frame-option-${aura.id}">
                            <i data-lucide="ban" class="w-5 h-5 text-gray-500 group-hover:text-purple-400 transition-colors"></i>
                            <span class="text-[10px] text-gray-400 group-hover:text-white transition-colors">Sin Marco</span>
                        </div>`;
                }
                return `
                <div onclick="selectFrame('${aura.id}')" 
                     class="group relative w-20 h-20 rounded-xl border border-gray-700 hover:border-purple-500 cursor-pointer flex flex-col items-center justify-center gap-1 transition-all duration-300 hover:scale-110 hover:shadow-[0_0_12px_rgba(168,85,247,0.3)] ${userData.equippedAura === aura.id ? 'ring-2 ring-purple-500 bg-purple-500/20 shadow-[0_0_12px_rgba(168,85,247,0.3)]' : ''}"
                     id="frame-option-${aura.id}">
                    <div class="w-10 h-10 rounded-full flex items-center justify-center overflow-hidden avatar-aura-container ${aura.cssClass} group-hover:scale-110 transition-transform duration-300">
                        <div class="w-5 h-5 bg-gray-600 rounded-full"></div>
                    </div>
                    <span class="text-[10px] text-gray-400 group-hover:text-white truncate max-w-full px-1">${aura.name}</span>
                </div>
            `}).join('');

            // Helper for frames
            window.selectFrame = (id) => {
                // Update Hidden Input for saving
                const input = document.getElementById('edit-frame-input');
                if(input) input.value = id;

                // Visual Feedback
                document.querySelectorAll('[id^="frame-option-"]').forEach(el => {
                    el.classList.remove('ring-2', 'ring-purple-500', 'bg-purple-500/20', 'shadow-[0_0_12px_rgba(168,85,247,0.3)]');
                });
                const selected = document.getElementById(`frame-option-${id}`);
                if(selected) selected.classList.add('ring-2', 'ring-purple-500', 'bg-purple-500/20', 'shadow-[0_0_12px_rgba(168,85,247,0.3)]');
            };
        }
    });

    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Re-init lucide icons inside modal
    setTimeout(() => {
        if (typeof lucide !== 'undefined') {
            const modal = document.getElementById('edit-profile-modal');
            if (modal) lucide.createIcons({ nodes: [modal] });
        }
    }, 50);
    
    // Contador de bio
    const bioTextarea = document.getElementById('edit-bio');
    const bioCount = document.getElementById('bio-count');
    bioCount.textContent = bioTextarea.value.length;
    bioTextarea.addEventListener('input', () => {
        bioCount.textContent = bioTextarea.value.length;
    });
    
    // Form submit
    document.getElementById('edit-profile-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        await saveProfileChanges(userData.id);
    });
}

// Cerrar modal
window.closeEditProfileModal = function() {
    const modal = document.getElementById('edit-profile-modal');
    if (modal) modal.remove();
};

// Agregar tag
let currentTags = [];
window.addTag = function() {
    const input = document.getElementById('new-tag-input');
    const tag = input.value.trim();
    
    if (!tag) return;
    if (currentTags.length >= 5) {
        alert('Máximo 5 etiquetas permitidas');
        return;
    }
    if (currentTags.includes(tag)) {
        alert('Esta etiqueta ya existe');
        return;
    }
    
    currentTags.push(tag);
    input.value = '';
    renderTags();
};

// Remover tag
window.removeTag = function(tag) {
    currentTags = currentTags.filter(t => t !== tag);
    renderTags();
};

// Renderizar tags
export function renderTags() {
    const container = document.getElementById('tags-container');
    if (!container) return console.warn('Tags container not found');

    container.innerHTML = ''; // Limpiar

    currentTags.forEach(tag => {
        const chip = document.createElement('span');
        chip.className = 'px-3 py-1 bg-accent/20 text-accent rounded-full text-sm flex items-center gap-2';
        chip.textContent = tag;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'hover:text-red-400';
        btn.setAttribute('aria-label', `Eliminar etiqueta ${tag}`);
        btn.innerHTML = '<i data-lucide="x" class="w-3 h-3"></i>';
        btn.addEventListener('click', () => removeTag(tag));

        chip.appendChild(btn);
        container.appendChild(chip);
    });

    if (typeof lucide !== 'undefined') {
        lucide.createIcons({ nodes: [container] });
    }
}

// Guardar cambios
export async function saveProfileChanges(userId) {
    const bio = document.getElementById('edit-bio').value.trim();
    let avatarUrl = document.getElementById('edit-avatar-url').value.trim();
    const github = document.getElementById('edit-github').value.trim();
    const instagram = document.getElementById('edit-instagram').value.trim();
    const twitter = document.getElementById('edit-twitter').value.trim();
    const linkedin = document.getElementById('edit-linkedin').value.trim();
    const website = document.getElementById('edit-website').value.trim();
    
    // Si subió imagen, usar ese URL
    if (uploadedAvatarDataUrl) {
        avatarUrl = uploadedAvatarDataUrl;
    }
    
    const updatedData = {
        bio,
        tags: currentTags,
        socialLinks: {
            github,
            instagram,
            twitter,
            linkedin,
            website
        },
        equippedAura: document.getElementById('edit-frame-input')?.value || 'aura-none',
        // Si hay URL de avatar manual o subida, actualizar
        ...(avatarUrl ? { avatar: avatarUrl } : {})
    };
    
    try {
        // Actualizar Firebase
        const userRef = doc(db, 'users', userId);
        await updateDoc(userRef, updatedData);
        
        // Actualizar localStorage
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if (currentUser && currentUser.id === userId) {
            Object.assign(currentUser, updatedData);
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
        }

        // Logro: perfil actualizado
        try {
            const { checkAchievement } = await import('./achievements.js');
            await checkAchievement('profile_updated');
        } catch (e) { /* el logro no debe bloquear el guardado */ }
        
        console.log('✅ Perfil actualizado');
        closeEditProfileModal();
        
        // Recargar página para ver cambios
        window.location.reload();
    } catch (error) {
        console.error('Error al guardar perfil:', error);
        alert('Error al guardar cambios. Intenta de nuevo.');
    }
}

// Inicializar tags del modal
export function initializeModalTags(tags) {
    currentTags = tags || [];
    renderTags();
}

// ========================================
// SUBIR IMAGEN DE PERFIL
// ========================================

let uploadedAvatarDataUrl = null;

window.handleAvatarUpload = function(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    // Validar tipo de archivo
    if (!file.type.startsWith('image/')) {
        alert('Por favor selecciona una imagen válida.');
        return;
    }
    
    // Validar tamaño (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
        alert('La imagen debe ser menor a 2MB.');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        uploadedAvatarDataUrl = e.target.result;
        
        // Mostrar preview
        const preview = document.getElementById('avatar-preview');
        const previewContainer = document.getElementById('avatar-preview-container');
        const status = document.getElementById('upload-status');
        
        if (preview && previewContainer) {
            preview.src = uploadedAvatarDataUrl;
            previewContainer.classList.remove('hidden');
            previewContainer.classList.add('flex');
            status.textContent = '✓ Imagen seleccionada';
            status.className = 'text-xs text-green-400';
        }
    };
    
    reader.readAsDataURL(file);
};

window.clearAvatarUpload = function() {
    uploadedAvatarDataUrl = null;
    document.getElementById('avatar-upload').value = '';
    document.getElementById('avatar-preview-container').classList.add('hidden');
    document.getElementById('avatar-preview-container').classList.remove('flex');
    document.getElementById('upload-status').textContent = '';
};
