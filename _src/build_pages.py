import sys, re
sys.path.insert(0, 'C:/Users/DELL/vet-site/_src')
from legal import PRIVACY, TERMS
root = 'C:/Users/DELL/vet-site/'
idx = open(root + 'index.html', encoding='utf-8').read()
pre = idx[:idx.index('<main id="top">')]
post = idx[idx.index('</main>'):]

def page(name, title, desc, body):
    p = pre
    p = re.sub(r'<title>.*?</title>', f'<title>{title}</title>', p, count=1)
    p = re.sub(r'<meta name="claude:search" content="[^"]*">', f'<meta name="claude:search" content="{desc}">', p, count=1)
    p = p.replace('<link rel="stylesheet" href="css/site.css">', '<link rel="stylesheet" href="css/site.css">\n<link rel="stylesheet" href="css/pages.css">', 1)
    p = p.replace('<body data-page="home">', f'<body data-page="{name}">', 1)
    p = p.replace('<a href="#faq" data-nav="faq">FAQ</a>', '<a href="index.html#faq" data-nav="faq">FAQ</a>')
    q = post.replace('<li><a class="fl" href="#faq">FAQ</a></li>', '<li><a class="fl" href="index.html#faq">FAQ</a></li>')
    out = p + '<main id="top">\n' + body + '\n' + q
    open(root + name + '.html', 'w', encoding='utf-8').write(out)
    return len(out)

rd = lambda f: open(root + '_src/' + f, encoding='utf-8').read()
print('about', page('about', 'About Us | Purr &amp; Paw Clinic', 'About page for a veterinary clinic: its story, a scroll-drawn timeline, values cards, the vet team and support staff, and clinic stats. Warm teal and amber design with GSAP scroll animations.', rd('about.body.html')))
print('services', page('services', 'Services | Purr &amp; Paw Clinic', 'Services page for a veterinary clinic listing wellness exams, vaccinations, dental care, surgery, senior care, grooming and microchipping with prices, what is included and booking buttons. Includes a price list and service FAQ.', rd('services.body.html')))
print('contact', page('contact', 'Contact | Purr &amp; Paw Clinic', 'Contact page for a veterinary clinic with contact cards, live opening hours, an animated letter-style message form that folds into an envelope, and an illustrated map with directions.', rd('contact.body.html')))
print('privacy', page('privacy', 'Privacy Policy | Purr &amp; Paw Clinic', 'Privacy policy for a veterinary clinic with a table of contents that follows your reading position.', PRIVACY))
print('terms', page('terms', 'Terms &amp; Conditions | Purr &amp; Paw Clinic', 'Terms and conditions for a veterinary clinic covering appointments, cancellations, estimates, payments and website use.', TERMS))
