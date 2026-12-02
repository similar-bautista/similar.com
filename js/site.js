/* ====== ADMINISTRA TU SITIO AQUÍ ====== */
var CONFIG={email:'jorgebau.bak@gmail.com',whatsapp:'50378767457',social:[]};
/* whatsapp: número con código de país, ej. '50300000000'. social: [{label:'LinkedIn',url:'https://...'}] */
var PROJECTS=[
{name:'Construcción y Remodelaciones',summary:'Sitio web para un negocio de construcción y remodelaciones en general.',details:'',tech:[],features:[],image:'',url:''},
{name:'Salón de Belleza',summary:'Sitio web para una sala de belleza.',details:'',tech:[],features:[],image:'',url:''},
{name:'Reparación y Venta de Pantallas',summary:'Sitio web para un negocio de reparación de teléfonos y venta de pantallas.',details:'',tech:[],features:[],image:'',url:''},
{name:'Remodelación de Casas y Baños',summary:'Sitio web para un negocio de remodelación de casas y baños.',details:'',tech:[],features:[],image:'',url:''},
{name:'Barbería',summary:'Sitio web para una barbería.',details:'',tech:[],features:[],image:'',url:''},
{name:'Comercio Electrónico',summary:'Sitio web de tienda en línea (comercio electrónico).',details:'',tech:[],features:[],image:'',url:''}
];
/* image: URL o imagen incrustada (reemplaza la ilustración); url: enlace al sitio en funcionamiento; tech y features: listas de texto */
function A(b){return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 400'><defs><radialGradient id='g' cx='50%' cy='40%' r='70%'><stop offset='0' stop-color='#1f1a10'/><stop offset='1' stop-color='#0e0e13'/></radialGradient></defs><rect width='640' height='400' fill='url(#g)'/><g fill='none' stroke='#d4af6a' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'>${b}</g></svg>`)}
var ART=[
A(`<path d='M60 330H580M120 330V170H230V330M260 330V110H360V330M470 330V80M400 80H580M550 80V150M540 150H560V170H540ZM150 210H200M150 250H200M150 290H200M290 150H330M290 190H330M290 230H330M290 270H330M470 120L420 80M470 120L520 80'/>`),
A(`<circle cx='250' cy='290' r='34'/><circle cx='390' cy='290' r='34'/><path d='M270 262L420 90M370 262L220 90M480 90V150M450 120H510M170 130V170M150 150H190'/>`),
A(`<rect x='240' y='60' width='160' height='280' rx='26'/><rect x='256' y='90' width='128' height='220' rx='8'/><path d='M300 75H340M256 130L300 190L276 240L340 310M300 190L384 170M320 325H320.1'/>`),
A(`<path d='M170 190L320 80L470 190M200 170V330H440V170M240 260H400M250 260V290Q250 305 270 305H370Q390 305 390 290V260M320 230V212H348M348 212V224'/>`),
A(`<rect x='290' y='80' width='60' height='240' rx='12'/><path d='M290 140L350 110M290 190L350 160M290 240L350 210M290 290L350 260M270 80H370M270 320H370M470 110V170M440 140H500M170 230V270M150 250H190'/>`),
A(`<path d='M160 120H220L260 270H460L500 160H235'/><circle cx='290' cy='315' r='16'/><circle cx='440' cy='315' r='16'/><path d='M300 200H450M310 235H440'/>`)
];
(function(){
function h(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
var box=document.getElementById('projects'),dlg=document.getElementById('dlg'),db=document.getElementById('dbody');
function visit(p,cls){var a=h('a','sm '+cls,'Visitar sitio');if(p.url){a.href=p.url;a.target='_blank';a.rel='noopener noreferrer'}else{a.setAttribute('aria-disabled','true');a.textContent='Enlace pendiente'}return a}
function open(p,i){db.textContent='';var t=h('h3','',p.name||'Proyecto '+(i+1));t.id='dtitle';db.appendChild(t);
db.appendChild(h('p','',p.details||p.summary||'Descripción completa pendiente.'));
if(p.features.length){var u=h('ul');p.features.forEach(function(f){u.appendChild(h('li','',f))});db.appendChild(u)}
if(p.tech.length){var g=h('div','tags');p.tech.forEach(function(s){g.appendChild(h('span','',s))});db.appendChild(g)}
var a=h('div','cact');a.appendChild(visit(p,'main'));var c=h('button','sm','Cerrar');c.type='button';c.onclick=function(){dlg.close()};a.appendChild(c);db.appendChild(a);dlg.showModal()}
PROJECTS.forEach(function(p,i){var c=h('article','card'),th=h('div','thumb'),b=h('div','cbody');
var src=p.image||ART[i];if(src){var im=new Image();im.src=src;im.alt=(p.image?'Captura de ':'Ilustración de ')+(p.name||'proyecto '+(i+1));im.loading='lazy';im.decoding='async';th.appendChild(im)}else th.textContent='Captura pendiente';
b.appendChild(h('h3','',p.name||'Proyecto '+(i+1)));
b.appendChild(h('p','',p.summary||'Descripción pendiente: negocio y propósito del sitio.'));
if(p.tech.length){var g=h('div','tags');p.tech.forEach(function(s){g.appendChild(h('span','',s))});b.appendChild(g)}
var a=h('div','cact');a.appendChild(visit(p,'main'));var m=h('button','sm','Ver más');m.type='button';m.onclick=function(){open(p,i)};a.appendChild(m);b.appendChild(a);
c.appendChild(th);c.appendChild(b);box.appendChild(c)});
dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
var ch=document.getElementById('channels');
CONFIG.social.forEach(function(s){var a=h('a','btn ghost',s.label);a.href=s.url;a.target='_blank';a.rel='noopener noreferrer';ch.appendChild(a)});
var f=document.getElementById('cform'),st=document.getElementById('status');
f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f),n=(d.get('nombre')||'').trim(),c=(d.get('correo')||'').trim(),m=(d.get('mensaje')||'').trim();
if(!n||!/^\S+@\S+\.\S+$/.test(c)||!m){st.textContent='Completa tu nombre, un correo válido y tu mensaje.';return}
var sv=f.servicio.value?f.servicio.options[f.servicio.selectedIndex].textContent:'',t=m+'\n\n'+n+(sv?'\n'+sv:'')+'\n'+c;
if(e.submitter&&e.submitter.dataset.ch==='wa'&&CONFIG.whatsapp){window.open('https://wa.me/'+CONFIG.whatsapp.replace(/\D/g,'')+'?text='+encodeURIComponent(t),'_blank','noopener');st.textContent='Se abrió WhatsApp con tu mensaje listo para enviar.';return}
location.href='mailto:'+CONFIG.email+'?subject='+encodeURIComponent('Contacto desde tu portafolio: '+n)+'&reply-to='+encodeURIComponent(c)+'&body='+encodeURIComponent(t);
st.textContent='Se abrió tu aplicación de correo con el mensaje listo para enviar.'});
})();

