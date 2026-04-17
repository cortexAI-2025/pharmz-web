import React, { useState, useEffect } from 'react';

// --- IMPORTS DES IMAGES ---
import logoPharmz from './assets/pharmz-logo.png';
import imgCamembert from './assets/modele-camembert.jpg';
import imgMalboro from './assets/modele-malboro.png';
import imgFingers from './assets/modele-fingers.png';
import imgAvant from './assets/resine-avant.jpg';
import imgApres from './assets/resine-apres.jpg';
import imgChamp from './assets/champ.jpg';
import imgLabo from './assets/labo.jpg';
import imgFleur from './assets/fleur.jpg';
import imgNoirCbd from './assets/NOIR-cbd.png'; 
import imgProb from './assets/prob.png'; 
import imgMoule1 from './assets/moule-1.png'; 
import imgMoule1A from './assets/moule-1A.png'; 
import imgMoule2 from './assets/moule-2.png'; 
import imgMoule3 from './assets/moule-3.png'; 
import imgPays from './assets/pays.png';
//page ajoutee
import Contact from './Contact';

const slides = [
  { id: 0, title: "L'ORIGINE", desc: "Sélection rigoureuse des meilleures cultures de chanvre.", img: imgChamp },
  { id: 1, title: "MATIÈRE BRUTE", desc: "Des fleurs de première qualité, prêtes pour l'extraction.", img: imgFleur },
  { id: 2, title: "LABORATOIRE", desc: "Un environnement contrôlé pour une pureté absolue.", img: imgLabo },
  { id: 3, title: "LA POUDRE", desc: "La matière brute avant notre processus de pressage.", img: imgAvant },
  { id: 4, title: "MODÈLE CAMEMBERT", desc: "10 Grammes. Présentation circulaire pharmaceutique.", img: imgCamembert },
  { id: 5, title: "MODÈLE MALBORO", desc: "2 Grammes. Modélage ultra-rapide en tablette.", img: imgMalboro },
  { id: 6, title: "MODÈLE FINGERS", desc: "10 Grammes. Design allongé et artistique.", img: imgFingers },
  { id: 7, title: "LE RÉSULTAT", desc: "La précision chirurgicale obtenue en seulement 10 secondes.", img: imgApres },
];

