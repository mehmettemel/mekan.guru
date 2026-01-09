# 🌍 mekan.guru - Kişisel Mekan Tavsiyeleri

Dünya'nın dört bir yanından gezdiğim yerlerdeki en sevdiğim mekanları, restoranları, kafeleri ve gezilecek yerleri paylaşıyorum.

## 🚀 Hızlı Başlangıç

```bash
# 1. Bağımlılıkları yükle
npm install

# 2. Geliştirme sunucusunu başlat
npm run dev

# 3. Tarayıcıda aç
http://localhost:3001
```

## ✨ Özellikler

- **📝 Markdown Tabanlı İçerik** - Tüm içerik `/content` klasöründe Markdown dosyaları olarak saklanır
- **🌍 Çoklu Ülke & Şehir Desteği** - Türkiye, Malezya ve daha fazlası
- **🗺️ Google Maps Entegrasyonu** - Her mekan için Maps linki
- **🎨 Modern UI** - Tailwind CSS 4 ve shadcn/ui ile temiz tasarım
- **🌙 Dark Mode** - Otomatik tema desteği
- **⚡ Statik Site Generation** - Çok hızlı yükleme süreleri
- **📱 Responsive** - Tüm cihazlarda mükemmel görünüm

## 📂 Proje Yapısı

```
mekan.guru/
├── app/
│   ├── page.tsx                    # Ana sayfa
│   └── [country]/[city]/
│       ├── page.tsx                # Şehir sayfası
│       └── [slug]/page.tsx         # Yazı detay sayfası
├── components/
│   ├── ui/                         # UI componentleri
│   └── layout/                     # Layout componentleri
├── content/                        # Markdown içerikler
│   ├── turkiye/
│   │   ├── istanbul/
│   │   │   ├── karakoy-kahvecileri.md
│   │   │   └── cihangir-restoranlar.md
│   │   └── ankara/
│   │       └── kizilay-cafeler.md
│   └── malezya/
│       └── kuala-lumpur/
│           └── gezilecek-yerler.md
└── lib/
    └── content.ts                  # Markdown okuma fonksiyonları
```

## 📝 Yeni İçerik Ekleme

### 1. Yeni Şehir Klasörü Oluştur

```bash
mkdir -p content/turkiye/izmir
```

### 2. Markdown Dosyası Oluştur

`content/turkiye/izmir/alsancak-restoranlar.md`:

```markdown
---
title: "Alsancak'ın En İyi Restoranları"
slug: alsancak-restoranlar
date: 2026-01-09
country: turkiye
city: izmir
description: "Alsancak'ta mutlaka yemek yemeniz gereken restoranlar"
places:
  - name: "Deniz Restaurant"
    address: "Alsancak, Kordon"
    maps: "https://maps.google.com/?q=Deniz+Restaurant+Alsancak"
    note: "Deniz ürünleri harika. Fiyatlar uygun."
  - name: "Kordon Balıkçısı"
    address: "Alsancak Kordon"
    maps: "https://maps.google.com/?q=Kordon+Balıkçısı"
    note: "Manzara muhteşem, balık çeşitleri bol."
---

# Alsancak'ın En İyi Restoranları

Alsancak, İzmir'in en canlı bölgelerinden biri. Kordon boyunca harika restoranlar var.

## Neden Alsancak?

- Deniz manzarası
- Ulaşım kolay
- Geniş menü seçenekleri

İpucu: Akşam saatlerinde rezervasyon yapın!
```

### 3. Build ve Test Et

```bash
npm run build
npm run dev
```

## 🗺️ URL Yapısı

```
/                              → Ana sayfa (ülkeler + şehirler + son yazılar)
/turkiye/istanbul              → İstanbul'daki tüm yazılar
/turkiye/istanbul/karakoy-kahvecileri → Yazı detayı
/malezya/kuala-lumpur          → Kuala Lumpur yazıları
```

## 🛠️ Teknoloji Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **UI Components:** shadcn/ui (Radix UI)
- **Content:** Markdown + gray-matter + next-mdx-remote
- **Tema:** next-themes
- **İkonlar:** lucide-react
- **Animasyonlar:** framer-motion

## 📦 NPM Scripts

```bash
npm run dev          # Geliştirme sunucusu (port 3001)
npm run build        # Production build
npm run start        # Production sunucu
npm run lint         # ESLint
npm run format       # Prettier ile formatla
```

## 🚢 Deployment

### Vercel (Önerilen)

```bash
# 1. Vercel hesabına bağlan
vercel

# 2. Deploy et
vercel --prod
```

### Static Export (Alternatif)

```bash
# next.config.js'e ekle:
# output: 'export'

npm run build
# out/ klasörü oluşur, istediğin yere deploy edebilirsin
```

## 🎨 Yeni Şehir Ekleme

### Türkiye'den Yeni Şehir

```bash
mkdir content/turkiye/izmir
# MD dosyalarını ekle
```

### Yeni Ülke Ekleme

```bash
mkdir -p content/ispanya/barselona
# MD dosyalarını ekle
```

`lib/content.ts` dosyasında `formatCityName` ve `formatCountryName` fonksiyonlarına yeni isimleri ekle:

```typescript
export function formatCountryName(country: string): string {
  const countryNames: Record<string, string> = {
    'turkiye': 'Türkiye',
    'malezya': 'Malezya',
    'ispanya': 'İspanya',  // YENİ
  };
  return countryNames[country] || country.charAt(0).toUpperCase() + country.slice(1);
}
```

## 📊 Markdown Frontmatter

Her MD dosyası şu frontmatter yapısına sahip olmalı:

```yaml
---
title: "Yazı Başlığı"              # Zorunlu
slug: "url-slug"                   # Zorunlu, URL'de kullanılacak
date: 2026-01-09                   # Zorunlu, YYYY-MM-DD formatında
country: turkiye                   # Zorunlu, klasör adıyla aynı
city: istanbul                     # Zorunlu, klasör adıyla aynı
description: "Kısa açıklama"       # Zorunlu, SEO için
places:                            # Opsiyonel, mekan listesi
  - name: "Mekan Adı"
    address: "Tam adres"
    maps: "Google Maps URL"
    note: "Kısa not"
---
```

## 🔧 Özelleştirme

### Tema Renkleri

`app/globals.css` dosyasından primary rengi değiştirebilirsin:

```css
--primary: 24.6 95% 53.1%; /* Turuncu renk */
```

### Font

`app/layout.tsx` dosyasından fontu değiştirebilirsin.

## 🙏 Katkıda Bulunma

1. Fork'la
2. Feature branch oluştur (`git checkout -b feature/yeni-sehir`)
3. Commit at (`git commit -m 'İzmir şehri eklendi'`)
4. Push'la (`git push origin feature/yeni-sehir`)
5. Pull Request aç

## 📝 Lisans

MIT License

## 💡 İpuçları

- **SEO için:** Her yazıya açıklayıcı `title` ve `description` ekle
- **Maps Linki:** Google Maps'te mekanı ara, paylaş linkini kopyala
- **Görseller:** Markdown içinde `![Alt text](/images/foto.jpg)` ile görseller ekleyebilirsin (public/images klasörüne koy)
- **İç Linkler:** `[İstanbul](/turkiye/istanbul)` şeklinde iç linkler kullan

---

**mekan.guru** - Gezgin notları ve mekan tavsiyeleri ✈️

Built with ❤️ using Next.js 15 & Markdown
