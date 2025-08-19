export const metadata = {
title: 'SodaExtreme — Wymiana cylindrów CO₂ z dowozem | Wrocław i okolice',
description: 'SodaExtreme — szybka wymiana cylindrów CO₂ do SodaStream z dostawą pod drzwi. Wrocław i okolice.',
metadataBase: new URL('https://sodaextreme.vercel.app'),
openGraph: {
type: 'website',
locale: 'pl_PL',
siteName: 'SodaExtreme',
title: 'SodaExtreme — Wymiana cylindrów CO₂ z dowozem',
description: 'Szybka wymiana cylindrów CO₂ do SodaStream z dowozem pod drzwi. Wrocław i okolice.',
images: ['/images/og-sodaextreme.jpg'],
url: 'https://sodaextreme.vercel.app/'
},
twitter: { card: 'summary_large_image' },
alternates: { canonical: 'https://sodaextreme.vercel.app/' }
};


import './globals.css';
import Script from 'next/script';
import type { ReactNode } from 'react';


export default function RootLayout({ children }: { children: ReactNode }) {
return (
<html lang="pl">
<head>
<link rel="icon" href="/images/logo.png" />
<link rel="preconnect" href="https://cdnjs.cloudflare.com" />
<link
rel="stylesheet"
href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
crossOrigin="anonymous"
referrerPolicy="no-referrer"
/>
</head>
<body>
{children}
{/* JSON-LD LocalBusiness */}
<Script id="jsonld-local" type="application/ld+json"
dangerouslySetInnerHTML={{__html: JSON.stringify({
'@context':'https://schema.org', '@type':'LocalBusiness',
name:'SodaExtreme', image:['/images/og-sodaextreme.jpg'], '@id':'https://sodaextreme.vercel.app/',
url:'https://sodaextreme.vercel.app/', telephone:'+48730496403', email:'kontakt@sodaextreme.pl',
priceRange:'PLN', description:'Wymiana cylindrów CO₂ do SodaStream z dowozem pod drzwi. Obsługujemy Wrocław i okolice.',
areaServed:'Wrocław i okolice', openingHours:'Mo-Su 09:00-18:00'
}) }} />
{/* JSON-LD FAQ */}
<Script id="jsonld-faq" type="application/ld+json"
dangerouslySetInnerHTML={{__html: JSON.stringify({
'@context':'https://schema.org', '@type':'FAQPage',
mainEntity:[
{ '@type':'Question', name:'Jak szybko realizujecie wymianę?', acceptedAnswer:{ '@type':'Answer', text:'Zwykle w ciągu 24–48 godzin w zależności od lokalizacji i dostępności.' }},
{ '@type':'Question', name:'Jakie metody płatności są dostępne?', acceptedAnswer:{ '@type':'Answer', text:'Gotówka, BLIK, przelew online. Dla firm możliwość faktury VAT.' }},
{ '@type':'Question', name:'Czy odbieracie butle innych marek?', acceptedAnswer:{ '@type':'Answer', text:'Wymieniamy cylindry kompatybilne z systemem SodaStream. W razie wątpliwości prześlij zdjęcie.' }}
]
}) }} />
</body>
</html>
);
}