<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        <title inertia>{{ config('app.name', 'Laravel') }}</title>

        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />

        <!-- Leaflet CSS -->
        <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin="" />

        <!-- Leaflet JS CDN -->
        <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" crossorigin=""></script>

        <!-- CSS untuk Menyembunyikan Bar Atas Google Translate secara Total -->
        <style>
            html, body {
                top: 0 !important;
                position: static !important;
            }
            .goog-te-banner-frame, 
            iframe.goog-te-banner-frame, 
            .skiptranslate, 
            #goog-gt-tt, 
            .goog-te-balloon-frame {
                display: none !important;
                visibility: hidden !important;
            }
            .goog-text-highlight {
                background-color: transparent !important;
                box-shadow: none !important;
            }
        </style>

        <!-- Script Default Bahasa: EN saat buka pertama kali, pertahankan pilihan saat pindah halaman / refresh -->
        <script type="text/javascript">
            (function () {
                const host = window.location.hostname;
                const isLocalhost = host === 'localhost' || host === '127.0.0.1';
                let savedLang = sessionStorage.getItem('lang_mode');

                // Jika baru pertama kali buka (belum ada pilihan), set default ke 'en'
                if (!savedLang) {
                    savedLang = 'en';
                    sessionStorage.setItem('lang_mode', 'en');
                }

                if (savedLang === 'id') {
                    // Hapus semua cookie googtrans supaya 100% Bahasa Indonesia asli
                    document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
                    if (!isLocalhost) {
                        document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=' + host + ';';
                        document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.' + host + ';';
                    }
                } else {
                    // Paksa Bahasa Inggris
                    document.cookie = 'googtrans=/id/en; path=/;';
                    if (!isLocalhost) {
                        document.cookie = 'googtrans=/id/en; path=/; domain=' + host + ';';
                        document.cookie = 'googtrans=/id/en; path=/; domain=.' + host + ';';
                    }
                }
            })();
        </script>

        <!-- Script Resmi Google Translate -->
        <script type="text/javascript">
            function googleTranslateElementInit() {
                new google.translate.TranslateElement({
                    pageLanguage: 'id',
                    includedLanguages: 'en',
                    autoDisplay: false
                }, 'google_translate_element');

                // Paksa trigger dropdown hanya jika mode saat ini EN
                if (sessionStorage.getItem('lang_mode') !== 'id') {
                    let tries = 0;
                    const timer = setInterval(function () {
                        const combo = document.querySelector('.goog-te-combo');
                        if (combo) {
                            if (combo.value !== 'en') {
                                combo.value = 'en';
                                combo.dispatchEvent(new Event('change'));
                            }
                            clearInterval(timer);
                        }
                        if (++tries > 30) clearInterval(timer);
                    }, 200);
                }
            }
        </script>
        <script type="text/javascript" src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"></script>

        <!-- Scripts -->
        @vite(['resources/css/app.css', 'resources/js/app.jsx'])
        @inertiaHead
    </head>
    <body class="font-sans antialiased bg-white text-slate-800">
        <!-- Elemen Wajib Google Translate -->
        <div id="google_translate_element" style="display: none;"></div>
        @inertia
    </body>
</html>