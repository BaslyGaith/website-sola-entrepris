'use client';

import React from "react"

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Phone, Mail, MapPin, Clock, AlertCircle, Upload, Trash2, ImageIcon, CheckCircle2, X } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';


interface ContactProps {
  isModal?: boolean;
}

export default function Contact({ isModal = false }: ContactProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    projectDescription: '',
    privacy: false,
  });
  const [images, setImages] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      setFormData((prev) => ({
        ...prev,
        [name]: (e.target as HTMLInputElement).checked,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      const totalImages = images.length + selectedFiles.length;

      if (totalImages > 10) {
        alert("Vous pouvez ajouter un maximum de 10 images.");
        return;
      }

      setImages((prev) => [...prev, ...selectedFiles]);
    }
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };



  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Créer un iframe caché pour recevoir la réponse (évite la redirection)
      let iframe = document.getElementById('formsubmit-iframe') as HTMLIFrameElement;
      if (!iframe) {
        iframe = document.createElement('iframe');
        iframe.id = 'formsubmit-iframe';
        iframe.name = 'formsubmit-iframe';
        iframe.style.display = 'none';
        document.body.appendChild(iframe);
      }

      // Créer un vrai formulaire HTML (FormSubmit supporte les fichiers uniquement via formulaire traditionnel)
      const form = document.createElement('form');
      form.method = 'POST';
      form.enctype = 'multipart/form-data';
      form.action = 'https://formsubmit.co/mohamedgaithb@gmail.com';
      form.target = 'formsubmit-iframe';
      form.style.display = 'none';

      // Ajouter les champs texte
      const fields: Record<string, string> = {
        'Nom': formData.fullName,
        'Téléphone': formData.phone,
        'Email': formData.email || 'Non fourni',
        'Projet': formData.projectDescription,
        '_subject': '🏠 Nouveau Devis - ' + formData.fullName,
        '_template': 'table',
        '_language': 'fr',
        '_cc': 'devis@entreprisesolacouverture.fr',
        '_captcha': 'false',
        '_next': window.location.href,
      };

      Object.entries(fields).forEach(([name, value]) => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = name;
        input.value = value;
        form.appendChild(input);
      });

      // Ajouter les images en pièces jointes
      if (images.length > 0) {
        const dt = new DataTransfer();
        images.forEach((img) => dt.items.add(img));

        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.name = 'attachment';
        fileInput.multiple = true;
        fileInput.files = dt.files;
        form.appendChild(fileInput);
      }

      document.body.appendChild(form);

      // Détecter la fin de l'envoi via l'iframe
      let submitted = false;

      iframe.onload = () => {
        if (!submitted) {
          submitted = true;
          setIsSubmitting(false);
          setIsSubmitted(true);
          setFormData({ fullName: '', phone: '', email: '', projectDescription: '', privacy: false });
          setImages([]);
          try { document.body.removeChild(form); } catch (err) { }

          // Faire défiler vers le haut du message de succès
          window.scrollTo({ top: document.getElementById('contact')?.offsetTop || 0, behavior: 'smooth' });
        }
      };

      // Timeout de sécurité (si l'iframe ne se charge pas)
      setTimeout(() => {
        if (!submitted) {
          submitted = true;
          setIsSubmitting(false);
          setIsSubmitted(true);
          setFormData({ fullName: '', phone: '', email: '', projectDescription: '', privacy: false });
          setImages([]);
          try { document.body.removeChild(form); } catch (err) { }
        }
      }, 8000);

      // Soumettre le formulaire
      form.submit();

    } catch (error: any) {
      console.error('Form submission error:', error);
      setIsSubmitting(false);
      // Au lieu de confirm, on laisse l'utilisateur réessayer ou nous appeler
      alert("Une erreur technique s'est produite. Veuillez nous appeler directement.");
    }
  };

  const Container = isModal ? 'div' : 'section';

  return (
    <Container
      id="contact"
      className={`w-full relative overflow-hidden ${isModal ? 'p-4 md:p-8 bg-white' : 'bg-slate-50 py-24 md:py-32'}`}
    >
      {!isModal && (
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      )}

      <div className={`mx-auto ${isModal ? 'w-full' : 'max-w-7xl px-4 md:px-8'} relative`}>
        <div className="mb-12 md:mb-24 text-center">
          <h2 className={`mb-6 md:mb-8 font-black tracking-tight text-slate-900 uppercase ${isModal ? 'text-3xl md:text-4xl' : 'text-5xl md:text-6xl lg:text-7xl'}`}>
            {isSubmitted ? "C'est " : "Demander un "}
            <span className="text-gradient">{isSubmitted ? "Envoyé !" : "Devis Gratuit"}</span>
          </h2>
          <div className="mx-auto h-2 w-32 rounded-full bg-primary" />
        </div>

        <div className={`grid gap-8 md:gap-16 ${isModal ? 'lg:grid-cols-2' : 'md:grid-cols-2'}`}>
          {/* Form Section */}
          <Card className={`rounded-[2.5rem] border-none bg-white relative overflow-hidden ${isModal ? 'p-8 md:p-12 shadow-none border border-slate-100' : 'p-12 md:p-16 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)]'}`}>
            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center space-y-6 animate-in fade-in zoom-in duration-500">
                <div className="h-24 w-24 rounded-full bg-green-50 flex items-center justify-center text-green-500 shadow-inner">
                  <CheckCircle2 className="h-12 w-12" />
                </div>
                <div className="space-y-4">
                  <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Merci beaucoup !</h3>
                  <p className="text-slate-500 font-medium leading-relaxed max-w-sm mx-auto">
                    Votre demande de devis a été transmise avec succès. Notre équipe vous recontactera par téléphone sous 24 heures.
                  </p>
                </div>
                <Button
                  onClick={() => setIsSubmitted(false)}
                  variant="outline"
                  className="rounded-full border-2 border-slate-100 font-bold hover:bg-slate-50 h-auto py-4 px-8"
                >
                  Envoyer une autre demande
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
                <div className="space-y-3">
                  <label htmlFor="fullName" className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
                    Nom Complet *
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    onInvalid={(e) => (e.target as HTMLInputElement).setCustomValidity('Merci de renseigner votre nom complet.')}
                    onInput={(e) => (e.target as HTMLInputElement).setCustomValidity('')}
                    className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50 px-6 py-5 transition-all focus:border-primary focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/5 text-lg font-bold text-slate-900 placeholder:text-slate-300 shadow-sm"
                    placeholder="Jean Dupont"
                  />
                </div>

                <div className="grid gap-6 md:gap-8 md:grid-cols-2">
                  <div className="space-y-3">
                    <label htmlFor="phone" className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
                      Téléphone *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      onInvalid={(e) => (e.target as HTMLInputElement).setCustomValidity('Merci de renseigner votre numéro de téléphone.')}
                      onInput={(e) => (e.target as HTMLInputElement).setCustomValidity('')}
                      className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50 px-6 py-5 transition-all focus:border-primary focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/5 text-lg font-bold text-slate-900 placeholder:text-slate-300 shadow-sm"
                      placeholder="07 67 19 02 80"
                    />
                  </div>

                  <div className="space-y-3">
                    <label htmlFor="email" className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50 px-6 py-5 transition-all focus:border-primary focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/5 text-lg font-bold text-slate-900 placeholder:text-slate-300 shadow-sm"
                      placeholder="votre@email.com"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label
                    htmlFor="projectDescription"
                    className="text-xs font-black uppercase tracking-[0.2em] text-slate-400"
                  >
                    Description du Projet *
                  </label>
                  <textarea
                    id="projectDescription"
                    name="projectDescription"
                    value={formData.projectDescription}
                    onChange={handleChange}
                    required
                    onInvalid={(e) => (e.target as HTMLTextAreaElement).setCustomValidity('Merci d\'expliquer brièvement votre projet.')}
                    onInput={(e) => (e.target as HTMLTextAreaElement).setCustomValidity('')}
                    rows={6}
                    className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50 px-6 py-5 transition-all focus:border-primary focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/5 text-lg font-bold text-slate-900 placeholder:text-slate-300 shadow-sm"
                    placeholder="Expliquez-nous vos besoins (rénovation, nettoyage, type de toiture...)"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
                    Photos du Projet (Max 10)
                  </label>
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                    {images.map((file, idx) => (
                      <div key={idx} className="relative group aspect-square rounded-xl bg-slate-50 border-2 border-slate-100 overflow-hidden">
                        <img
                          src={URL.createObjectURL(file)}
                          alt={`Preview ${idx}`}
                          className="h-full w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => removeImage(idx)}
                          className="absolute top-1 right-1 h-6 w-6 rounded-full bg-red-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                    {images.length < 10 && (
                      <label className="flex flex-col items-center justify-center aspect-square rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 cursor-pointer transition-all hover:bg-white hover:border-primary active:scale-95 group">
                        <div className="flex flex-col items-center gap-1 text-slate-400 group-hover:text-primary">
                          <Upload className="h-4 w-4 md:h-6 md:w-6" />
                          <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-widest text-center">Ajouter</span>
                        </div>
                        <input
                          type="file"
                          multiple
                          accept="image/*"
                          className="hidden"
                          onChange={handleImageChange}
                        />
                      </label>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="privacy"
                    name="privacy"
                    checked={formData.privacy}
                    onChange={handleChange}
                    required
                    onInvalid={(e) => (e.target as HTMLInputElement).setCustomValidity('Merci d\'accepter l\'utilisation de vos données pour être recontacté.')}
                    onInput={(e) => (e.target as HTMLInputElement).setCustomValidity('')}
                    className="mt-1.5 h-6 w-6 rounded-lg border-2 border-slate-200 transition-all checked:bg-primary cursor-pointer"
                  />
                  <label htmlFor="privacy" className="text-xs font-bold text-slate-400 leading-relaxed uppercase tracking-wider cursor-pointer select-none">
                    J'accepte que mes données soient utilisées pour être recontacté.
                  </label>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full rounded-2xl bg-primary py-10 text-xl font-black uppercase tracking-widest shadow-2xl shadow-primary/40 transition-all hover:scale-[1.02] hover:bg-primary/90 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Envoi en cours...' : 'Envoyer le Devis'}
                </Button>
              </form>
            )}
          </Card>

          {/* Contact Info Section */}
          <div className={`space-y-10 flex flex-col justify-center ${isModal ? 'hidden lg:flex' : 'lg:pl-12'}`}>
            <div className="space-y-10">
              <div>
                <h3 className="mb-4 text-3xl font-black text-slate-900 uppercase tracking-tighter leading-none">
                  Infos de <span className="text-primary">Contact</span>
                </h3>
                <div className="h-1.5 w-16 rounded-full bg-primary mb-8" />
                <p className="text-lg font-medium text-slate-500 italic">
                  "Notre équipe est à votre disposition pour répondre à toutes vos questions."
                </p>
              </div>

              <div className="grid gap-8">
                <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`} className="group flex items-center gap-6 p-6 rounded-3xl bg-white transition-all hover:bg-primary hover:scale-105 shadow-xl shadow-slate-200/50">
                  <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary transition-all group-hover:bg-white shadow-inner">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-white/60">Téléphone</span>
                    <span className="text-xl font-black text-slate-900 group-hover:text-white">{siteConfig.phone}</span>
                  </div>
                </a>

                <a href={`mailto:${siteConfig.email}`} className="group flex items-center gap-6 p-6 rounded-3xl bg-white transition-all hover:bg-primary hover:scale-105 shadow-xl shadow-slate-200/50">
                  <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary transition-all group-hover:bg-white shadow-inner">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-white/60">Email</span>
                    <span className="text-xl font-black text-slate-900 group-hover:text-white leading-none">{siteConfig.email}</span>
                  </div>
                </a>

                <div className="flex items-center gap-6 p-6 rounded-3xl bg-white shadow-xl shadow-slate-200/50">
                  <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Horaires</span>
                    <span className="text-xl font-black text-slate-900 leading-none">Lun - Sam: 8h00 - 18h00</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Emergency Service */}
            <div className="relative overflow-hidden rounded-[2.5rem] bg-slate-900 p-10 text-white shadow-2xl shadow-primary/40">
              <div className="absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-primary/20 blur-[60px]" />
              <div className="relative flex gap-6">
                <div className="h-14 w-14 rounded-2xl bg-white/10 flex items-center justify-center text-white shrink-0">
                  <AlertCircle className="h-8 w-8" />
                </div>
                <div>
                  <h4 className="mb-3 text-2xl font-black uppercase tracking-tighter leading-none">Dépannage d'Urgence</h4>
                  <p className="mb-8 font-bold text-slate-400 leading-relaxed">
                    Une fuite ou un sinistre ? Intervention rapide 24h/24 et 7j/7 pour sécuriser votre toiture.
                  </p>
                  <Button className="rounded-full bg-white text-primary font-black uppercase tracking-widest px-8 py-6 hover:bg-slate-50 transition-all hover:scale-105" asChild>
                    <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}>Péril immédiat</a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}
