# 🎭 Daily Joker - Aplicația de Glume

O aplicație web simplă și interactivă care aduce glume random folosind **Official Joke API**.

## 📋 Descriere

**Daily Joker** este o aplicație web construită cu HTML, CSS și JavaScript care:
- Preluează glume random din API-ul oficial
- Afișează setup-ul (întrebarea) și punchline-ul (răspunsul)
- Arată metainformații despre glumă (ID și Tip)
- Are un design modern cu card, emoji animat și efecte hover
- Cod curat cu gestionare completă a erorilor
- Log-uri detaliate în consolă pentru debugging

## 🎯 Funcționalități

✅ **Preluare date din API** - Glume random din [Official Joke API](https://official-joke-api.appspot.com/random_joke)  
✅ **Design responsive** - Funcționează pe mobile, tablet și desktop  
✅ **Card modern** - Umbră, colțuri rotunjite, animații  
✅ **Emoji animat** - Se schimbă la fiecare glumă nouă  
✅ **Tabel metainformații** - Arată ID și Tip glumei  
✅ **Buton interactiv** - Hover effects și disabled state  
✅ **Error handling** - Try-catch cu alerte și mesaje în consolă  
✅ **Log-uri detaliate** - Debugging ușor în DevTools  

## 🛠️ Tehnologii folosite

- **HTML5** - Structura semantică
- **CSS3** - Design modern cu gradient și animații
- **JavaScript ES6+** - Async/await, Fetch API, DOM manipulation

## 📁 Structura fișierelor

```
Tema2-JokeApp/
├── index.html      # Pagina principală cu structura HTML
├── style.css       # Stiluri CSS - design și animații
├── script.js       # Logica JavaScript - API calls și event listeners
└── README.md       # Documentație proiect
```

## 🚀 Cum să folosești

1. **Deschide pagina în browser:**
   ```
   Apasă pe index.html și deschide în orice browser modern
   ```

2. **Apasă butonul "Obține o glumă nouă"** pentru a prelua o glumă random

3. **Vezi gluma în card** cu setup, punchline, ID și tip

4. **Check consola (F12)** pentru log-uri detaliate ale procesului

## 📝 Exemplu de răspuns API

```json
{
  "type": "general",
  "setup": "Why did the scarecrow win an award?",
  "punchline": "He was outstanding in his field!",
  "id": 123
}
```

## 🎨 Design

- **Culori:** Gradient violet-mov (667eea → 764ba2)
- **Card:** Alb cu umbră și colțuri rotunjite
- **Punchline:** Gradient roz-roșu (f093fb → f5576c)
- **Animații:** Emoji bounce, card hover lift, buton effects

## 🔍 Debugging

Deschide Developer Tools (F12) și urmărește consola pentru:
- Status răspunsuri HTTP
- Datele primite din API
- Confirmări de actualizare DOM
- Mesaje de eroare detaliate

## 🎓 Concepte JavaScript demonstrate

- `async/await` - Preluare asincronă de date
- `fetch()` - HTTP requests
- `try/catch` - Error handling
- `DOM manipulation` - Actualizare dinamică a elementelor
- `Event listeners` - Click events
- `Console logging` - Debugging

## 📱 Compatibilitate

✅ Chrome, Firefox, Safari, Edge (versiuni moderne)  
✅ Mobile browsers (iOS Safari, Android Chrome)  
✅ Suport pentru ES6+

## 📄 Licență

Proiect educațional - liber de folosit

## 👨‍💻 Autor

Creat pentru exerciții de web development

---

**Distrează-te cu glume! 😂**
