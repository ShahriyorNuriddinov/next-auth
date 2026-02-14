# NextAuth Setup Qo'llanma (Uzbek)

## Kerakli Sozlamalar

### 📱 Google OAuth Setup

1. **Google Cloud Console** ga kirish:
   - https://console.cloud.google.com/ saytiga o'ting

2. **Yangi loyiha yaratish:**
   - "Select a project" → "New Project" bosing
   - Loyiha nomini yozing (masalan: "Next Auth App")

3. **OAuth Credentials yaratish:**
   - Chap menyu: "APIs & Services" → "Credentials"
   - "Create Credentials" → "OAuth client ID"
   - "Consent screen" ni sozlang (external foydalanuvchilar uchun)
   - Application type: **Web application**

4. **URI larini qo'shish:**
   - Authorized JavaScript origins:
     - `http://localhost:3000`
   - Authorized redirect URIs:
     - `http://localhost:3000/api/auth/callback/google`

5. **Client ID va Secret olish:**
   - Yaratilgan credentials dan "Client ID" va "Client secret" ni nusxalab oling

### 🐙 GitHub OAuth Setup

1. **GitHub Settings** ga o'tish:
   - GitHub profil → Settings → Developer settings → OAuth Apps

2. **New OAuth App yaratish:**
   - Application name: (masalan: "Next Auth App")
   - Homepage URL: `http://localhost:3000`
   - Authorization callback URL: `http://localhost:3000/api/auth/callback/github`

3. **Credentials olish:**
   - "Client ID" ni nusxalab oling
   - "Generate a new client secret" → "Client secret" ni nusxalab oling

### 🔑 .env.local faylini to'ldirish

`.env.local` faylida quyidagi o'zgaruvchilarni to'ldiring:

```env
GOOGLE_CLIENT_ID=YOUR_GOOGLE_CLIENT_ID_HERE
GOOGLE_CLIENT_SECRET=YOUR_GOOGLE_CLIENT_SECRET_HERE

GITHUB_ID=YOUR_GITHUB_CLIENT_ID_HERE
GITHUB_SECRET=YOUR_GITHUB_CLIENT_SECRET_HERE

NEXTAUTH_SECRET=YOUR_RANDOM_SECRET_KEY_HERE
NEXTAUTH_URL=http://localhost:3000
```

**NEXTAUTH_SECRET yaratish:**

```bash
openssl rand -base64 32
```

## Loyihani Ishga Tushirish

```bash
npm run dev
```

Keyin http://localhost:3000 saytiga o'ting

## Foydalanuvchi Ma'lumotlari

Muvaffaqiyatli kirish so'ng, quyidagi ma'lumotlar ko'rsatiladi:

- ✅ Foydalanuvchi nomi (name)
- ✅ Email manzili (email)
- ✅ Profil rasmi (image)

## Muammolarni Hal Qilish

**Agar "Callback URL mismatch" xatosi ko'rinsa:**

- GitHub/Google'da callback URL ni to'g'ri ko'rib chiqing
- `.env.local` faylda NEXTAUTH_URL to'g'ri ekanini tekshiring

**Agar session o'tmasa:**

- NEXTAUTH_SECRET ni tekshiring (bo'sh bo'lmasligi kerak)
- Browser cookie larini o'chirib ko'ring

---

**Tayyor!** ✨ Endi sizda to'liq ishlaydigan NextAuth autentifikatsiya tizimi bor.
