function googleTranslateElementInit() {
    new google.translate.TranslateElement({
        pageLanguage: 'es',
        includedLanguages: 'es,ca,en,fr,ar',
        layout: google.translate.TranslateElement.InlineLayout.SIMPLE,
        autoDisplay: false
    }, 'google_translate_element');
}
document.addEventListener("DOMContentLoaded", () => {
    const select = document.getElementById("custom-language-select");
    if (select) {
        select.addEventListener("change", () => {
            const lang = select.value;
            document.cookie = "googtrans=/es/" + lang + "; path=/";
            location.reload();
        });
    }
});
(function() {
    var gt = document.createElement('script');
    gt.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    document.body.appendChild(gt);
})();
