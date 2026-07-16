# 💍 Wedding Share Photo

Wedding Share Photo je MERN aplikacija za deljenje fotografija sa venčanja.

Host kreira događaj, dobija jedinstvenu javnu putanju i QR kod,
a gosti preko te putanje mogu da otvore stranicu događaja, dodaju fotografije i pregledaju galeriju.
Fotografije se čuvaju na Cloudinary-ju, dok se podaci o događajima i fotografijama čuvaju u MongoDB bazi.

## Glavne funkcionalnosti

### 👰 Za goste

- Pristup stranici skeniranjem QR koda
- Dodavanje fotografija
- Pregled galerije događaja
- Otvaranje fotografije u većem prikazu
- Preuzimanje fotografije direktno sa Cloudinary CDN-a
- Unos koda događaja kada je događaj privatan

### Za hosta

- Prijava i odjava preko Clerk autentifikacije
- Kreiranje događaja
- Automatsko generisanje jedinstvenog `slug`-a
- Automatsko generisanje QR koda
- Pregled svih događaja prijavljenog hosta
- Pregled svih fotografija određenog događaja
- Brisanje događaja uz potvrdu
- Zaštita host ruta i backend zahteva


## React Router konfiguracija


<Routes>
  <Route path="/:slug" element={<Home />} />
  <Route path="/loading" element={<LoadingState />} />
  <Route path="/error" element={<ErrorState onRetry={handleRetry} />} />
  <Route path="/photo/:slug/photos" element={<GalleryPhoto />} />
  <Route path="/upload/:slug/photo" element={<UploadPhoto />} />
  <Route path="/host" element={<Host />} />
  <Route path="/hostHome" element={<HostHome />} />
  <Route path="/host/events/:eventId" element={<EventListPhoto />} />
</Routes>


## Tok rada aplikacije

### Gost

QR kod
→ javni URL događaja
→ Home stranica
→ dodavanje fotografije ili pregled galerije


## Fotografije i Cloudinary

Fotografije se ne čuvaju direktno u MongoDB bazi.

Tok upload-a:


browser
→ dobija potpis sa backenda
→ šalje fotografiju direktno na Cloudinary
→ dobija Cloudinary public ID
→ obaveštava backend
→ backend čuva metapodatke u MongoDB bazi



##  ⚙️ Struktura projekta


Wedding-photo-sharing/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── index.js
│   ├── .env
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── hooks/
│   │   ├── lib/
│   │   ├── pages/
│   │   │   └── Host/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env
│   └── package.json
│
└── README.md


##  🚀 Pokretanje projekta

### 1. Kloniranje repozitorijuma


git clone <URL_REPOZITORIJUMA>
cd "Wedding photo sharing"


### 2. Instalacija backend paketa


cd backend
npm install


### 3. 🚀 Instalacija frontend paketa


cd ../frontend
npm install


### 4. 🚀 Pokretanje backenda

Iz `backend` foldera:
npm run dev


### 5. 🚀 Pokretanje frontenda

Iz `frontend` foldera:

npm run dev



## Planirane funkcionalnosti

-  📂 Preuzimanje svih fotografija kao ZIP arhive
-  📌 Toast obaveštenja
-  🛡️ Lazy loading fotografija
-  🧪 Testovi za backend kontrolere i frontend komponente
-  🗺️ Deployment frontenda i backenda
-  🔐 Produkcioni Clerk i Cloudinary ključevi
 
##  👩‍💻 Autor

Ivana Markovic

##  🚧 Status projekta

Projekat je u aktivnom razvoju.
