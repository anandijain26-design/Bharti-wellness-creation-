import React, { useState } from 'react';
import { Leaf, ShieldCheck, HeartPulse, Send, PhoneCall, CheckCircle2, ChevronDown, Package, Truck, CreditCard } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import bottleImg from './assets/images/supplement_bottle_1781233766807.jpg';

export default function App() {
  const [quantity, setQuantity] = useState<number | ''>(1);
  const [paymentType, setPaymentType] = useState<string>('upi');
  const [courierService, setCourierService] = useState<string>('standard');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const discountedPrice = 640;
  const originalPrice = 799;
  const totalSubtotal = (Number(quantity) || 0) * discountedPrice;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Process WhatsApp default order action
    const text = `Hello Bharti Wellness! I would like to order ${quantity}x Moringa Plus+ bottle(s) for ₹${totalSubtotal}.%0A%0AEmail: ${email}%0APhone: ${phone}%0AAddress: ${address}%0APayment: ${paymentType}%0ACourier: ${courierService}`;
    window.open(`https://wa.me/919916317230?text=${text}`, '_blank');
    
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Navbar */}
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-natural-200">
        <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Leaf className="w-8 h-8 text-natural-600" />
            <div>
              <h1 className="text-xl font-serif font-bold text-natural-900 leading-none">Bharti Wellness</h1>
              <p className="text-sm text-natural-600 italic">Feel Good, Life Better</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <a href="#ingredients" className="text-sm font-medium text-natural-700 hover:text-natural-900 transition-colors">Ingredients</a>
            <a href="#order" className="bg-natural-800 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-natural-900 transition-all shadow-sm">
              Order Now
            </a>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        {/* Hero Section (Poster Recreation) */}
        <section className="relative overflow-hidden bg-gradient-to-br from-natural-50 via-white to-natural-100 pt-12 pb-0 border-b border-natural-200">
          {/* Faint background decorative elements */}
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-natural-200/40 rounded-full blur-3xl opacity-60 translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-amber-100/30 rounded-full blur-3xl opacity-60 -translate-x-1/3 translate-y-1/3 pointer-events-none"></div>

          <div className="max-w-6xl mx-auto px-4 relative z-10">
            <div className="grid lg:grid-cols-12 gap-12 items-center mb-16">
              
              {/* Product Image Column */}
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="lg:col-span-5 relative"
              >
                <div className="relative z-10 flex items-center justify-center p-4">
                  {/* Backdrop glow for bottle */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-natural-300 to-transparent opacity-30 blur-2xl rounded-full"></div>
                  <img 
                    src={bottleImg} 
                    alt="Moringa Plus+ Supplement Bottle" 
                    className="w-full max-w-md object-contain relative z-10 drop-shadow-2xl scale-105"
                  />
                </div>
              </motion.div>

              {/* Typography and Features Column */}
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className="lg:col-span-7 flex flex-col justify-center items-start md:items-center lg:items-start text-left md:text-center lg:text-left"
              >
                {/* Top Badge */}
                <div className="bg-natural-900 text-white px-5 py-1.5 rounded-full text-xs md:text-sm font-bold tracking-widest uppercase mb-6 shadow-sm">
                  NATURE-INSPIRED WELLNESS
                </div>

                {/* Main Heading */}
                <h2 className="text-6xl md:text-8xl font-black font-sans leading-none tracking-tight mb-2 flex flex-col md:flex-row lg:flex-col gap-2">
                  <span className="text-natural-800">Moringa</span>
                  <span className="text-orange-500">Plus+</span>
                </h2>

                {/* Sub Heading Badge */}
                <div className="bg-green-600 text-white px-6 py-2 rounded-md text-sm md:text-lg font-bold shadow-md transform -skew-x-6 mb-8 mt-2">
                  <span className="inline-block transform skew-x-6">with Sea Buckthorn & Curcumin</span>
                </div>

                {/* Catchphrase */}
                <p className="font-serif italic text-2xl md:text-3xl text-natural-800 mb-10 w-full">
                  Feel the Glow,<br/>Let Wellness Flow.
                </p>

                {/* Bullets List */}
                <div className="space-y-6 w-full max-w-md md:max-w-xl">
                  {/* Bullet 1 */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 shrink-0 bg-natural-100 rounded-full border border-natural-300 flex items-center justify-center">
                      <Leaf className="w-6 h-6 text-natural-700" />
                    </div>
                    <div>
                      <h4 className="font-black text-natural-900 text-base md:text-lg uppercase tracking-wide leading-tight">PLANT-BASED NUTRITION</h4>
                      <p className="text-natural-600 text-sm md:text-base">Goodness of Nature</p>
                    </div>
                  </div>
                  
                  <div className="w-full h-px bg-natural-200/80"></div>

                  {/* Bullet 2 */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 shrink-0 bg-natural-100 rounded-full border border-natural-300 flex items-center justify-center">
                      <ShieldCheck className="w-6 h-6 text-natural-700" />
                    </div>
                    <div>
                      <h4 className="font-black text-natural-900 text-base md:text-lg uppercase tracking-wide leading-tight">PREMIUM INGREDIENTS</h4>
                      <p className="text-natural-600 text-sm md:text-base">Carefully Selected</p>
                    </div>
                  </div>

                  <div className="w-full h-px bg-natural-200/80"></div>

                  {/* Bullet 3 */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 shrink-0 bg-natural-100 rounded-full border border-natural-300 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-natural-700"><circle cx="12" cy="5" r="1"/><path d="m9 20 3-6 3 6"/><path d="m9 8 6 1-2 4"/><path d="M14 2 9 8"/></svg>
                    </div>
                    <div>
                      <h4 className="font-black text-natural-900 text-base md:text-lg uppercase tracking-wide leading-tight">DAILY WELLNESS SUPPORT</h4>
                      <p className="text-natural-600 text-sm md:text-base">For an Active You</p>
                    </div>
                  </div>

                  <div className="w-full h-px bg-natural-200/80"></div>

                  {/* Bullet 4 */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 shrink-0 bg-natural-100 rounded-full border border-natural-300 flex items-center justify-center">
                      <HeartPulse className="w-6 h-6 text-natural-700" />
                    </div>
                    <div>
                      <h4 className="font-black text-natural-900 text-base md:text-lg uppercase tracking-wide leading-tight">BETTER NUTRITION</h4>
                      <p className="text-natural-600 text-sm md:text-base">BETTER YOU</p>
                    </div>
                  </div>
                </div>

              </motion.div>
            </div>
          </div>

          {/* WhatsApp Action Strip (Full width bottom of hero) */}
          <div className="w-full bg-gradient-to-r from-natural-900 to-green-950 text-white relative z-20 shadow-[0_-10px_40px_rgba(0,0,0,0.2)]">
            <div className="max-w-6xl mx-auto px-4 py-8 md:py-10 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
              <span className="text-2xl md:text-3xl font-bold tracking-wider uppercase text-natural-100 drop-shadow-sm">ORDER NOW ON</span>
              <a 
                href="https://wa.me/919916317230"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 bg-white text-green-700 px-8 py-3 rounded-full hover:scale-105 transition-transform duration-300 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
              >
                 <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 md:w-10 md:h-10 text-green-600"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
                 <span className="text-3xl md:text-5xl font-black tracking-tight">+91 99163 17230</span>
              </a>
            </div>

            {/* Micro footer below whatsapp */}
            <div className="bg-natural-950 px-4 py-8 text-natural-300">
              <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                <p className="font-bold tracking-wide italic whitespace-nowrap">By Bharti Wellness Pvt. Ltd.</p>
                <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8 text-xs md:text-sm font-bold uppercase">
                  <span className="flex items-center gap-2"><Leaf className="w-4 h-4"/> NATURE-INSPIRED WELLNESS</span>
                  <span className="flex items-center gap-2"><ShieldCheck className="w-4 h-4"/> TRUSTED QUALITY</span>
                  <span className="flex items-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M10 2v7.31"/><path d="M14 9.3V1.99"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/><path d="m5.52 16 1.4-1.93"/></svg> NO ADDED ARTIFICIAL COLORS</span>
                  <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4"/> MADE WITH CARE</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Nutritional Details Section */}
        <section id="ingredients" className="py-24 bg-white px-4 border-y border-natural-200">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-natural-900 mb-6">Supplement Facts</h2>
              <div className="inline-flex items-center gap-4 bg-natural-50 border border-natural-200 rounded-full px-6 py-2 mb-6">
                <span className="text-sm font-medium text-natural-800"><strong>Serving Size :</strong> 1 Capsules (1000mg)</span>
                <span className="w-1.5 h-1.5 rounded-full bg-natural-300"></span>
                <span className="text-sm font-medium text-natural-800"><strong>Serving Per Container :</strong> 60</span>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-natural-50 p-8 rounded-3xl border border-natural-200 hover:border-natural-400 transition-colors group">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                  <Leaf className="w-7 h-7 text-natural-600" />
                </div>
                <h3 className="text-xl font-bold text-natural-900 mb-3 font-serif">Moringa (500mg)</h3>
                <p className="text-natural-700 leading-relaxed">
                  Rich in vitamins A, C, E, calcium, potassium and protein. Support blood sugar, cholesterol and blood pressure levels.
                </p>
              </div>

              <div className="bg-natural-50 p-8 rounded-3xl border border-natural-200 hover:border-amber-400 transition-colors group">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                  <HeartPulse className="w-7 h-7 text-amber-500" />
                </div>
                <h3 className="text-xl font-bold text-natural-900 mb-3 font-serif">Sea Buckthorn (400mg)</h3>
                <p className="text-natural-700 leading-relaxed">
                  Rich in Omega 3, 6, 7 & 9, High in vitamins C, E and beta-carotene.
                </p>
              </div>

              <div className="bg-natural-50 p-8 rounded-3xl border border-natural-200 hover:border-orange-400 transition-colors group">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                  <ShieldCheck className="w-7 h-7 text-orange-500" />
                </div>
                <h3 className="text-xl font-bold text-natural-900 mb-3 font-serif">Curcumin (100mg)</h3>
                <p className="text-natural-700 leading-relaxed">
                  Anti inflammatory, anti-oxidant that supports joint, heart and brain health.
                </p>
              </div>
            </div>
            <div className="mt-8 text-center text-sm text-natural-500">
              * Excipients q.s.
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section id="benefits" className="py-24 bg-natural-50 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-natural-900 mb-6">Holistic Health Benefits</h2>
              <p className="text-natural-600 text-lg">Harnessing the combined power of nature's super-tonics.</p>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Immune Boosting Super Tonic", desc: "High vitamin C, beta-carotene, and antioxidants enhance immune defense." },
                { title: "Skin, Hair, and Nail Health", desc: "Omega-7 from seabuckthorn and proteins from moringa nourish tissues." },
                { title: "Anti-Aging Support", desc: "Antioxidants from both ingredients combat oxidative stress and may reduce visible aging." },
                { title: "Digestive Health", desc: "Both support gut lining integrity and help reduce inflammation." },
                { title: "Cardiometabolic Benefits", desc: "Potential to support healthy blood sugar, cholesterol, and blood pressure levels." }
              ].map((benefit, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border border-natural-200 shadow-sm">
                  <div className="w-10 h-10 bg-natural-100 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-5 h-5 text-natural-600" />
                  </div>
                  <h3 className="text-lg font-bold text-natural-900 mb-2">{benefit.title}</h3>
                  <p className="text-natural-600 text-sm leading-relaxed">{benefit.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Usage & Safety Section */}
        <section className="py-24 bg-white px-4 border-t border-natural-200">
          <div className="max-w-4xl mx-auto">
             <div className="bg-natural-900 rounded-[2rem] p-8 md:p-12 text-white shadow-xl">
               <h2 className="text-2xl md:text-3xl font-serif font-bold mb-8 text-center">Usage & Safety Guidelines</h2>
               
               <div className="grid md:grid-cols-2 gap-8">
                 <div className="space-y-6">
                   <div>
                     <h3 className="text-natural-400 text-sm font-medium mb-2 uppercase tracking-wider">Suggested Use</h3>
                     <p className="text-lg font-medium leading-relaxed">
                       1 capsule twice a day after meals or as directed by the healthcare Professional.
                     </p>
                   </div>
                   <div>
                     <h3 className="text-natural-400 text-sm font-medium mb-2 uppercase tracking-wider">Storage</h3>
                     <p className="text-base text-natural-200">
                       Store in a Dry & Cool Places.
                     </p>
                   </div>
                 </div>
                 
                 <div className="bg-amber-950/40 p-6 rounded-2xl border border-amber-900/50">
                   <h3 className="text-amber-500 text-sm font-medium mb-3 uppercase tracking-wider flex items-center gap-2">
                     <ShieldCheck className="w-4 h-4" /> Caution
                   </h3>
                   <p className="text-amber-200/90 text-sm leading-relaxed mb-3">
                     Keep out of reach of children.
                   </p>
                   <p className="text-amber-200/90 text-sm leading-relaxed">
                     Pregnant women or those under medication should consult a doctor or a medical professional before consumption.
                   </p>
                 </div>
               </div>
             </div>
          </div>
        </section>

        {/* Dynamic Order Form Section */}
        <section id="order" className="py-24 px-4 relative overflow-hidden">
          <div className="absolute bottom-0 left-0 -z-10 w-[600px] h-[600px] bg-natural-200/40 rounded-full blur-3xl opacity-50 -translate-x-1/2 translate-y-1/2"></div>
          
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl border border-natural-100">
              <div className="text-center mb-10">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-natural-900 mb-4">Secure Your Order</h2>
                <div className="inline-flex flex-col items-center">
                  <div className="flex items-center justify-center gap-3 text-2xl mb-2">
                    <span className="text-natural-400 line-through decoration-1">₹{originalPrice}</span>
                    <span className="font-bold text-natural-900">₹{discountedPrice}</span>
                    <span className="bg-natural-100 text-natural-800 text-sm font-semibold px-3 py-1 rounded-full">20% OFF</span>
                  </div>
                  <p className="text-sm font-medium text-amber-600 bg-amber-50 px-4 py-1.5 rounded-full">For the first 100 orders only</p>
                </div>
              </div>

              {isSuccess ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-natural-900 mb-2">Order Request Logged</h3>
                  <p className="text-natural-600 mb-8 max-w-md mx-auto">Your order details have been securely recorded. Our team will contact you shortly to confirm transport and delivery.</p>
                  <button 
                    onClick={() => setIsSuccess(false)}
                    className="bg-natural-100 text-natural-800 px-6 py-3 rounded-full font-medium hover:bg-natural-200 transition-colors"
                  >
                    Place Another Order
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Order Options */}
                  <div className="grid md:grid-cols-2 gap-6 p-6 bg-natural-50 rounded-2xl border border-natural-200">
                    <div>
                      <label className="block text-sm font-medium text-natural-900 mb-2">Quantity (Bottles)</label>
                      <div className="relative">
                        <input 
                          type="number"
                          min="1"
                          required
                          value={quantity || ''}
                          onChange={(e) => setQuantity(e.target.value === '' ? '' as any : Math.max(1, Number(e.target.value)))}
                          onBlur={(e) => { 
                            if (!quantity || quantity < 1) setQuantity(1); 
                          }}
                          className="w-full bg-white border border-natural-300 text-natural-900 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-natural-500 font-medium"
                          placeholder="Enter quantity"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col justify-end">
                      <div className="bg-white border border-natural-200 rounded-xl p-3 flex items-center justify-between shadow-sm">
                        <span className="text-sm font-medium text-natural-600">Subtotal:</span>
                        <span className="text-xl font-bold text-natural-900">₹{totalSubtotal}</span>
                      </div>
                    </div>
                  </div>

                  {/* Customer Details */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-bold text-natural-900 font-serif border-b border-natural-200 pb-2">Customer Details</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-natural-900 mb-1.5">Email Address *</label>
                        <input 
                          type="email" 
                          id="email" 
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full border border-natural-300 bg-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-natural-500"
                          placeholder="you@email.com"
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-natural-900 mb-1.5">Phone Number *</label>
                        <input 
                          type="tel" 
                          id="phone" 
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full border border-natural-300 bg-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-natural-500"
                          placeholder="+91 99163 17230"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="address" className="block text-sm font-medium text-natural-900 mb-1.5">Complete Delivery Address *</label>
                      <textarea 
                        id="address" 
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        rows={3}
                        className="w-full border border-natural-300 bg-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-natural-500 resize-none"
                        placeholder="House/Flat No., Street, Area, City, Pincode"
                      ></textarea>
                    </div>
                  </div>

                  {/* Logistics & Payment */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-bold text-natural-900 font-serif border-b border-natural-200 pb-2">Logistics & Payment</h3>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Courier Selection */}
                      <fieldset>
                        <legend className="block text-sm font-medium text-natural-900 mb-3 flex items-center gap-2">
                          <Truck className="w-4 h-4 text-natural-500" />
                          Recommended Courier
                        </legend>
                        <div className="space-y-3">
                          {[
                            { id: 'standard', label: 'Standard Delivery' },
                            { id: 'express', label: 'Express Priority Air' }
                          ].map(service => (
                            <label key={service.id} className={`flex items-center p-3 border rounded-xl cursor-pointer transition-colors ${courierService === service.id ? 'border-natural-600 bg-natural-50' : 'border-natural-200 hover:border-natural-300'}`}>
                              <input 
                                type="radio" 
                                name="courier" 
                                value={service.id} 
                                checked={courierService === service.id}
                                onChange={(e) => setCourierService(e.target.value)}
                                className="w-4 h-4 text-natural-600 border-natural-300 focus:ring-natural-600 focus:ring-offset-0" 
                              />
                              <span className="ml-3 text-sm font-medium text-natural-900">{service.label}</span>
                            </label>
                          ))}
                        </div>
                      </fieldset>

                      {/* Payment Selection */}
                      <fieldset>
                        <legend className="block text-sm font-medium text-natural-900 mb-3 flex items-center gap-2">
                          <CreditCard className="w-4 h-4 text-natural-500" />
                          Payment Type
                        </legend>
                        <div className="space-y-3">
                          {[
                            { id: 'upi', label: 'UPI / QR Scan Only' }
                          ].map(payment => (
                            <label key={payment.id} className={`flex items-center p-3 border rounded-xl cursor-pointer transition-colors ${paymentType === payment.id ? 'border-natural-600 bg-natural-50' : 'border-natural-200 hover:border-natural-300'}`}>
                              <input 
                                type="radio" 
                                name="payment" 
                                value={payment.id} 
                                checked={paymentType === payment.id}
                                onChange={(e) => setPaymentType(e.target.value)}
                                className="w-4 h-4 text-natural-600 border-natural-300 focus:ring-natural-600 focus:ring-offset-0" 
                              />
                              <span className="ml-3 text-sm font-medium text-natural-900">{payment.label}</span>
                            </label>
                          ))}
                        </div>
                      </fieldset>
                    </div>
                  </div>

                  {/* Summary Callout */}
                  <div className="bg-natural-900 text-white p-6 rounded-2xl">
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-medium text-natural-200">Moringa Plus+ ({quantity || 0} Bottle{Number(quantity) !== 1 ? 's' : ''})</span>
                      <span className="text-xl font-bold">₹{totalSubtotal}</span>
                    </div>
                    <div className="pb-4 mb-4 border-b border-natural-700 flex justify-between items-center">
                      <span className="font-medium text-natural-200">Transport Cost</span>
                      <span className="bg-amber-500 text-natural-950 font-bold px-3 py-1 rounded-md text-sm shadow-sm inline-flex items-center gap-1">
                        ⚠️ Charged Additionally
                      </span>
                    </div>
                    <div className="bg-amber-950/40 border border-amber-500/30 p-4 rounded-xl mb-6">
                      <p className="text-sm text-amber-300 font-bold leading-relaxed mb-1">
                        IMPORTANT NOTICE:
                      </p>
                      <p className="text-xs text-amber-200/90 leading-relaxed">
                        The ₹{totalSubtotal} price above is <strong className="text-white">without any transport cost</strong>. Transport cost will be calculated and charged additionally based on your location and selected courier service. Our team will contact you to confirm transport charges before dispatch.
                      </p>
                    </div>
                    
                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full bg-white text-natural-900 py-4 rounded-xl font-bold text-shadow-sm hover:bg-natural-50 transition-colors disabled:opacity-70 flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>Processing...</>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          Complete Order via WhatsApp
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Footer & Contacts */}
      <footer className="bg-natural-950 text-natural-400 py-16 px-4 border-t border-natural-800">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8 border-b border-natural-900 pb-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Leaf className="w-6 h-6 text-natural-500" />
              <h2 className="text-xl font-serif font-bold text-white leading-none">Bharti Wellness</h2>
            </div>
            <p className="text-sm">Feel Good, Life Better.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <a 
              href="tel:+919916317230" 
              className="flex items-center gap-2 bg-natural-900 hover:bg-natural-800 border border-natural-800 px-6 py-3 rounded-full transition-colors text-white font-medium"
            >
              <PhoneCall className="w-5 h-5" />
              +91 99163 17230
            </a>
          </div>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 text-xs leading-relaxed text-natural-500">
          <div>
            <h4 className="text-natural-300 font-bold mb-2 uppercase tracking-wide">Marketed by:</h4>
            <p className="font-semibold text-natural-400 mb-1">Bharati Wellness</p>
            <p className="mt-2 text-white font-medium mb-3">fssai Lic. No.: 10126003000193</p>
            <p>Bharati Integrative Health and Wellness Pvt. Ltd.</p>
            <p>GF-1, Sri Santa Complex, Srinagar,</p>
            <p>Visakhapatnam-530002 (AP)</p>
            <p className="mt-2">Email: info@bharatiwellness.com</p>
            <p>Mob: +917997622633</p>
          </div>
          <div className="md:text-right flex flex-col md:items-end">
            <h4 className="text-natural-300 font-bold mb-2 uppercase tracking-wide">Mfg. by:</h4>
            <p className="font-semibold text-natural-400 mb-1">PIPASHA HEALTHCARE</p>
            <p className="mt-2 text-white font-medium mb-3">fssai Lic. No.: 1212599000053</p>
            <p>Plot No 234, JLPL Industrial Area,</p>
            <p>Sector 82, Mohali Punjab-140603</p>
            <div className="flex gap-2 mt-3 text-[10px] font-bold text-natural-300">
              <span className="px-2 py-1 border border-natural-700 rounded uppercase tracking-wider">ISO 9001</span>
              <span className="px-2 py-1 border border-natural-700 rounded uppercase tracking-wider">GMP</span>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-natural-900 text-sm text-center">
          <p>&copy; {new Date().getFullYear()} Bharti Wellness. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
