# Correct Display Systems Website

Official React + TypeScript + Tailwind CSS + Vite product catalogue and quotation enquiry website for **Correct Display Systems**, structured around the 61 supplied products across 7 product groups defined in `reference/Correct_Display_Systems_61_Product_IT_Advertising_Catalogue.pdf`.

## Project Structure

```text
correct-display-systems-website/
├── reference/
│   └── Correct_Display_Systems_61_Product_IT_Advertising_Catalogue.pdf
├── public/
│   ├── images/
│   │   ├── products/
│   │   ├── banners/
│   │   └── company/
│   └── logo/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── ProductCard.tsx
│   │   └── SectionTitle.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── AboutUs.tsx
│   │   ├── GetInTouch.tsx
│   │   └── ProductDetails.tsx
│   ├── data/
│   │   └── products.ts
│   ├── styles/
│   │   └── global.css
│   ├── App.tsx
│   └── main.tsx
├── README.md
├── package.json
└── .gitignore
```

## Product Groups Covered (61 Products)

1. **Writing Boards** (Products #01–#07)
2. **Boards With Stands** (Products #08–#21)
3. **Notice And Display Boards** (Products #22–#30)
4. **Sliding And Aluminium Channel Boards** (Products #31–#34)
5. **Glass And Acrylic Boards** (Products #35–#41)
6. **Office And Specialized Boards** (Products #42–#48)
7. **Board Stands And Accessories** (Products #49–#61)

## Governance & Catalogue Policies Implemented

- **Exact 61 Supplied Products Only**: Excludes all 13 non-offered products listed in the governance brief.
- **Sizing Policy**: Distinguishes **Standard**, **Special Order** (`4 x 10 ft` requiring quotation confirmation for construction, seams, logistics, and fitting), and **Custom Size - As Per Order** (disabled for consumable accessories).
- **Lead Quality Capture**: Enquiry and custom-order forms capture name, mobile/WhatsApp, company, location, dimensions, quantity, surface/variant, stand/mounting, and installation requirements.
- **Placeholder Visual Notice**: Product images in `public/images/products/` (`01-green-chalk-board.png` through `61-aluminium-board-frame-profiles.png`) are extracted directly from the reference PDF (`reference/Correct_Display_Systems_61_Product_IT_Advertising_Catalogue.pdf`). As stated in the PDF, these are **AI-generated reference mockups**, not verified photographs of actual Correct Display Systems products, and must be replaced with approved real product photographs before public launch.
- **Category-Wise Data Structure**: `src/data/products.ts` exports `PRODUCTS` (all 61 items), `PRODUCTS_BY_CATEGORY` (7 category groups with nested `products`), and `CATEGORY_PRODUCT_MAP`.

## Getting Started

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