/* ====== IDIOMA ES / EN ====== */
(function(){
var D={
'Proyectos':'Projects','Servicios':'Services','Enfoque':'Approach','Colaboremos':'Let’s collaborate',
'Ingeniero en Sistemas · Especialista en Industria 4.0 · Emprendedor':'Systems Engineer · Industry 4.0 Specialist · Entrepreneur','Desarrollo web · Aplicaciones · Plataformas digitales':'Web development · Applications · Digital platforms',
'+1,000 personas satisfechas':'+1,000 satisfied people','y nuevas personas que continúan confiando en nuestros servicios.':'and new people who keep trusting our services.',
'Trabajemos juntos':'Work with me','Ver mi presencia':'See my presence',
'personas satisfechas con nuestros servicios':'people satisfied with our services','marca disponible todo el día, todos los días':'a brand available all day, every day','accesible desde cualquier país, sin límites geográficos':'accessible from any country, with no geographic limits',
'Una marca que no cierra.':'A brand that never closes.',
'Tu sitio mantiene tus servicios y tus datos de contacto disponibles incluso fuera de tu horario de atención.':'Your site keeps your services and contact details available, even outside your business hours.',
'Así, las personas pueden conocerte y dar el primer paso cuando les resulte conveniente.':'That lets people learn about your work and take the first step when it suits them.',
'Encuentra':'Discover','Descubre':'Explore','Contacta':'Get in touch',
'Trabajos seleccionados':'Selected work','Seis sitios web desarrollados para negocios reales. Cada uno nació de un objetivo concreto: que el negocio se vea mejor y venda más.':'Six websites built for real businesses. Each one started from a concrete goal: to make the business look better and sell more.',
'Servicios y soluciones tecnológicas':'Services and technology solutions','Ayudo a empresas, emprendedores y marcas a fortalecer su presencia digital con soluciones pensadas para generar confianza y resultados.':'I help companies, entrepreneurs and brands strengthen their digital presence with solutions designed to build trust and deliver results.',
'Desarrollo y diseño web':'Web design and development','Páginas rápidas, claras y construidas a la medida de tu negocio.':'Fast, clear pages built to fit your business.',
'Sitios web empresariales':'Corporate websites','Una sede digital profesional que presenta tu empresa con credibilidad.':'A professional digital headquarters that presents your company with credibility.',
'Experiencias digitales UI/UX':'UI/UX digital experiences','Interfaces intuitivas que guían a tus clientes hacia la acción.':'Intuitive interfaces that guide your customers toward action.',
'Soluciones tecnológicas para negocios':'Technology solutions for business','Tecnología aplicada a resolver los problemas reales de tu operación.':'Technology applied to solving the real problems in your operation.',
'Presencia y posicionamiento digital':'Digital presence and positioning','Visibilidad en buscadores y canales digitales para que te encuentren.':'Visibility on search engines and digital channels so people can find you.',
'Automatización y optimización':'Automation and optimization','Procesos digitales más ágiles que ahorran tiempo y reducen errores.':'Leaner digital processes that save time and reduce errors.',
'Diseño y desarrollo sitios web, aplicaciones y plataformas digitales que ayudan a los negocios a explicar lo que ofrecen y conectar con sus clientes.':'I design and build websites, applications and digital platforms that help businesses explain what they offer and connect with their customers.',
'Mi enfoque':'My approach',
'Desarrollo soluciones digitales claras y fáciles de usar para necesidades reales de cada negocio.':'I build clear, easy-to-use digital solutions for real business needs.',
'Entiendo el objetivo, diseño la experiencia y desarrollo lo necesario para resolverlo de forma simple y confiable.':'I understand the goal, design the experience and build what is needed to solve it simply and reliably.',
'Desarrollo web':'Web development','Aplicaciones móviles':'Mobile applications','Aplicaciones de escritorio':'Desktop applications','Plataformas robustas':'Robust platforms',
'Empiezo por entender qué necesita el negocio y quién va a usar la solución. Después diseño, desarrollo y ajusto cada detalle para que sea clara, rápida y fácil de usar.':'I start by understanding what the business needs and who will use the solution. Then I design, build and refine each detail so it is clear, fast and easy to use.',
'Trabajo en sitios web, aplicaciones y plataformas según el objetivo del proyecto. Mantengo lo que aporta valor y simplifico lo que distrae.':'I work on websites, applications and platforms according to each project’s goal. I keep what adds value and simplify what gets in the way.',
'Herramientas y plataformas':'Tools and platforms','Tecnologías que sigo por su papel en la nube, el desarrollo y la industria conectada.':'Technologies I follow for their role in cloud, software development and connected industry.',
'Nube e inteligencia artificial':'Cloud and artificial intelligence','Infraestructura escalable':'Scalable infrastructure','Plataforma empresarial':'Enterprise platform','Computación acelerada':'Accelerated computing','Automatización industrial':'Industrial automation','Desarrollo colaborativo':'Collaborative development',
'Conversemos sobre tu próximo proyecto.':'Let’s talk about your next project.','Cuéntame tu idea. Estoy abierto a nuevos proyectos, colaboraciones y alianzas con empresas, marcas y emprendedores.':'Tell me your idea. I’m open to new projects, collaborations and partnerships with companies, brands and entrepreneurs.',
'Nombre':'Name','Correo electrónico':'Email','Mensaje':'Message','Enviar mensaje':'Send message',
'Completa tu nombre, un correo válido y tu mensaje.':'Please enter your name, a valid email and your message.','Se abrió tu aplicación de correo con el mensaje listo para enviar.':'Your email app opened with the message ready to send.',
'© 2026 Jorge Bautista. Todos los derechos reservados.':'© 2026 Jorge Bautista. All rights reserved.',
'Construcción y Remodelaciones':'Construction & Remodeling','Sitio web para un negocio de construcción y remodelaciones en general.':'Website for a general construction and remodeling business.',
'Salón de Belleza':'Beauty Salon','Sitio web para una sala de belleza.':'Website for a beauty salon.',
'Reparación y Venta de Pantallas':'Phone Screen Repair & Sales','Sitio web para un negocio de reparación de teléfonos y venta de pantallas.':'Website for a phone repair business that also sells screens.',
'Remodelación de Casas y Baños':'Home & Bathroom Remodeling','Sitio web para un negocio de remodelación de casas y baños.':'Website for a home and bathroom remodeling business.',
'Barbería':'Barber Shop','Sitio web para una barbería.':'Website for a barber shop.',
'Comercio Electrónico':'E-commerce','Sitio web de tienda en línea (comercio electrónico).':'Online store website (e-commerce).',
'Proceso':'Process','Preguntas':'FAQ','Ingeniería de Sistemas':'Systems Engineering','Industria 4.0':'Industry 4.0','Diseño y desarrollo web':'Web design and development','Emprendimiento':'Entrepreneurship','Desarrollo web':'Web development','Aplicaciones móviles':'Mobile applications','Aplicaciones de escritorio':'Desktop applications','Plataformas robustas':'Robust platforms',
'Un proceso simple y sin complicaciones':'A simple, no-fuss process','Así trabajamos, desde la primera conversación hasta la entrega.':'How we work, from the first conversation to delivery.',
'Conversamos':'We talk','Me cuentas tu negocio y qué necesitas lograr.':'You tell me about your business and what you need to achieve.',
'Diseñamos la solución':'We design the solution','Definimos juntos el alcance y lo que recibirás.':'Together we define the scope and what you will receive.',
'Construimos y publicamos':'We build and launch','Desarrollo y publico tu sitio o solución.':'I develop and publish your site or solution.',
'Preguntas frecuentes':'Frequently asked questions','¿Qué necesito para empezar?':'What do I need to get started?','Solo la información básica de tu negocio: qué ofreces, tus datos de contacto y, si lo tienes, tu logo.':'Just the basics about your business: what you offer, your contact details and, if you have one, your logo.',
'¿Trabajas con negocios de cualquier tipo?':'Do you work with any type of business?','Sí. Mi portafolio incluye construcción, belleza, reparación de teléfonos, barbería y comercio electrónico.':'Yes. My portfolio includes construction, beauty, phone repair, barber shops and e-commerce.',
'¿Cómo puedo contactarte?':'How can I contact you?','Por WhatsApp, por correo o con el formulario de esta página.':'By WhatsApp, email or the form on this page.',
'Servicio de interés':'Service of interest','Selecciona un servicio':'Select a service','Otro / Consulta personalizada':'Other / Custom inquiry','Enviar por WhatsApp':'Send via WhatsApp','Contactar por WhatsApp':'Contact via WhatsApp','Enviar por correo':'Send by email','Se abrió WhatsApp con tu mensaje listo para enviar.':'WhatsApp opened with your message ready to send.',
'Sitios web':'Websites','Soluciones digitales':'Digital solutions','Presencia 24/7':'24/7 presence','Siempre disponible':'Always available',
'Así funciona, en palabras simples':'How it works, in simple words','De lo que tu negocio necesita a soluciones claras.':'From what your business needs to clear solutions.','Tu negocio necesita':'Your business needs','Más visibilidad':'More visibility','Confianza':'Trust','Más clientes':'More customers','Diseño · Desarrollo · Presencia digital':'Design · Development · Digital presence','Lo que recibes':'What you get','Sitio web profesional':'Professional website','Experiencia UI/UX':'UI/UX experience',
'Visitar sitio':'Visit site','Enlace pendiente':'Link coming soon','Ver más':'View more','Cerrar':'Close','Captura pendiente':'Screenshot coming soon','Descripción completa pendiente.':'Full description coming soon.','Descripción pendiente: negocio y propósito del sitio.':'Description coming soon: business and purpose of the site.'
};
var L='es',btn=document.getElementById('lang'),T0=document.title,M=document.querySelector('meta[name=description]'),M0=M.content;
var T1='Jorge Bautista · Web development and digital solutions',M1='Websites, applications and digital platforms for businesses. Clear, fast and easy-to-use digital solutions.';
function set(n){var v=n.nodeValue,t=v.trim();if(!t)return;if(n.__es===undefined){if(D[t]===undefined)return;n.__es=t}
var m=v.match(/^(\s*)[\s\S]*?(\s*)$/);n.nodeValue=m[1]+(L==='en'?D[n.__es]:n.__es)+m[2]}
function walk(r){var w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),n,a=[];while(n=w.nextNode())a.push(n);a.forEach(set)}
var obs=new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(a){if(a.nodeType===3)set(a);else if(a.nodeType===1)walk(a)})});obs.takeRecords()});
obs.observe(document.body,{childList:true,subtree:true});
function apply(l){L=l;document.documentElement.lang=l;document.title=l==='en'?T1:T0;M.content=l==='en'?M1:M0;btn.textContent=l==='en'?'ES':'EN';var skills=document.querySelector('.skills-list');if(skills)skills.setAttribute('aria-label',l==='en'?'Areas of work':'Áreas de trabajo');walk(document.body);obs.takeRecords();try{localStorage.setItem('lang',l)}catch(e){}}
btn.addEventListener('click',function(){apply(L==='es'?'en':'es')});
var s=null;try{s=localStorage.getItem('lang')}catch(e){}
if(!s)s=(navigator.language||'es').slice(0,2)==='en'?'en':'es';
if(s==='en')apply('en');
})();

/* Mobile navigation, scroll reveals and lightweight pointer details */
(function(){
  var toggle=document.getElementById('menu-toggle');
  var links=document.getElementById('nav-links');
  if(!toggle||!links)return;
  function closeMenu(){toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label',document.documentElement.lang==='en'?'Open menu':'Abrir menú');links.classList.remove('is-open')}
  toggle.addEventListener('click',function(){
    var open=toggle.getAttribute('aria-expanded')!=='true';
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?(document.documentElement.lang==='en'?'Close menu':'Cerrar menú'):(document.documentElement.lang==='en'?'Open menu':'Abrir menú'));
    links.classList.toggle('is-open',open);
  });
  links.addEventListener('click',function(e){if(e.target.closest('a'))closeMenu()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeMenu()});
  document.addEventListener('pointerdown',function(e){if(!links.contains(e.target)&&!toggle.contains(e.target))closeMenu()});
})();

