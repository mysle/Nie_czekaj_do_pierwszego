# Nie czekaj do pierwszego — strona sprzedażowa

Responsywny landing page w czystym HTML, CSS i JavaScript. Bez frameworków i procesu budowania.

## Uruchomienie lokalne

Możesz otworzyć `index.html` w przeglądarce albo uruchomić lokalny serwer:

```bash
python3 -m http.server 8080
```

Następnie otwórz `http://localhost:8080`.

## Konfiguracja płatności

1. Utwórz produkt w Naffy, Easycart lub innej platformie obsługującej płatność i automatyczną dostawę pliku.
2. Skonfiguruj tam cenę, podatek, wiadomość po zakupie oraz prywatne dostarczanie PDF.
3. Otwórz `config.js` i wklej adres koszyka do `checkoutUrl`.
4. Nie umieszczaj pełnego pliku PDF w katalogu strony ani w publicznym repozytorium.

Przykład:

```js
window.STORE_CONFIG = {
  checkoutUrl: 'https://adres-twojego-koszyka'
};
```

Puste `checkoutUrl` pozostawia zakup wyłączony — strona nie symuluje płatności.

## Przed publikacją

- Uzupełnij cenę w `index.html`.
- Uzupełnij nazwę sprzedawcy i adres kontaktowy.
- Przygotuj i podlinkuj regulamin, politykę prywatności oraz informacje o prawach konsumenta.
- Skonfiguruj platformę płatności i dostawy PDF.
- Zweryfikuj zgodność opisów produktu i procesu zakupu z faktyczną ofertą.

## Publikacja na Netlify

Przeciągnij cały folder `nie-czekaj-site` do Netlify Drop lub połącz repozytorium GitHub. Nie jest potrzebny build command ani katalog publikacji — pliki strony znajdują się w katalogu głównym.

## Bezpieczeństwo produktu

W `assets/` znajdują się wyłącznie okładka i trzy wybrane strony demonstracyjne. Pełny e-book nie jest częścią projektu.
