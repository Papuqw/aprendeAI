document.getElementById('shareBtn').addEventListener('click', function() {
    if (navigator.share) {
        navigator.share({
            title: 'NUEVO MÉTODO: Gemini Pro gratis por 1 año',
            text: 'Aprende a obtener Gemini Pro GRATIS por 1 año con esta guía completa.',
            url: window.location.href
        }).catch(console.error);
    } else {
        alert('Comparte este enlace: ' + window.location.href);
    }
});