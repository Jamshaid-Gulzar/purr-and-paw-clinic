# builds the body of privacy.html and terms.html from simple section lists
def body(title, crumb, intro, sections):
    toc = ''.join(f'<a href="#{sid}">{h}</a>' for sid, h, _ in sections)
    secs = ''.join(f'<section id="{sid}" data-r><h2>{h}</h2>{html}</section>' for sid, h, html in sections)
    return f'''<section class="phero small">
 <div class="glow"></div><div class="glow g2"></div>
 <div class="wrap">
  <nav class="crumb phf" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span><b>{crumb}</b></nav>
  <h1 class="ph-title">{title}</h1>
  <p class="ph-lead phf">Last updated: December 14, 2026</p>
 </div>
</section>
<section class="band">
 <div class="wrap legal">
  <aside class="toc" id="toc"><p>On this page</p>{toc}<div class="rp"><i id="rp"></i></div></aside>
  <article class="ldoc" id="ldoc"><p class="lnote" data-r>{intro}</p>{secs}</article>
 </div>
</section>
<script>
{{
 const links=[...document.querySelectorAll('#toc a')];
 const spy=new IntersectionObserver(es=>es.forEach(e=>{{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}}),{{rootMargin:'-40% 0px -55% 0px'}});
 document.querySelectorAll('#ldoc section').forEach(s=>spy.observe(s));
 const doc=document.getElementById('ldoc'),rp=document.getElementById('rp');
 const prog=()=>{{const r=doc.getBoundingClientRect(),t=Math.min(1,Math.max(0,(innerHeight*.4-r.top)/(r.height-innerHeight*.4)));rp.style.width=(t*100).toFixed(1)+'%'}};
 addEventListener('scroll',prog,{{passive:true}});prog();
 (window.__pageQ=window.__pageQ||[]).push(({{gsap,split}})=>{{
  const tl=gsap.timeline({{paused:true}}),h=split('.ph-title','lines,words,chars');
  if(h)tl.from(h.chars,{{yPercent:115,rotate:5,stagger:.02,duration:1.1,ease:'expo.out'}},0);
  tl.from('.phero .phf',{{y:30,opacity:0,stagger:.1,duration:.9,ease:'expo.out'}},.3);
  window.__playHero=()=>tl.play();
  gsap.from('#toc a',{{x:-30,opacity:0,stagger:.05,duration:.8,ease:'expo.out',delay:.4}});
 }});
}}
</script>
'''

C = '<a href="contact.html">contact page</a>, by phone at (555) 214-9111 or by email at <a href="mailto:hello@purrandpaw.com">hello@purrandpaw.com</a>'

