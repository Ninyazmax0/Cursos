// Profile Viewer - Supports viewing other users' profiles via URL parameters
// Usage: perfil_usuario.html?id=userId or perfil_usuario.html?user=userName

import { db } from './firebase-config.js';
import { doc, getDoc, collection, query, where, getDocs } from 'https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js';
import { getPredefinedProfile } from './predefined-profiles.js';
import { showGlobalToast } from './ui-utils.js';

export async function initProfileViewer() {
    // Check if viewing another user's profile via URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    const viewingUserId = urlParams.get('id') || urlParams.get('user');

    let user;
    let isViewingOtherProfile = false;
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');

    if (viewingUserId) {
        // Viewing a profile by URL parameter (may still be your own profile)
        user = await loadUserById(viewingUserId);

        if (!user) {
            showGlobalToast('Error 404', 'Usuario no encontrado.', 'error');
            setTimeout(() => window.location.href = 'leaderboard.html', 2000);
            return null;
        }

        const isSelf = !!(currentUser && user.id === currentUser.id);
        isViewingOtherProfile = !isSelf;

        if (!isSelf) {
            // Hide edit button only when viewing someone else
            const actionButtons = document.getElementById('action-buttons');
            if (actionButtons) {
                actionButtons.style.display = 'none';
            }

            // Add "Back to Leaderboard" link
            const backSlot = document.getElementById('profile-back-slot');
            if (backSlot) {
                backSlot.innerHTML = `
                    <a href="leaderboard.html" class="pf-back pf-back-alt">
                        <i data-lucide="arrow-left"></i>
                        Volver al ranking
                    </a>
                `;
                if (window.lucide) lucide.createIcons();
            } else {
                const profileCard = document.querySelector('.profile-card');
                if (profileCard) {
                    const backButton = document.createElement('div');
                    backButton.className = 'mb-4';
                    backButton.innerHTML = `
                        <button onclick="window.location.href='leaderboard.html'"
                                class="px-6 py-3 bg-accent/20 hover:bg-accent/30 text-accent rounded-lg transition font-semibold flex items-center gap-2">
                            <i data-lucide="arrow-left" class="w-5 h-5"></i> Volver al Ranking
                        </button>
                    `;
                    profileCard.insertBefore(backButton, profileCard.firstChild);
                    if (window.lucide) lucide.createIcons();
                }
            }
        }
    } else {
        // Viewing own profile
        if (!currentUser) {
            showGlobalToast('Error', 'Debes iniciar sesión para ver tu perfil.', 'error');
            window.location.href = 'index.html';
            return null;
        }

        user = await loadUserById(currentUser.id);

        if (!user) {
            showGlobalToast('Error 404', 'Usuario no encontrado en la base de datos.', 'error');
            window.location.href = 'index.html';
            return null;
        }
    }

    return { user, isViewingOtherProfile };
}

function mergeWithPredefined(predefined, data, id) {
    if (!predefined) return { ...data, id };

    return {
        ...predefined,
        ...data,
        id,
        isAdmin: true,
        rank: predefined.rank,
        equippedAura: data.equippedAura || predefined.equippedAura,
        achievements: Array.from(new Set([
            ...(predefined.achievements || []),
            ...(data.achievements || [])
        ]))
    };
}

async function loadUserById(userId) {
    const predefined = getPredefinedProfile(userId);

    // Firestore first: the database is the source of truth for editable fields.
    // Predefined profiles only fill in missing defaults and founder privileges.
    try {
        const userDoc = await getDoc(doc(db, 'users', userId));
        if (userDoc.exists()) {
            return mergeWithPredefined(predefined, userDoc.data(), userDoc.id);
        }
    } catch (error) {
        console.error('Error loading user by ID:', error);
    }

    // Try to find by name
    try {
        const usersRef = collection(db, 'users');
        const q = query(usersRef, where('name', '==', userId));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
            const userDoc = querySnapshot.docs[0];
            return mergeWithPredefined(predefined, userDoc.data(), userDoc.id);
        }
    } catch (error) {
        console.error('Error loading user by name:', error);
    }

    // Offline / missing document fallback for founders
    return predefined;
}
