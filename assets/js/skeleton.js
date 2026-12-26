/* =========================================================
   Skeleton loading compartido - Arcadia Nocturne.
   Monta el esqueleto segun data-skeleton en el overlay.
   hide() espera un minimo de 2.2 s desde que arranca el
   script para que el esqueleto se vea aunque todo vaya
   rapido, y se desvanece cuando la pagina esta lista.
   Tipos: dashboard | hub | challenge | chat | course |
          profile | store | collection | ranking | article |
          inbox | sandbox | landing | admin
   ========================================================= */
(function () {
    'use strict';

    var START = (window.performance && performance.now) ? performance.now() : Date.now();
    var MIN_VISIBLE = 600;
    var HIDDEN = false;

    function rep(html, n) {
        var out = '';
        for (var i = 0; i < n; i++) out += html;
        return out;
    }

    function dashboard(hub) {
        return '' +
            '<div class="sk-shell">' +
                '<aside class="sk-side">' +
                    '<div class="sk sk-brand"></div>' +
                    '<div class="sk sk-avatar"></div>' +
                    '<div class="sk sk-line w60" style="margin:0 auto"></div>' +
                    '<div class="sk sk-pill"></div>' +
                    '<div class="sk-nav">' + rep('<div class="sk sk-navitem"></div>', 6) + '</div>' +
                '</aside>' +
                '<main class="sk-main">' +
                    '<div class="sk-top">' +
                        '<div class="sk sk-title"></div>' +
                        '<div class="sk-actions">' + rep('<div class="sk sk-btn"></div>', 4) + '</div>' +
                    '</div>' +
                    '<div class="sk sk-hero"></div>' +
                    '<div class="sk-cards' + (hub ? ' hub' : '') + '">' +
                        rep(
                            '<div class="sk-card">' +
                                '<div class="sk sk-art"></div>' +
                                '<div class="sk sk-line w70"></div>' +
                                '<div class="sk sk-line w50"></div>' +
                                '<div class="sk sk-bar"></div>' +
                                '<div class="sk sk-btnwide"></div>' +
                            '</div>', hub ? 6 : 4) +
                    '</div>' +
                '</main>' +
            '</div>';
    }

    function challenge() {
        return '' +
            '<div class="sk-shell sk-chal">' +
                '<div class="sk-chal-head">' +
                    '<div class="sk sk-btn"></div>' +
                    '<div class="sk sk-title" style="width:180px;height:28px"></div>' +
                    '<div class="sk sk-btn" style="width:130px;margin-left:auto"></div>' +
                '</div>' +
                '<div class="sk-chal-title">' +
                    '<div class="sk sk-line lg w40"></div>' +
                    '<div class="sk sk-line w55"></div>' +
                '</div>' +
                '<div class="sk-grid">' + rep('<div class="sk sk-node"></div>', 20) + '</div>' +
            '</div>';
    }

    function chat() {
        return '' +
            '<div class="sk-shell sk-chat">' +
                '<aside class="sk-side">' +
                    '<div class="sk sk-search"></div>' +
                    rep(
                        '<div class="sk-chat-row">' +
                            '<div class="sk sk-avatar sm"></div>' +
                            '<div class="sk-lines">' +
                                '<div class="sk sk-line w60"></div>' +
                                '<div class="sk sk-line w40"></div>' +
                            '</div>' +
                        '</div>', 8) +
                '</aside>' +
                '<main class="sk-chat-main">' +
                    '<div class="sk-chat-top">' +
                        '<div class="sk sk-avatar sm"></div>' +
                        '<div class="sk sk-line w30"></div>' +
                    '</div>' +
                    '<div class="sk-bubbles">' +
                        '<div class="sk sk-bubble" style="width:45%"></div>' +
                        '<div class="sk sk-bubble right" style="width:38%"></div>' +
                        '<div class="sk sk-bubble" style="width:52%"></div>' +
                        '<div class="sk sk-bubble right" style="width:30%"></div>' +
                        '<div class="sk sk-bubble" style="width:40%"></div>' +
                    '</div>' +
                    '<div class="sk sk-input"></div>' +
                '</main>' +
            '</div>';
    }

    function course() {
        return '' +
            '<div class="sk-shell sk-course">' +
                '<div class="sk-course-head">' +
                    '<div class="sk sk-btn"></div>' +
                    '<div class="sk sk-line w30"></div>' +
                    '<div class="sk sk-btn" style="margin-left:auto"></div>' +
                '</div>' +
                '<div class="sk-course-body">' +
                    '<main class="sk-course-main">' +
                        '<div class="sk-course-title">' +
                            '<div class="sk sk-course-icon"></div>' +
                            '<div class="sk-course-copy">' +
                                '<div class="sk sk-line lg w55"></div>' +
                                '<div class="sk sk-line w70"></div>' +
                                '<div class="sk sk-bar" style="margin-top:0.6rem"></div>' +
                            '</div>' +
                        '</div>' +
                        '<div class="sk-levels">' +
                            rep(
                                '<div class="sk-level">' +
                                    '<div class="sk sk-node-num"></div>' +
                                    '<div class="sk-level-copy">' +
                                        '<div class="sk sk-line w70"></div>' +
                                        '<div class="sk sk-line w40"></div>' +
                                    '</div>' +
                                    '<div class="sk sk-pillbtn"></div>' +
                                '</div>', 7) +
                        '</div>' +
                    '</main>' +
                    '<aside class="sk-course-side">' +
                        rep(
                            '<div class="sk-panel">' +
                                '<div class="sk sk-line w40"></div>' +
                                '<div class="sk sk-donut"></div>' +
                                '<div class="sk sk-line w70"></div>' +
                            '</div>', 3) +
                    '</aside>' +
                '</div>' +
            '</div>';
    }

    function profile() {
        return '' +
            '<div class="sk-shell">' +
                '<main class="sk-main sk-narrow">' +
                    '<div class="sk-top">' +
                        '<div class="sk sk-title"></div>' +
                        '<div class="sk-actions">' + rep('<div class="sk sk-btn"></div>', 3) + '</div>' +
                    '</div>' +
                    '<div class="sk-profile-head">' +
                        '<div class="sk sk-avatar lg"></div>' +
                        '<div class="sk-profile-copy">' +
                            '<div class="sk sk-line lg w50"></div>' +
                            '<div class="sk sk-line w35"></div>' +
                            '<div class="sk sk-pill"></div>' +
                        '</div>' +
                    '</div>' +
                    '<div class="sk-stats">' + rep('<div class="sk sk-stat"></div>', 4) + '</div>' +
                    '<div class="sk-cards">' + rep('<div class="sk-card"><div class="sk sk-art"></div><div class="sk sk-line w60"></div><div class="sk sk-line w40"></div></div>', 4) + '</div>' +
                '</main>' +
            '</div>';
    }

    function store() {
        return '' +
            '<div class="sk-shell">' +
                '<main class="sk-main">' +
                    '<div class="sk-top">' +
                        '<div class="sk sk-title"></div>' +
                        '<div class="sk sk-balance"></div>' +
                    '</div>' +
                    '<div class="sk sk-line w25"></div>' +
                    '<div class="sk-cards hub">' +
                        rep(
                            '<div class="sk-card sk-store-card">' +
                                '<div class="sk sk-avatar"></div>' +
                                '<div class="sk sk-line w60"></div>' +
                                '<div class="sk sk-line w40"></div>' +
                                '<div class="sk sk-btnwide"></div>' +
                            '</div>', 8) +
                    '</div>' +
                '</main>' +
            '</div>';
    }

    function collection() {
        return '' +
            '<div class="sk-shell">' +
                '<main class="sk-main">' +
                    '<div class="sk-top">' +
                        '<div class="sk sk-title"></div>' +
                        '<div class="sk sk-balance"></div>' +
                    '</div>' +
                    '<div class="sk-cards hub">' +
                        rep(
                            '<div class="sk-card sk-achievement">' +
                                '<div class="sk sk-badge"></div>' +
                                '<div class="sk sk-line w60"></div>' +
                                '<div class="sk sk-line w80"></div>' +
                                '<div class="sk sk-line w40"></div>' +
                            '</div>', 9) +
                    '</div>' +
                '</main>' +
            '</div>';
    }

    function ranking() {
        return '' +
            '<div class="sk-shell">' +
                '<main class="sk-main">' +
                    '<div class="sk-top">' +
                        '<div class="sk sk-title"></div>' +
                        '<div class="sk sk-btn"></div>' +
                    '</div>' +
                    '<div class="sk-podium">' +
                        '<div class="sk sk-podium-item"></div>' +
                        '<div class="sk sk-podium-item tall"></div>' +
                        '<div class="sk sk-podium-item"></div>' +
                    '</div>' +
                    '<div class="sk-panel">' +
                        rep(
                            '<div class="sk-rank-row">' +
                                '<div class="sk sk-node-num"></div>' +
                                '<div class="sk sk-avatar sm"></div>' +
                                '<div class="sk sk-line w50"></div>' +
                                '<div class="sk sk-line w15"></div>' +
                            '</div>', 7) +
                    '</div>' +
                '</main>' +
            '</div>';
    }

    function article() {
        return '' +
            '<div class="sk-shell">' +
                '<main class="sk-main sk-narrow">' +
                    '<div class="sk-article-head">' +
                        '<div class="sk sk-pill"></div>' +
                        '<div class="sk sk-line xl w70"></div>' +
                        '<div class="sk sk-line w50"></div>' +
                    '</div>' +
                    '<div class="sk-cards">' + rep('<div class="sk sk-stat"></div>', 4) + '</div>' +
                    '<div class="sk-panel">' +
                        rep('<div class="sk sk-line w80"></div>', 5) +
                    '</div>' +
                '</main>' +
            '</div>';
    }

    function inbox() {
        return '' +
            '<div class="sk-shell sk-chat">' +
                '<aside class="sk-side">' +
                    '<div class="sk sk-brand"></div>' +
                    '<div class="sk sk-avatar"></div>' +
                    '<div class="sk sk-line w60" style="margin:0 auto"></div>' +
                    '<div class="sk-nav">' + rep('<div class="sk sk-navitem"></div>', 5) + '</div>' +
                '</aside>' +
                '<main class="sk-chat-main">' +
                    '<div class="sk-chat-top">' +
                        '<div class="sk sk-title" style="width:200px;height:28px"></div>' +
                    '</div>' +
                    '<div class="sk-bubbles">' +
                        rep(
                            '<div class="sk-chat-row sk-inbox-row">' +
                                '<div class="sk sk-avatar sm"></div>' +
                                '<div class="sk-lines">' +
                                    '<div class="sk sk-line w50"></div>' +
                                    '<div class="sk sk-line w70"></div>' +
                                '</div>' +
                            '</div>', 7) +
                    '</div>' +
                '</main>' +
            '</div>';
    }

    function sandbox() {
        return '' +
            '<div class="sk-shell sk-sandbox">' +
                '<aside class="sk-side">' +
                    '<div class="sk sk-brand"></div>' +
                    '<div class="sk sk-line w40"></div>' +
                    '<div class="sk-nav">' + rep('<div class="sk sk-navitem"></div>', 3) + '</div>' +
                    '<div class="sk sk-input" style="margin-top:auto"></div>' +
                '</aside>' +
                '<main class="sk-main">' +
                    '<div class="sk-top">' +
                        '<div class="sk sk-line w20"></div>' +
                        '<div class="sk sk-btn" style="width:110px"></div>' +
                    '</div>' +
                    '<div class="sk-split">' +
                        '<div class="sk sk-code"></div>' +
                        '<div class="sk sk-code"></div>' +
                    '</div>' +
                '</main>' +
            '</div>';
    }

    function landing() {
        return '' +
            '<div class="sk-shell sk-landing">' +
                '<main class="sk-landing-wrap">' +
                    '<div class="sk-landing-panel">' +
                        '<div class="sk sk-line w30"></div>' +
                        '<div class="sk sk-line xl w70"></div>' +
                        '<div class="sk sk-line w80"></div>' +
                        '<div class="sk sk-line w60"></div>' +
                    '</div>' +
                    '<div class="sk-landing-panel">' +
                        '<div class="sk sk-line lg w50" style="margin:0 auto"></div>' +
                        '<div class="sk sk-avatar"></div>' +
                        '<div class="sk sk-input"></div>' +
                        '<div class="sk sk-input"></div>' +
                        '<div class="sk sk-btnwide"></div>' +
                    '</div>' +
                '</main>' +
            '</div>';
    }

    function admin() {
        return '' +
            '<div class="sk-shell sk-admin">' +
                '<div class="sk-admin-panel">' +
                    '<div class="sk sk-avatar"></div>' +
                    '<div class="sk sk-line lg w50" style="margin:0 auto"></div>' +
                    '<div class="sk sk-line w40" style="margin:0 auto"></div>' +
                    '<div class="sk sk-input"></div>' +
                    '<div class="sk sk-input"></div>' +
                    '<div class="sk sk-btnwide"></div>' +
                '</div>' +
            '</div>';
    }

    var BUILDERS = {
        dashboard: function () { return dashboard(false); },
        hub: function () { return dashboard(true); },
        challenge: challenge,
        chat: chat,
        course: course,
        profile: profile,
        store: store,
        collection: collection,
        ranking: ranking,
        article: article,
        inbox: inbox,
        sandbox: sandbox,
        landing: landing,
        admin: admin
    };

    function mount() {
        var nodes = document.querySelectorAll('[data-skeleton]');
        for (var i = 0; i < nodes.length; i++) {
            var el = nodes[i];
            if (el.getAttribute('data-skeleton-ready')) continue;
            var type = el.getAttribute('data-skeleton');
            var build = BUILDERS[type] || BUILDERS.dashboard;
            el.innerHTML = build();
            el.setAttribute('data-skeleton-ready', '1');
        }
    }

    function hide() {
        if (HIDDEN) return;
        HIDDEN = true;
        var now = (window.performance && performance.now) ? performance.now() : Date.now();
        var wait = Math.max(0, MIN_VISIBLE - (now - START));
        setTimeout(function () {
            var nodes = document.querySelectorAll('[data-skeleton]');
            for (var i = 0; i < nodes.length; i++) {
                var el = nodes[i];
                el.classList.add('sk-hide');
                (function (node) {
                    setTimeout(function () {
                        node.style.display = 'none';
                    }, 250);
                })(el);
            }
        }, wait);
    }

    window.PageSkeleton = { hide: hide, mount: mount };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mount);
    } else {
        mount();
    }
})();
