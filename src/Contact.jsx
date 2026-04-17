import React, { useState } from 'react';
import Swal from 'sweetalert2'; // pour les sweet alertes
import emailjs from '@emailjs/browser'; // pour envoie des emails 
import qrFb from './assets/Qr-code-fb.png'; // facebook qrcode
import qrLink from './assets/Qr-code-link.png';// linkedin qr code

const Contact = () => {
  const [formData, setFormData] = useState({ company: '', email: '', message: '' });

  // LA SWEET ALERT MAGNIFIQUE POUR LE TÉLÉPHONE
  const handlePhoneClick = (e) => {
    e.preventDefault();
    const phoneNumber = "+33759113591";
    
    Swal.fire({
      title: '<span style="color:#f97316; font-family:cursive; font-style:oblique; font-weight:900; font-size:1.5em;"></span>',
      html: `
        <div style="margin-top: 20px; text-align: center;">
          <div style="background: linear-gradient(135deg, #18181b 0%, #27272a 100%); padding: 25px; border: 1px solid #3f3f46; border-radius: 20px; box-shadow: 0 10px 25px rgba(0,0,0,0.5);">
            <div style="font-size: 50px; margin-bottom: 15px;">📱</div>
            <p style="color: #a1a1aa; font-size: 0.9em; text-transform: uppercase; letter-spacing: 2px; font-weight: bold; margin-bottom: 5px;">Ligne Directe</p>
            <h2 style="color: white; font-size: 1.8em; font-weight: 900; margin-bottom: 20px;">${phoneNumber}</h2>
            <div style="display: flex; flex-direction: column; gap: 10px;">
              <p style="color: #71717a; font-size: 0.85em; font-style: italic;">"Disponible pour vos projets de production CBD"</p>
            </div>
          </div>
        </div>
      `,
      showConfirmButton: true,
      showDenyButton: true,
      showCloseButton: true,
      background: '#09090b',
      color: '#fff',
      confirmButtonText: '⚡ WhatsApp Direct',
      denyButtonText: '📋 Copier le numéro',
      confirmButtonColor: '#22c55e',
      denyButtonColor: '#3f3f46',
      customClass: {
        popup: 'rounded-3xl border border-zinc-800 shadow-2xl',
        confirmButton: 'rounded-xl font-bold uppercase tracking-widest text-xs py-3',
        denyButton: 'rounded-xl font-bold uppercase tracking-widest text-xs py-3'
      }
    }).then((result) => {
      if (result.isConfirmed) {
        window.open(`https://wa.me/${phoneNumber.replace('+', '').replace(/\s/g, '')}`, '_blank');
        Swal.fire({ title: 'Redirection...', timer: 800, showConfirmButton: false, icon: 'success', background: '#09090b', color: '#fff' });
      } else if (result.isDenied) {
        navigator.clipboard.writeText(phoneNumber);
        Swal.fire({
          toast: true,
          position: 'top-end',
          icon: 'success',
          title: 'Numéro copié !',
          showConfirmButton: false,
          timer: 2000,
          background: '#18181b',
          color: '#fff'
        });
      }
    });
  };

const handleSubmit = (e) => {
  e.preventDefault();

  if (!formData.company || !formData.email || !formData.message) {
    Swal.fire({
      title: 'Champs obligatoires',
      text: 'Veuillez remplir tous les champs.',
      icon: 'warning',
      confirmButtonColor: '#f97316',
      background: '#09090b',
      color: '#fff'
    });
    return;
  }

  Swal.fire({
    title: 'Envoi en cours...',
    allowOutsideClick: false,
    didOpen: () => { Swal.showLoading() },
    background: '#09090b',
    color: '#fff'
  });

  // --- REMPLACE ICI AVEC TES INFOS RÉELLES ---
  const serviceID = 'service_8tqmsq3'; 
  const templateID = 'template_7yuiybb'; // <-- L'ID après avoir cliqué sur Save
  const publicKey = 'hSWF4737qIX7Q-1aN';    // <-- À trouver dans l'onglet Account

  const templateParams = {
    company: formData.company,
    email: formData.email,
    message: formData.message,
    // On ajoute 'name' pour correspondre à ton template sur la photo si tu veux
    // name: formData.company, 
  };

  emailjs.send(serviceID, templateID, templateParams, publicKey)
    .then((response) => {
      Swal.fire({
        title: 'DEMANDE ENVOYÉE !',
        text: `Merci ${formData.company}, nous avons bien reçu votre mail.`,
        icon: 'success',
        confirmButtonColor: '#f97316',
        background: '#09090b',
        color: '#fff'
      });
      setFormData({ company: '', email: '', message: '' });
    })
    .catch((err) => {
      console.error('Erreur EmailJS:', err);
      Swal.fire({
        title: 'Erreur d\'envoi',
        text: 'Un problème technique est survenu. Vérifie tes clés EmailJS.',
        icon: 'error',
        background: '#09090b',
        color: '#fff'
      });
    });
};

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 flex flex-col items-center bg-zinc-950 animate-[fadeIn_0.5s_ease-in-out]">
      <div className="text-center mb-16 relative z-10">
        <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter mb-4 text-white uppercase">REJOIGNEZ <span className="text-orange-500">PHARMZ</span></h1>
        <p className="text-xl text-zinc-400 max-w-2xl mx-auto font-light">
          Prêt à passer de 10 minutes à 10 secondes ? Contactez-nous ou flashez nos codes pour nous suivre.
        </p>
      </div>

      <div className="w-full max-w-5xl grid md:grid-cols-2 gap-12 relative z-10">
        <div className="flex flex-col gap-8">
            <div className="bg-zinc-900/50 p-8 rounded-3xl border border-zinc-800 shadow-xl">
              <h3 className="text-2xl font-black italic mb-6 text-white uppercase tracking-tighter">Contact Direct</h3>
              <div className="mb-6 border-l-2 border-orange-500 pl-4">
                <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold mb-1">Email Professionnel</p>
                <a href="mailto:mehdibarjij00@gmail.com" className="text-lg md:text-xl font-bold hover:text-orange-500 transition-colors break-all text-white">Pharmz.france@gmail.com</a>
              </div>
              
              {/* BLOC TÉLÉPHONE AVEC INDICATION CLIQUABLE */}
              <div className="border-l-2 border-orange-500 pl-4">
                <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold mb-1">Ligne & WhatsApp</p>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={handlePhoneClick}
                    className="text-lg md:text-xl font-bold hover:text-orange-500 transition-colors text-white text-left"
                  >
                    +33 7 59 11 35 91
                  </button>
                  
                  <span className="flex items-center gap-1 bg-orange-500/10 border border-orange-500/20 px-2 py-1 rounded-full animate-pulse cursor-pointer" onClick={handlePhoneClick}>
                    <span className="text-[10px] text-orange-500 font-black uppercase tracking-tighter">Cliquez ici</span>
                    <span className="text-xs">👆</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-zinc-900/50 p-8 rounded-3xl border border-zinc-800 shadow-xl">
              <h3 className="text-2xl font-black italic mb-6 text-white text-center uppercase tracking-tighter">Nos Réseaux</h3>
              <div className="flex gap-4">
                <div className="flex-1 bg-blue-600/5 border border-blue-600/20 p-4 rounded-xl flex flex-col items-center hover:bg-blue-600/10 transition-colors group">
                    <div className="text-blue-500 text-3xl mb-1 font-black">f</div>
                    <div className="w-24 h-24 bg-white p-1 rounded-lg shadow-lg overflow-hidden group-hover:scale-105 transition-transform">
                        <img src={qrFb} alt="QR Code Facebook" className="w-full h-full object-cover" />
                    </div>
                </div>
                <div className="flex-1 bg-sky-600/5 border border-sky-600/20 p-4 rounded-xl flex flex-col items-center hover:bg-sky-600/10 transition-colors group">
                    <div className="text-sky-500 text-3xl mb-1 font-black italic">in</div>
                    <div className="w-24 h-24 bg-white p-1 rounded-lg shadow-lg overflow-hidden group-hover:scale-105 transition-transform">
                        <img src={qrLink} alt="QR Code LinkedIn" className="w-full h-full object-cover" />
                    </div>
                </div>
              </div>
            </div>
        </div>

        <div className="bg-zinc-900/30 p-8 rounded-3xl border border-zinc-800 shadow-xl h-fit">
            <h3 className="text-2xl font-black italic mb-8 text-white uppercase tracking-tighter">Demande de Devis</h3>
            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Entreprise / Labo</label>
                <input 
                  type="text" 
                  value={formData.company}
                  onChange={(e) => setFormData({...formData, company: e.target.value})}
                  className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-white focus:border-orange-500 transition-colors outline-none" 
                  placeholder="Ex: CBD Premium" 
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Votre Email</label>
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-white focus:border-orange-500 transition-colors outline-none" 
                  placeholder="contact@votre-entreprise.com" 
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Détails du projet</label>
                <textarea 
                  rows="5" 
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-white focus:border-orange-500 transition-colors outline-none resize-none" 
                  placeholder="Modèles souhaités, quantités..."
                ></textarea>
              </div>
              <button 
                type="submit"
                className="bg-gradient-to-r from-orange-600 to-orange-500 text-white font-black italic tracking-wider py-4 rounded-xl hover:shadow-[0_0_20px_rgba(249,115,22,0.4)] transition-all uppercase mt-2"
              >
                Envoyer la demande
              </button>
            </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;