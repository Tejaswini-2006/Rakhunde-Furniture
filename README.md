# Rakhunde Furniture (राखुंडे फर्निचर) — Bilingual Business Website

> **Single-File Bilingual (Marathi / English) Local Storefront (`index.html`)**
> Static website for Rakhunde Furniture, Wani showcasing aluminium sliding windows, doors, glass, and hardware with instant WhatsApp ordering, dark/light system theme support, and SEO structured data (`Schema.org/HardwareStore`).

---

## 1. Project Overview & Implemented Features

Verified directly against `index.html`:

- **Bilingual Toggle (`mr` / `en`):** Switches UI labels and product catalog between **Marathi** (default) and **English**, persisting the visitor's choice in `localStorage` (`"lang"`).
- **Category Tabs & Product Grid:** Dynamic tabs (`#tabs`) filtering catalog cards (`#grid`) rendered via inline JavaScript.
- **Direct Contact & Ordering Actions:** Sticky header WhatsApp button (`#hdrWa`), hero CTA (`#heroWa`), click-to-call button, floating WhatsApp chat button (`#floatWa`), and map link.
- **Automatic Dark / Light Mode:** Respects `prefers-color-scheme: dark` using CSS custom properties.
- **SEO Structured Data:** Embeds `application/ld+json` `HardwareStore` metadata (name, address, map link, phone) in `<head>`.
- **Zero Dependencies:** No external CDNs, build tools, npm packages, or backend servers required.

---

## 2. Architecture & Flow

```mermaid
flowchart LR
    Visitor["Visitor Browser"] --> HTML["index.html\n(Inline HTML + CSS + JS + JSON-LD)"]
    HTML <--> LS[("localStorage\n('lang': 'mr' | 'en')")]
    HTML --> Render["render()\n(Language, Tabs & Product Grid)"]
    HTML --> Actions["WhatsApp / Phone / Maps Links"]
```

### Technology Stack

- **HTML5** (semantic markup + Schema.org JSON-LD)
- **CSS3** (custom properties, `clamp()`, responsive layout, `prefers-color-scheme: dark`)
- **Vanilla JavaScript** (`localStorage` preference + DOM rendering)

---

## 3. Project Structure

```text
Rakhunde-Furniture/
├── README.md      # Project documentation
└── index.html     # Complete self-contained bilingual storefront
```

---

## 4. How to Run & Deploy

```bash
# 1. Clone the repository
git clone https://github.com/Tejaswini-2006/Rakhunde-Furniture.git
cd Rakhunde-Furniture

# 2. Open index.html in any browser, or serve locally:
python -m http.server 8000
```

Because `index.html` is at the repository root with zero build steps, it deploys directly to **GitHub Pages**, **Netlify**, or **Vercel**.

---

## 5. Security, Feasibility & Scalability

- **Security:** Static client-side page with no backend, database, login, payments, or secrets. Public business contact information (address, phone, map link) is intentionally configured inside `index.html` for customer discovery.
- **Feasibility & Scalability:** Zero-cost static hosting scales effortlessly to arbitrary local traffic and loads instantly on low-bandwidth mobile connections.

---

## 6. Future Scope

- Add product photography with lazy loading and WebP optimization.
- Add a gallery of completed installations and customer testimonials.
- Add a service-area / estimate request form if moving beyond direct WhatsApp ordering.

---

## 7. Contributing

1. Fork the repository and create a branch (`git checkout -b feature/your-feature`).
2. Test both Marathi and English toggles, dark/light mode, and mobile viewport wrapping.
3. Open a pull request describing your changes.

---

## 8. Repository & License

- **Repository:** https://github.com/Tejaswini-2006/Rakhunde-Furniture
- **License:** No `LICENSE` file is currently present in the repository.