PRIVACY = body('Privacy <em>Policy</em>', 'Privacy Policy',
 'We keep this simple: we only collect what we need to care for your pet and run your appointments, and we never sell your information.',
 [('who', 'Who we are', '<p>Purr &amp; Paw Clinic ("we", "us") is a veterinary clinic at 2418 Hollow Oak Ln, Austin, TX 78741. This policy explains how we handle personal information when you use our website, book an appointment or visit the clinic.</p>'),
  ('collect', 'Information we collect', '<ul><li><strong>Contact details</strong> such as your name, phone number, email and address.</li><li><strong>Pet information</strong> such as your pet\'s name, species, breed, age and medical history.</li><li><strong>Booking details</strong> such as the service, date and time you choose and any notes you add.</li><li><strong>Payment information</strong>, processed by our payment provider. We don\'t store full card numbers.</li><li><strong>Website data</strong> such as pages visited and device type, collected through basic analytics.</li></ul>'),
  ('use', 'How we use it', '<ul><li>To book, confirm and remind you about appointments.</li><li>To provide veterinary care and keep accurate medical records.</li><li>To send estimates, invoices and receipts.</li><li>To answer your questions and messages.</li><li>To improve our website and services.</li></ul><p>We only send marketing emails if you opt in, and you can unsubscribe at any time.</p>'),
  ('share', 'When we share information', '<p>We never sell your personal information. We only share it when needed to care for your pet or run the clinic, for example with:</p><ul><li>Specialist or emergency hospitals you are referred to.</li><li>Laboratories that process your pet\'s tests.</li><li>Pet insurance providers, when you ask us to submit a claim.</li><li>Service providers that host our website, booking system and payments, under confidentiality agreements.</li><li>Authorities, where the law requires it (for example rabies vaccination records).</li></ul>'),
  ('cookies', 'Cookies and analytics', '<p>Our website uses a small number of cookies and local storage to remember your booking details on your device and to understand how visitors use the site. You can clear or block cookies in your browser settings; the site will still work.</p>'),
  ('keep', 'How long we keep it', '<p>We keep medical records for as long as Texas law requires and as long as your pet is a patient. Booking and contact information is kept while you are a client and deleted or anonymised when no longer needed.</p>'),
  ('rights', 'Your rights', '<p>You can ask to see, correct or delete the personal information we hold about you, or to stop receiving marketing. Residents of some states, such as California, have additional rights under local privacy laws. To make a request, contact us using the details below. We will respond within 30 days.</p>'),
  ('kids', 'Children', '<p>Our website and services are meant for adults. We do not knowingly collect personal information from children under 13.</p>'),
  ('security', 'Keeping your data safe', '<p>We use secure, encrypted systems for bookings, records and payments, and only staff who need access to your information can see it. No system is 100% secure, but we take reasonable steps to protect your data.</p>'),
  ('contact', 'Contact us', f'<p>Questions about this policy or your information? Reach us through our {C}.</p><p>We may update this policy from time to time. The date at the top shows when it last changed.</p>')])

TERMS = body('Terms &amp; <em>Conditions</em>', 'Terms &amp; Conditions',
 'These terms cover using our website and booking appointments with Purr &amp; Paw Clinic. By booking or using the site, you agree to them.',
 [('accept', 'Using our website', '<p>By using this website or booking an appointment, you agree to these terms. If you don\'t agree, please don\'t use the site. We may update these terms, and the date at the top shows the latest version.</p>'),
  ('services', 'Our services', '<p>We provide general veterinary care, including wellness exams, vaccinations, dental care, surgery, senior care, grooming and microchipping. Services and prices on the website are a guide and may change.</p>'),
  ('booking', 'Appointments and cancellations', '<ul><li>Online bookings are confirmed once you receive a booking reference.</li><li>Please arrive 10 minutes early for your appointment.</li><li>If you need to cancel or change, let us know at least <strong>24 hours</strong> before your appointment.</li><li>Repeated missed appointments without notice may require a deposit for future bookings.</li></ul>'),
  ('prices', 'Estimates and payment', '<p>We give you a written estimate before any treatment, and we won\'t go ahead without your approval. If your pet\'s needs change during treatment, we\'ll contact you before doing more. Payment is due at the time of service. We accept major cards, Apple Pay, Google Pay, CareCredit and Scratchpay.</p>'),
  ('advice', 'Medical information on this site', '<p>Information on this website is general and is not a substitute for an examination by a veterinarian. Always talk to a vet about your own pet. <strong>In an emergency, call us or the nearest emergency animal hospital right away</strong> instead of relying on the website.</p>'),
  ('meds', 'Prescriptions', '<p>We can only prescribe medication for pets we have examined recently, as required by law. Refill requests may need a check-up if your pet hasn\'t been seen in the last 12 months.</p>'),
  ('liability', 'Limitation of liability', '<p>We work hard to keep the website accurate and available, but we can\'t guarantee it will always be error-free or uninterrupted. To the extent allowed by law, we are not liable for losses arising from use of the website. Nothing in these terms limits our duty of care to your pet during treatment.</p>'),
  ('content', 'Website content', '<p>Text, photos, logos and design on this website belong to Purr &amp; Paw Clinic or are used with permission. Please don\'t copy or reuse them without asking us first.</p>'),
  ('law', 'Governing law', '<p>These terms are governed by the laws of the State of Texas, and any disputes will be handled by the courts of Travis County, Texas.</p>'),
  ('contact', 'Contact us', f'<p>Questions about these terms? Reach us through our {C}.</p>')])