const HomePage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isMoldLightboxOpen, setIsMoldLightboxOpen] = useState(false);
  const [selectedMoldData, setSelectedMoldData] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => {
      if (!isLightboxOpen && !isMoldLightboxOpen) {
        setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
      }
    }, 4000);
    return () => clearInterval(timer);
  }, [isLightboxOpen, isMoldLightboxOpen]);

  const openMoldLightbox = (image, title) => {
    setSelectedMoldData({ image, title });
    setIsMoldLightboxOpen(true);
  };

  return (
    <div className="animate-[fadeIn_0.5s_ease-in-out]">
      
            {/* HEADER HERO OPTIMISÉ (LOGO PLUS HAUT ET ZONE RÉDUITE) */}
            <header 
              className="min-h-[80vh] flex flex-col justify-start items-center text-center px-6 relative pt-12 pb-20 overflow-hidden bg-zinc-950" 
              style={{ 
                backgroundImage: `url(${imgNoirCbd})`, 
                backgroundSize: 'cover', 
                backgroundPosition: 'center' 
              }}
            >
              {/* Calque noir et Halo */}
              <div className="absolute inset-0 bg-black/75 z-0"></div>
              <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-600/20 rounded-full blur-[120px] pointer-events-none z-0"></div>
              
              <div className="z-10 flex flex-col items-center w-full">
                  {/* Logo remonté avec mt-4 (marge haute réduite) */}
                  <img 
                  src={logoPharmz} 
                  alt="PHARMZ Logo" 
                  className="w-64 md:w-96 -mt-10 md:-mt-30 mb-6 mix-blend-lighten relative z-10 transition-transform duration-500"/>
                  
                  {/* Texte H3 agrandi */}
                  <h3 className="text-3xl md:text-5xl text-white max-w-4xl font-black italic tracking-tighter leading-tight drop-shadow-2xl uppercase -mt-10 md:-mt-35">
                    Révolutionnons la fabrication et la vente de résine CBD <br className="hidden md:block" /> 
                    grâce à notre gamme d'outils nouveaux.
                  </h3>
                  
                                      
                    {/* bouton dans le Header */}
                    <button 
                      onClick={() => {
                        const section = document.getElementById('galerie');
                        if (section) {
                          section.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="mt-10 bg-white text-black px-10 py-4 rounded-full font-bold hover:bg-gradient-to-r hover:from-orange-500 hover:to-orange-600 hover:text-white transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_40px_rgba(249,115,22,0.6)]"
                    >
                        DÉCOUVRIR LE PROCESSUS
                    </button>
              </div>
            </header>

      {/* --- NOUVELLE SECTION : L'IDÉE --- */}
      <section className="py-20 bg-zinc-900 border-y border-zinc-800 relative z-20">
        <div className="container mx-auto px-6 max-w-5xl text-center">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-orange-500/10 text-orange-500 text-5xl mb-8 shadow-[0_0_30px_rgba(249,115,22,0.2)]">
              💡
            </div>
            <h2 className="text-3xl md:text-5xl font-black italic tracking-tighter mb-8 text-white uppercase">
              L’idée est née d’une <span className="text-orange-500">observation...</span>
            </h2>
            <div className="bg-zinc-950/50 p-8 md:p-12 rounded-3xl border border-zinc-800 relative">
              <span className="absolute top-4 left-6 text-6xl text-zinc-800 font-serif">"</span>
              <p className="text-xl md:text-2xl text-zinc-300 leading-relaxed font-light italic relative z-10">
                J’ai pu observer la façon dont on fait et vend le CBD... et l’idée m’est venue d’améliorer les méthodes existantes en créant des outils <strong className="text-orange-500 font-bold">simples mais utiles.</strong>
              </p>
              <span className="absolute bottom-[-1rem] right-8 text-6xl text-zinc-800 font-serif">"</span>
            </div>
        </div>
      </section>

      {/* LE GRAND SLIDER NARRATIF */}
      <section id="galerie" className="relative py-32 overflow-hidden flex flex-col items-center justify-center min-h-screen bg-zinc-950">
        <div className="absolute top-10 text-center z-20">
            <h2 className="text-4xl md:text-5xl font-black italic tracking-tighter mb-2">NOTRE EXPERTISE</h2>
            <p className="text-orange-500 font-bold tracking-widest uppercase text-sm">De la fleur à la tablette parfaite</p>
        </div>
        <div className="absolute inset-0 z-0 opacity-20 transition-all duration-1000 ease-in-out">
            <img src={slides[currentSlide].img} alt="background blur" className="w-full h-full object-cover blur-3xl scale-110" />
            <div className="absolute inset-0 bg-black/60"></div>
        </div>
        <div className="relative z-10 w-full max-w-6xl px-6 flex flex-col md:flex-row items-center gap-12 mt-12">
            <div className="w-full md:w-1/2 flex justify-center">
                <div className="relative w-full max-w-md aspect-[4/3] rounded-2xl overflow-hidden border border-zinc-800 shadow-[0_0_50px_rgba(249,115,22,0.3)] transition-all duration-500 hover:scale-105 cursor-pointer group" onClick={() => setIsLightboxOpen(true)}>
                    <img key={currentSlide} src={slides[currentSlide].img} alt={slides[currentSlide].title} className="w-full h-full object-cover animate-[fadeIn_0.5s_ease-in-out]" />
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                        <span className="text-white text-5xl drop-shadow-lg">🔍</span>
                    </div>
                    <div className="absolute inset-0 border-2 border-orange-500/30 rounded-2xl pointer-events-none"></div>
                </div>
            </div>
            <div className="w-full md:w-1/2 flex flex-col justify-center text-center md:text-left h-48">
                <h3 className="text-4xl md:text-6xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white to-zinc-500 mb-4 animate-[slideInRight_0.5s_ease-out]">
                    {slides[currentSlide].title}
                </h3>
                <p className="text-xl text-zinc-400 border-l-4 border-orange-500 pl-4 animate-[slideInRight_0.6s_ease-out]">
                    {slides[currentSlide].desc}
                </p>
                <div className="flex flex-wrap gap-2 mt-10 justify-center md:justify-start">
                    {slides.map((_, index) => (
                        <button key={index} onClick={() => setCurrentSlide(index)} className={`h-2 rounded-full transition-all duration-500 ${currentSlide === index ? 'w-10 bg-orange-500' : 'w-3 bg-zinc-700 hover:bg-zinc-500'}`} aria-label={`Slide ${index + 1}`} />
                    ))}
                </div>
            </div>
        </div>
      </section>

      {/* LA TECHNOLOGIE PHARMZ */}
      <section className="relative py-24 z-20 border-t border-zinc-800 overflow-hidden bg-zinc-950">
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black italic tracking-tighter mb-4 uppercase text-white drop-shadow-lg">LA TECHNOLOGIE PHARMZ</h2>
            <p className="text-orange-500 font-bold tracking-widest uppercase text-sm">Gamme de Moules de Compression & Scission de Précision</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 max-w-7xl mx-auto items-stretch">
            <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl flex flex-col items-center hover:border-orange-500 transition-all shadow-xl relative group">
                <p className="absolute top-4 left-4 text-xs font-bold text-orange-500 uppercase tracking-widest bg-zinc-950 px-2 py-0.5 rounded-full z-20">ÉTAPE 1 (10g)</p>
                <img src={imgMoule1} alt="Moule de Modelage" className="w-48 h-48 object-contain mb-6 drop-shadow-[0_0_20px_rgba(255,255,255,0.05)] cursor-pointer group-hover:scale-105 transition-transform" onClick={() => openMoldLightbox(imgMoule1, "Outil de Modelage (10g)")} />
                <h4 className="text-white font-black italic text-xl mb-2 uppercase tracking-tighter text-center">OUTIL DE MODELAGE</h4>
                <p className="text-zinc-500 text-sm text-center">Modeler en tablettes de compression (moules à doigts fingers camembert).</p>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl flex flex-col items-center hover:border-orange-500 transition-all shadow-xl relative group">
                <p className="absolute top-4 left-4 text-xs font-bold text-orange-500 uppercase tracking-widest bg-zinc-950 px-2 py-0.5 rounded-full z-20">ÉTAPE 1 (2g)</p>
                <img src={imgMoule1A} alt="Moule de Compression" className="w-48 h-48 object-contain mb-6 drop-shadow-[0_0_20px_rgba(255,255,255,0.05)] cursor-pointer group-hover:scale-105 transition-transform" onClick={() => openMoldLightbox(imgMoule1A, "Outil de Compression (2g)")} />
                <h4 className="text-white font-black italic text-xl mb-2 uppercase tracking-tighter text-center">OUTIL DE COMPRESSION</h4>
                <p className="text-zinc-500 text-sm text-center">Modeler en tablettes de compression (moules de 2 grammes).</p>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl flex flex-col items-center hover:border-orange-500 transition-all shadow-xl relative group">
                <p className="absolute top-4 left-4 text-xs font-bold text-orange-500 uppercase tracking-widest bg-zinc-950 px-2 py-0.5 rounded-full z-20">ÉTAPE 2</p>
                <img src={imgMoule2} alt="Moule de Prédétaillage" className="w-48 h-48 object-contain mb-6 drop-shadow-[0_0_20px_rgba(255,255,255,0.05)] cursor-pointer group-hover:scale-105 transition-transform" onClick={() => openMoldLightbox(imgMoule2, "Outil de Prédétaillage")} />
                <h4 className="text-white font-black italic text-xl mb-2 uppercase tracking-tighter text-center">OUTIL DE PRÉDÉTAILLAGE</h4>
                <p className="text-zinc-500 text-sm text-center">Prédétailler les tablettes en quelques simples pressions.</p>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl flex flex-col items-center hover:border-orange-500 transition-all shadow-xl relative group">
                <p className="absolute top-4 left-4 text-xs font-bold text-orange-500 uppercase tracking-widest bg-zinc-950 px-2 py-0.5 rounded-full z-20">ÉTAPE 3</p>
                <img src={imgMoule3} alt="Moule de Détaillage" className="w-48 h-48 object-contain mb-6 drop-shadow-[0_0_20px_rgba(255,255,255,0.05)] cursor-pointer group-hover:scale-105 transition-transform" onClick={() => openMoldLightbox(imgMoule3, "Outil de Détaillage")} />
                <h4 className="text-white font-black italic text-xl mb-2 uppercase tracking-tighter text-center">OUTIL DE DÉTAILLAGE</h4>
                <p className="text-zinc-500 text-sm text-center">Détailler & Personnaliser les tablettes avant la vente finale.</p>
            </div>
          </div>

          <div className="mt-10 max-w-7xl mx-auto">
            <div className="bg-zinc-900 border-2 border-orange-500/20 p-8 rounded-3xl flex flex-col md:flex-row items-center gap-6 shadow-[0_0_50px_rgba(249,115,22,0.1)] hover:border-orange-500 transition-all duration-300">
                <div className="text-6xl text-orange-500">♻️</div>
                <div className="flex-1">
                    <h4 className="text-white font-black italic text-2xl uppercase mb-2">Conception Experte & Matériaux de Qualité</h4>
                    <p className="text-zinc-300">Tous nos outils sont conçus en <strong className="text-white">BIO-Plastique Alimentaire & Recyclable</strong>. Ils s'intègrent aux processus de fabrication et de vente en les améliorant grandement.</p>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION : PROBLÈMES & PRODUCTION */}
      <section className="relative py-24 z-20 border-t border-zinc-800 overflow-hidden bg-zinc-950">
        <div className="container mx-auto px-6 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-black italic tracking-tighter mb-4 uppercase text-white drop-shadow-lg">Le Constat Industriel</h2>
              <p className="text-zinc-400 max-w-2xl mx-auto text-lg drop-shadow-md">Pourquoi la méthode traditionnelle freine votre rentabilité, et comment PHARMZ débloque votre production.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                <div className="bg-zinc-950/90 border border-red-900/40 p-8 md:p-12 rounded-3xl relative overflow-hidden group hover:border-red-500/50 transition-colors shadow-xl">
                   <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform">
                       <span className="text-9xl">⚠️</span>
                   </div>
                   <h3 className="text-3xl font-black italic text-red-500 mb-6 uppercase tracking-tighter">Les Problèmes Actuels</h3>
                   <ul className="space-y-6 text-zinc-400 relative z-10 text-lg">
                     <li className="flex items-start gap-4"><span className="text-red-500 font-black text-xl">✗</span> <div><strong className="text-white block mb-1">Perte de temps colossale</strong>10 minutes en moyenne pour détailler une seule tablette manuellement.</div></li>
                     <li className="flex items-start gap-4"><span className="text-red-500 font-black text-xl">✗</span> <div><strong className="text-white block mb-1">Incohérence du produit</strong>Variations de poids et de forme qui nuisent à l'image de marque.</div></li>
                     <li className="flex items-start gap-4"><span className="text-red-500 font-black text-xl">✗</span> <div><strong className="text-white block mb-1">Altération de la matière</strong>Une manipulation excessive qui dégrade les propriétés de la résine.</div></li>
                   </ul>
                </div>
                <div className="bg-zinc-950/90 border border-orange-500/40 p-8 md:p-12 rounded-3xl relative overflow-hidden group hover:border-orange-500 transition-colors shadow-2xl hover:shadow-orange-500/20">
                   <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform">
                       <span className="text-9xl">⚡</span>
                   </div>
                   <h3 className="text-3xl font-black italic text-orange-500 mb-6 uppercase tracking-tighter">La Production PHARMZ</h3>
                   <ul className="space-y-6 text-zinc-300 relative z-10 text-lg">
                     <li className="flex items-start gap-4"><span className="text-orange-500 font-black text-xl">✓</span> <div><strong className="text-white block mb-1">Pré-détail en 10 secondes</strong>Accélérez votre chaîne de production avec nos moules de précision.</div></li>
                     <li className="flex items-start gap-4"><span className="text-orange-500 font-black text-xl">✓</span> <div><strong className="text-white block mb-1">Standardisation absolue</strong>Obtenez un grammage exact (2g ou 10g) à chaque pression, sans erreur.</div></li>
                     <li className="flex items-start gap-4"><span className="text-orange-500 font-black text-xl">✓</span> <div><strong className="text-white block mb-1">Conception experte</strong>Outils conçus en plastique alimentaire (BIO) et 100% recyclable.</div></li>
                   </ul>
                </div>
            </div>
        </div>
      </section>

      {/* SECTION : L'IMPACT CONSOMMATEUR */}
      <section className="relative py-24 z-20 border-t border-zinc-800 bg-zinc-900 overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16 max-w-6xl mx-auto">
            <div className="w-full lg:w-1/2 relative group">
              <div className="absolute -inset-2 bg-gradient-to-r from-orange-600 to-yellow-500 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
              <img src={imgProb} alt="Impact Consommateurs" className="relative rounded-3xl w-full object-cover border border-zinc-800 shadow-2xl z-10" />
            </div>
            <div className="w-full lg:w-1/2 flex flex-col justify-center">
              <h2 className="text-4xl md:text-5xl font-black italic tracking-tighter mb-8 uppercase text-white">
                Le Bénéfice <span className="text-orange-500">Consommateur</span>
              </h2>
              <div className="space-y-8 text-zinc-300 text-lg">
                <div className="border-l-4 border-orange-500 pl-6">
                  <h4 className="text-white font-bold text-xl mb-2 uppercase tracking-wide">Mieux contrôler la consommation</h4>
                  <p>Grâce à des portions standardisées et un pré-détaillage précis, le client final maîtrise parfaitement sa consommation de résine.</p>
                </div>
                <div className="border-l-4 border-orange-500 pl-6">
                  <h4 className="text-white font-bold text-xl mb-2 uppercase tracking-wide">Un avant et un après PHARMZ</h4>
                  <p>Nous proposons de solutionner en quelques simples pressions les problèmes de modelage, pré-détaillage, détaillage et personnalisation des produits CBD.</p>
                </div>
                <div className="border-l-4 border-orange-500 pl-6">
                  <h4 className="text-white font-bold text-xl mb-2 uppercase tracking-wide">Une intégration parfaite</h4>
                  <p>Nos outils, simples, utiles et fonctionnels, s'intègrent instantanément aux processus de fabrication et de vente en les améliorant grandement.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- NOUVELLE SECTION : MARCHÉ CIBLES --- */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-800 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16 max-w-7xl mx-auto">
            
            {/* Colonne Gauche : La carte pays.png */}
            {/* Colonne Gauche : La carte pays.png avec Zoom au clic */}
<div className="w-full lg:w-1/2 flex justify-center relative group">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-orange-600/10 rounded-full blur-[80px] pointer-events-none z-0"></div>
    
    {/* Conteneur cliquable */}
    <div 
      className="relative cursor-pointer group" 
      onClick={() => openMoldLightbox(imgPays, "Déploiement International")}
    >
        <img 
          src={imgPays} 
          alt="Carte du marché CBD" 
          className="w-full max-w-lg object-contain drop-shadow-[0_0_20px_rgba(249,115,22,0.3)] relative z-10 transition-transform duration-700 group-hover:scale-105" 
        />
          {/* Icône Loupe au survol */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20">
            <span className="text-4xl">🔍</span>
          </div>
                </div>
              </div>
            {/* Colonne Droite : Les cibles */}
            <div className="w-full lg:w-1/2">
                <h2 className="text-4xl md:text-6xl font-black italic tracking-tighter mb-2 uppercase text-white">Marché <span className="text-orange-500">Cibles</span></h2>
                <p className="text-zinc-500 uppercase tracking-widest font-bold text-sm mb-10">Un déploiement international</p>
                
                <ul className="space-y-8">
                  <li className="flex items-start gap-5 bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800/50 hover:border-orange-500/50 transition-colors">
                    <div className="text-3xl p-2 bg-zinc-950 rounded-xl shadow-inner shadow-black/50">🌍</div>
                    <div>
                      <strong className="text-white text-xl block mb-1 uppercase tracking-wide">Producteurs & Exploitations</strong>
                      <span className="text-zinc-400">Producteurs de chanvre CBD et exploitations dans le monde entier.</span>
                    </div>
                  </li>
                  
                  <li className="flex items-start gap-5 bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800/50 hover:border-orange-500/50 transition-colors">
                    <div className="text-3xl p-2 bg-zinc-950 rounded-xl shadow-inner shadow-black/50">🤝</div>
                    <div>
                      <strong className="text-white text-xl block mb-1 uppercase tracking-wide">Coopératives Agricoles</strong>
                      <span className="text-zinc-400">Coopératives de producteurs de chanvre.</span>
                    </div>
                  </li>
                  
                  <li className="flex items-start gap-5 bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800/50 hover:border-orange-500/50 transition-colors">
                    <div className="text-3xl p-2 bg-zinc-950 rounded-xl shadow-inner shadow-black/50">📦</div>
                    <div>
                      <strong className="text-white text-xl block mb-1 uppercase tracking-wide">Grossistes & Revendeurs</strong>
                      <span className="text-zinc-400">Des centaines de milliers de professionnels de la revente.</span>
                    </div>
                  </li>
                  
                  <li className="flex items-start gap-5 bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800/50 hover:border-orange-500/50 transition-colors">
                    <div className="text-3xl p-2 bg-zinc-950 rounded-xl shadow-inner shadow-black/50">🏪</div>
                    <div>
                      <strong className="text-white text-xl block mb-1 uppercase tracking-wide">Coffee Shops</strong>
                      <span className="text-zinc-400">Déploiement majeur en Europe et aux États-Unis (USA).</span>
                    </div>
                  </li>
                </ul>
            </div>

          </div>
        </div>
      </section>

      {/* LIGHTBOX NARRATIVE */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 cursor-zoom-out animate-[fadeIn_0.3s_ease-out] backdrop-blur-md" onClick={() => setIsLightboxOpen(false)}>
          <button className="absolute top-8 right-8 text-white/50 hover:text-orange-500 transition-colors text-6xl font-light">&times;</button>
          <div className="relative max-w-5xl max-h-[90vh] w-full flex justify-center">
            <img src={slides[currentSlide].img} alt={slides[currentSlide].title} className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-[0_0_100px_rgba(249,115,22,0.15)] animate-[scaleIn_0.3s_ease-out]" onClick={(e) => e.stopPropagation()} />
            <div className="absolute -bottom-12 left-0 right-0 text-center text-zinc-400 font-bold tracking-widest uppercase">{slides[currentSlide].title}</div>
          </div>
        </div>
      )}

      {/* LIGHTBOX DE LA GAMME D'OUTILS */}
      {isMoldLightboxOpen && selectedMoldData && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 cursor-zoom-out animate-[fadeIn_0.3s_ease-out] backdrop-blur-md" onClick={() => setIsMoldLightboxOpen(false)}>
          <button className="absolute top-8 right-8 text-white/50 hover:text-orange-500 transition-colors text-6xl font-light">&times;</button>
          <div className="relative max-w-5xl max-h-[90vh] w-full flex justify-center">
            <img src={selectedMoldData.image} alt={selectedMoldData.title} className="max-w-full max-h-[85vh] object-contain animate-[scaleIn_0.3s_ease-out]" onClick={(e) => e.stopPropagation()} />
            <div className="absolute -bottom-12 left-0 right-0 text-center text-zinc-400 font-bold tracking-widest uppercase text-xl">
              {selectedMoldData.title}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ==========================================
// COMPOSANT PRINCIPAL : APP
// ==========================================
const App = () => {
  const [currentPage, setCurrentPage] = useState('accueil');

  return (
    <div className="bg-zinc-950 text-white min-h-screen font-sans selection:bg-orange-600 overflow-x-hidden">
      
      {/* NAVBAR FIXE AVEC PADDING AGRANDI POUR LE CLIC */}
      <nav className="fixed top-0 w-full z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-900 py-4 px-6 flex justify-between items-center">
          <button 
            onClick={() => {
              // pour remettre a la page sur 'accueil'
              setCurrentPage('accueil');
              // 2. On force le défilement tout en haut instantanément
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }} 
            className="font-black italic text-xl tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-500 cursor-pointer hover:scale-105 transition-transform px-2"
          >
            PHARMZ
          </button>
        <div className="flex gap-2 md:gap-4 text-xs font-bold uppercase tracking-widest text-zinc-400">
          <button onClick={() => setCurrentPage('accueil')} className={`px-4 py-2 rounded-lg transition-all hover:text-white hover:bg-zinc-900 ${currentPage === 'accueil' ? 'text-orange-500 bg-zinc-900/50' : ''}`}>Accueil</button>
          <button onClick={() => setCurrentPage('contact')} className={`px-4 py-2 rounded-lg transition-all hover:text-white hover:bg-zinc-900 ${currentPage === 'contact' ? 'text-orange-500 bg-zinc-900/50' : ''}`}>Contact</button>
          <button className="px-4 py-2 opacity-50 cursor-not-allowed">Page 3 (À venir)</button>
        </div>
      </nav>

      {/* Rendu conditionnel des pages */}
      {currentPage === 'accueil' ? <HomePage /> : <Contact />}

      <footer className="py-10 text-center border-t border-zinc-900 bg-zinc-950">
        <p className="text-zinc-600 text-xs uppercase tracking-widest">© 2026 PHARMZ FRANCE - Conçu pour l'industrie</p>
      </footer>
      
    </div>
  );
};

export default App;