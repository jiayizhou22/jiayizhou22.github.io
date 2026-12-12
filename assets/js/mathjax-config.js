// Render article mathematics without touching navigation or code examples.
window.MathJax = {
    tex: {
        inlineMath: [['$', '$'], ['\\(', '\\)']],
        displayMath: [['$$', '$$'], ['\\[', '\\]']],
        processEscapes: true,
        packages: ['base', 'ams', 'newcommand', 'noundefined', 'configmacros']
    },
    svg: { fontCache: 'global' },
    startup: { elements: ['.main-content'] },
    options: { enableMenu: false }
};
