# Feng Shui – Hjemmets Harmoni

En PWA (Progressive Web App) som hjelper deg å skape god feng shui i hjemmet.

## 🚀 Slik publiserer du appen (komplett guide for nybegynnere)

### Steg 1: Test appen lokalt på datamaskinen

1. **Installer Node.js** (hvis du ikke har det)
   - Gå til https://nodejs.org og last ned "LTS"-versjonen
   - Installer som vanlig

2. **Åpne terminal/Terminal.app** i denne mappen
   - På Mac: høyreklikk mappen → "Ny Terminal i mappen"
   - På Windows: Shift + høyreklikk → "Åpne PowerShell her"

3. **Installer avhengigheter** (kjøres bare én gang)
   ```bash
   npm install
   ```
   Dette tar 1-2 minutter.

4. **Start utviklerserver**
   ```bash
   npm run dev
   ```
   Åpne lenken som vises (vanligvis http://localhost:5173) i nettleseren. Du ser nå appen!

### Steg 2: Publiser på nett (gratis, tar ca. 10 min)

Vi bruker **Vercel** – gratis, ingen kredittkort nødvendig.

1. **Lag en GitHub-konto** (hvis du ikke har)
   - Gå til https://github.com og registrer deg

2. **Last opp koden til GitHub**
   - Gå til https://github.com/new
   - Gi prosjektet et navn (f.eks. `feng-shui-app`)
   - Velg "Public" og klikk "Create repository"
   - GitHub viser deg en side med kommandoer. Bruk de under "...or push an existing repository":
   ```bash
   git init
   git add .
   git commit -m "Første versjon"
   git branch -M main
   git remote add origin https://github.com/DITTBRUKERNAVN/feng-shui-app.git
   git push -u origin main
   ```

3. **Koble til Vercel**
   - Gå til https://vercel.com og logg inn med GitHub-kontoen
   - Klikk "Add New..." → "Project"
   - Velg `feng-shui-app`-repositoriet
   - Klikk "Deploy" (alle innstillinger er automatisk riktige)
   - Etter 1-2 minutter får du en URL som `https://feng-shui-app-xyz.vercel.app`

### Steg 3: Installer på telefonen din

**På iPhone (Safari):**
1. Åpne URL-en fra Vercel i Safari
2. Trykk del-knappen (firkant med pil opp) nederst
3. Bla ned og trykk **"Legg til på Hjem-skjerm"**
4. Trykk "Legg til" øverst til høyre
5. App-ikonet er nå på hjemskjermen!

**På Android (Chrome):**
1. Åpne URL-en i Chrome
2. Trykk meny-knappen (tre prikker) øverst til høyre
3. Trykk **"Installer app"** eller "Legg til på startskjermen"
4. Bekreft – appen er installert!

### Hva fungerer som en ekte app?
✅ Eget ikon på hjemskjermen
✅ Åpner i fullskjerm uten nettleser-UI
✅ Husker fremgangen din mellom besøk
✅ Fungerer offline etter første besøk
✅ Kan bruke push-varsler senere hvis du vil

## 🛠️ Gjøre endringer

Etter at appen er publisert, kan du gjøre endringer slik:
1. Endre koden i `src/FengShuiApp.jsx`
2. Test lokalt med `npm run dev`
3. Last opp endringer:
   ```bash
   git add .
   git commit -m "Beskriv endringen"
   git push
   ```
4. Vercel oppdaterer appen automatisk på 1-2 minutter

## 📁 Filstruktur

```
feng-shui-app/
├── src/
│   ├── main.jsx           # Inngangspunkt
│   └── FengShuiApp.jsx    # Hele appen
├── public/
│   ├── favicon.svg        # Nettleser-ikon
│   ├── icon-192.png       # App-ikon (lite)
│   └── icon-512.png       # App-ikon (stort)
├── index.html             # HTML-skjell
├── package.json           # Avhengigheter
├── vite.config.js         # Bygginnstillinger + PWA
└── README.md              # Denne filen
```

## ❓ Trenger du hjelp?

Hvis noe ikke fungerer, sjekk:
- At Node.js er installert: `node --version` skal vise et tall
- At du er i riktig mappe når du kjører kommandoer
- At alle filer er lastet opp til GitHub før Vercel-deploy

Lykke til!
