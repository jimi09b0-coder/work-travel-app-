function localizeSectorTerm(term,lang){const translations=window.__WORKWAY_SECTOR_TRANSLATIONS__||{};return translations[term]?.[lang]||term;}
window.localizeSectorTerm=localizeSectorTerm;

const I18N = {
  fr: {
    external_feed_eyebrow:"OPPORTUNITÉS EXTERNES", external_feed_title:"🌐 Offres à distance du monde entier", external_feed_loading:"Chargement…",
    nav_jobs:"Offres", nav_travel:"Voyage", billing_nav:"Abonnements", nav_account:"Mon compte", mobile_home:"Accueil", mobile_search:"Recherche", mobile_favorites:"Favoris", direct_steps_button:"🧭 Guide rapide", direct_steps_eyebrow:"WORKWAY SMART • DÉMARRAGE RAPIDE", direct_steps_title:"🧭 Les étapes pour commencer", direct_steps_text:"Choisissez une étape pour accéder directement à la rubrique correspondante.", direct_step_account:"1. 👤 Compte et profil", direct_step_account_text:"Complétez vos informations, votre expérience et ajoutez votre CV.", direct_step_jobs:"2. 🔎 Recherche d’emploi", direct_step_jobs_text:"Choisissez un métier et un pays pour trouver des offres adaptées.", direct_step_apply:"3. 📩 Candidature et suivi", direct_step_apply_text:"Consultez l’annonce, postulez et suivez l’état de votre demande.", direct_step_travel:"4. ✈️ Voyage et visa", direct_step_travel_text:"Préparez vos documents et vérifiez les règles officielles de destination.", direct_step_dashboard:"5. 📊 Tableau de bord", direct_step_dashboard_text:"Consultez votre profil, vos candidatures et vos favoris.", direct_steps_notice:"Les paiements et abonnements nécessitent une configuration commerciale distincte et un prestataire acceptant les entreprises établies en Algérie.",
    hero_badge:"🌍 Monde entier • Emploi • Voyage", hero_title:"Travaillez partout dans le monde,\n", hero_text:"Explorez les opportunités internationales, préparez votre départ et suivez vos candidatures depuis un seul espace.", hero_cta:"🔎 Explorer les offres",
    world_eyebrow:"PORTÉE MONDIALE", world_title:"🌍 Une plateforme, le monde entier", world_text:"Explorez les possibilités de travail et préparez votre mobilité sur plusieurs continents.", region_africa:"🌍 Afrique", region_europe:"🇪🇺 Europe", region_americas:"🌎 Amériques", region_asia:"🌏 Asie", region_middleeast:"🕌 Moyen-Orient", region_oceania:"🌊 Océanie",
    feature_jobs_title:"Emploi international", feature_jobs_text:"Explorez les opportunités par pays", feature_search_title:"Recherche ciblée", feature_search_text:"Métier, ville et type de contrat", feature_apply_title:"Candidatures suivies", feature_apply_text:"Gardez vos démarches organisées", feature_travel_title:"Départ mieux préparé", feature_travel_text:"Checklist de voyage personnalisée",
    useful_eyebrow:"LIENS UTILES", useful_title:"🌐 Sites officiels pour travailler et préparer son départ", useful_text:"Accédez à des portails officiels et internationaux pour explorer les possibilités selon votre destination.",
    jobs_eyebrow:"OPPORTUNITÉS", search_title:"🔎 Rechercher un emploi", search_text:"Filtrez les offres par métier, pays, ville ou secteur.",
    search_placeholder:"Métier, pays ou ville...", auth_name_placeholder:"Nom complet", auth_email_placeholder:"Adresse e-mail", auth_password_placeholder:"Mot de passe (6 caractères minimum)", all_countries:"Tous les pays", all_sectors:"Tous les secteurs",
    travel_eyebrow:"PRÉPARER SON DÉPART", travel_title:"🧳 Votre checklist de voyage", travel_text:"Préparez votre départ à l’international avec une checklist simple et pratique.",
    progress:"Progression", travel_empty_title:"Choisissez votre destination", travel_empty_text:"Vous obtiendrez une checklist adaptée à votre départ.",
    about_eyebrow:"WORK TRAVEL", about_title:"Votre projet international, au même endroit", about_text:"Créez votre profil, ajoutez votre CV et suivez vos candidatures à travers le monde.",
    footer_text:"Travail et voyage dans le monde entier", external_eyebrow:"RECHERCHE EXTERNE", external_title:"🌐 Rechercher directement sur les sites officiels", external_help:"Utilisez un métier et, si besoin, une ville. Le bouton ouvre la recherche correspondante.", external_job:"💼 Métier / mot-clé", external_city:"📍 Ville / région", external_job_placeholder:"Ex. chauffeur, cuisine, informatique", external_city_placeholder:"Ex. Paris, Berlin, Bruxelles", language_name:"Français",
    application_title:"Postuler à cette offre",
    application_intro:"Votre profil, votre CV et votre lettre de motivation seront joints à cette candidature.",
    application_profile:"Profil professionnel · CV enregistré requis",
    application_phone:"Téléphone",
    application_availability:"Disponibilité",
    application_choose:"Choisir une disponibilité",
    application_now:"Immédiate",
    application_two_weeks:"Dans 2 semaines",
    application_one_month:"Dans 1 mois",
    application_to_define:"À définir",
    application_letter:"Lettre de motivation",
    application_letter_hint:"Expliquez votre motivation, votre expérience et pourquoi ce poste vous intéresse…",
    application_send:"Envoyer ma candidature 🚀",
    application_sending:"Envoi en cours…",
    application_back:"← Retour à l’offre",
    billing_eyebrow:"WORKWAY SMART • ABONNEMENTS", billing_title:"💳 Plans et abonnements", billing_intro:"Choisissez les outils qui vous aident à organiser votre recherche d’emploi. Les paiements seront activés après validation du compte marchand.", billing_free_tag:"Disponible", billing_free_name:"Gratuit", billing_free_price:"0 $ / toujours", billing_free_feature1:"Recherche mondiale d’offres", billing_free_feature2:"Profil professionnel de base", billing_free_feature3:"Suivi des candidatures", billing_free_status:"Plan de base", billing_soon:"Bientôt disponible", billing_plus_name:"Plus", billing_pro_name:"Pro", billing_price_pending:"Prix annoncé après configuration", billing_plus_feature1:"Alertes et recherches enregistrées", billing_plus_feature2:"Outils avancés pour le CV", billing_plus_feature3:"Suivi enrichi des démarches", billing_pro_feature1:"Tous les outils Plus", billing_pro_feature2:"Fonctions avancées de l’assistant IA", billing_pro_feature3:"Options supplémentaires de productivité", billing_button_pending:"Paiement non activé", billing_global_note:"Paiement international prévu via Paddle, sous réserve d’approbation du vendeur et des restrictions réglementaires. La disponibilité varie selon le pays du client."
  },
  en: {
    external_feed_eyebrow:"EXTERNAL OPPORTUNITIES", external_feed_title:"🌐 Worldwide remote jobs", external_feed_loading:"Loading…",
    nav_jobs:"Jobs", nav_travel:"Travel", billing_nav:"Subscriptions", nav_account:"My account", mobile_home:"Home", mobile_search:"Search", mobile_favorites:"Saved", direct_steps_button:"🧭 Quick start", direct_steps_eyebrow:"WORKWAY SMART • QUICK START", direct_steps_title:"🧭 Steps to get started", direct_steps_text:"Choose a step to jump directly to the relevant section.", direct_step_account:"1. 👤 Account and profile", direct_step_account_text:"Complete your details and experience, then add your CV.", direct_step_jobs:"2. 🔎 Find a job", direct_step_jobs_text:"Choose a role and country to find relevant opportunities.", direct_step_apply:"3. 📩 Apply and track", direct_step_apply_text:"Review the listing, apply, and track your application.", direct_step_travel:"4. ✈️ Travel and visa", direct_step_travel_text:"Prepare your documents and check official destination rules.", direct_step_dashboard:"5. 📊 Dashboard", direct_step_dashboard_text:"Review your profile, applications, and saved jobs.", direct_steps_notice:"Payments and subscriptions require separate business setup and a payment provider that accepts businesses established in Algeria.",
    hero_badge:"🌍 Worldwide • Jobs • Travel", hero_title:"Work anywhere in the world,", hero_text:"Explore international opportunities, prepare your move, and track applications in one place.", hero_cta:"🔎 Explore jobs",
    world_eyebrow:"GLOBAL REACH", world_title:"🌍 One platform, the whole world", world_text:"Explore work opportunities and prepare to move across continents.", region_africa:"🌍 Africa", region_europe:"🇪🇺 Europe", region_americas:"🌎 The Americas", region_asia:"🌏 Asia", region_middleeast:"🕌 Middle East", region_oceania:"🌊 Oceania",
    feature_jobs_title:"Global opportunities", feature_jobs_text:"Explore jobs by country", feature_search_title:"Focused search", feature_search_text:"Role, city and contract type", feature_apply_title:"Track applications", feature_apply_text:"Keep your next steps organized", feature_travel_title:"Plan your move", feature_travel_text:"A practical travel checklist",
    useful_eyebrow:"USEFUL LINKS", useful_title:"🌐 Official sites for work and relocation", useful_text:"Explore official and international portals for opportunities in your destination.",
    jobs_eyebrow:"OPPORTUNITIES", search_title:"🔎 Search for a job", search_text:"Filter jobs by role, country, city or sector.",
    search_placeholder:"Job, country or city...", auth_name_placeholder:"Full name", auth_email_placeholder:"Email address", auth_password_placeholder:"Password (at least 6 characters)", all_countries:"All countries", all_sectors:"All sectors",
    travel_eyebrow:"PREPARE YOUR MOVE", travel_title:"🧳 Your travel checklist", travel_text:"Prepare your international move with a simple, practical checklist.",
    progress:"Progress", travel_empty_title:"Choose your destination", travel_empty_text:"You will get a checklist tailored to your move.",
    about_eyebrow:"WORK TRAVEL", about_title:"Your global project, in one place", about_text:"Create your profile, add your CV and track applications around the world.",
    footer_text:"Work and travel worldwide", external_eyebrow:"EXTERNAL SEARCH", external_title:"🌐 Search directly on official job sites", external_help:"Enter a job title and, optionally, a city. The button opens the matching search.", external_job:"💼 Job / keyword", external_city:"📍 City / region", external_job_placeholder:"E.g. driver, hospitality, IT", external_city_placeholder:"E.g. Paris, Berlin, Brussels", language_name:"English",
    application_title:"Apply for this job",
    application_intro:"Your profile, CV and cover letter will be included with this application.",
    application_profile:"Professional profile · Saved CV required",
    application_phone:"Phone number",
    application_availability:"Availability",
    application_choose:"Choose availability",
    application_now:"Immediately",
    application_two_weeks:"In 2 weeks",
    application_one_month:"In 1 month",
    application_to_define:"To be confirmed",
    application_letter:"Cover letter",
    application_letter_hint:"Explain your motivation, experience and why you are interested in this role…",
    application_send:"Send my application 🚀",
    application_sending:"Sending…",
    application_back:"← Back to job",
    billing_eyebrow:"WORKWAY SMART • SUBSCRIPTIONS", billing_title:"💳 Plans and subscriptions", billing_intro:"Choose tools to organize your job search. Payments will be enabled after merchant account approval.", billing_free_tag:"Available", billing_free_name:"Free", billing_free_price:"$0 / forever", billing_free_feature1:"Worldwide job search", billing_free_feature2:"Basic professional profile", billing_free_feature3:"Application tracking", billing_free_status:"Starter plan", billing_soon:"Coming soon", billing_plus_name:"Plus", billing_pro_name:"Pro", billing_price_pending:"Price announced after setup", billing_plus_feature1:"Saved searches and job alerts", billing_plus_feature2:"Advanced CV tools", billing_plus_feature3:"Enhanced application tracking", billing_pro_feature1:"Everything in Plus", billing_pro_feature2:"Advanced AI assistant features", billing_pro_feature3:"Additional productivity options", billing_button_pending:"Payments not enabled", billing_global_note:"International payments planned through Paddle, subject to seller approval and regulatory restrictions. Availability varies by customer country."
  },
  ar: {
    external_feed_eyebrow:"فرص خارجية", external_feed_title:"🌐 وظائف عن بُعد من مختلف أنحاء العالم", external_feed_loading:"جارٍ التحميل…",
    nav_jobs:"الوظائف", nav_travel:"السفر", billing_nav:"الاشتراكات", nav_account:"حسابي", mobile_home:"الرئيسية", mobile_search:"البحث", mobile_favorites:"المفضلة", direct_steps_button:"🧭 المراحل المباشرة", direct_steps_eyebrow:"WORKWAY SMART • ابدأ الآن", direct_steps_title:"🧭 المراحل الأساسية للانطلاق", direct_steps_text:"اختر مرحلة للانتقال مباشرة إلى القسم المطلوب داخل التطبيق.", direct_step_account:"1. 👤 الحساب والملف الشخصي", direct_step_account_text:"أكمل بياناتك وخبرتك وأضف سيرتك الذاتية.", direct_step_jobs:"2. 🔎 البحث عن وظيفة", direct_step_jobs_text:"اختر المهنة والدولة للعثور على فرص مناسبة.", direct_step_apply:"3. 📩 التقديم والمتابعة", direct_step_apply_text:"راجع الإعلان وقدّم طلبك وتابع حالته.", direct_step_travel:"4. ✈️ السفر والتأشيرة", direct_step_travel_text:"جهّز وثائقك وتحقق من الشروط الرسمية للوجهة.", direct_step_dashboard:"5. 📊 لوحة المتابعة", direct_step_dashboard_text:"راجع ملفك وطلبات التوظيف والوظائف المحفوظة.", direct_steps_notice:"تتطلب المدفوعات والاشتراكات إعداداً تجارياً منفصلاً ومزود دفع يقبل الشركات المسجلة في الجزائر.",
    hero_badge:"🌍 العالم كله • العمل • السفر", hero_title:"اعمل وسافر حول العالم،", hero_text:"اكتشف فرص العمل الدولية، واستعد لرحلتك، وتابع طلبات التوظيف من مكان واحد.", hero_cta:"🔎 استكشف الوظائف",
    world_eyebrow:"انتشار عالمي", world_title:"🌍 منصة واحدة، والعالم كله أمامك", world_text:"استكشف فرص العمل وجهّز انتقالك بين مختلف قارات العالم.", region_africa:"🌍 أفريقيا", region_europe:"🇪🇺 أوروبا", region_americas:"🌎 الأمريكتان", region_asia:"🌏 آسيا", region_middleeast:"🕌 الشرق الأوسط", region_oceania:"🌊 أوقيانوسيا",
    feature_jobs_title:"فرص عمل دولية", feature_jobs_text:"استكشف الفرص حسب الدولة", feature_search_title:"بحث دقيق", feature_search_text:"المهنة والمدينة ونوع العقد", feature_apply_title:"متابعة الطلبات", feature_apply_text:"نظّم خطوات التقديم", feature_travel_title:"استعداد أفضل للسفر", feature_travel_text:"قائمة تجهيز مخصصة للرحلة",
    useful_eyebrow:"روابط مفيدة", useful_title:"🌐 مواقع رسمية للعمل والاستقرار", useful_text:"اكتشف بوابات التوظيف الرسمية والدولية حسب وجهتك.",
    jobs_eyebrow:"الفرص", search_title:"🔎 ابحث عن وظيفة", search_text:"صفِّ الوظائف حسب المهنة أو الدولة أو المدينة أو القطاع.",
    search_placeholder:"المهنة أو الدولة أو المدينة...", auth_name_placeholder:"الاسم الكامل", auth_email_placeholder:"البريد الإلكتروني", auth_password_placeholder:"كلمة المرور (6 أحرف على الأقل)", all_countries:"كل الدول", all_sectors:"كل القطاعات", all_work_modes:"كل أنماط العمل", all_currencies:"كل العملات",
    travel_eyebrow:"الاستعداد للسفر", travel_title:"🧳 قائمة تجهيز السفر", travel_text:"جهّز سفرك وانتقالك إلى أي دولة من خلال قائمة بسيطة وعملية.",
    progress:"التقدم", travel_empty_title:"اختر وجهتك", travel_empty_text:"ستظهر لك قائمة تجهيز مناسبة لرحلتك.",
    about_eyebrow:"WORK TRAVEL", about_title:"مشروعك الدولي في مكان واحد", about_text:"أنشئ ملفك، وأضف سيرتك الذاتية، وتابع طلبات التوظيف حول العالم.",
    footer_text:"العمل والسفر حول العالم كله", external_eyebrow:"البحث الخارجي", external_title:"🌐 ابحث مباشرة في مواقع التوظيف الرسمية", external_help:"أدخل المهنة، ويمكنك إضافة المدينة. الزر يفتح نتائج البحث المناسبة.", external_job:"💼 المهنة / كلمة البحث", external_city:"📍 المدينة / المنطقة", external_job_placeholder:"مثال: سائق، فندقة، إعلام آلي", external_city_placeholder:"مثال: باريس، برلين، بروكسل", language_name:"العربية",
    application_title:"التقديم على هذه الوظيفة",
    application_intro:"سيتم إرفاق ملفك المهني وسيرتك الذاتية ورسالة التحفيز بطلب التوظيف.",
    application_profile:"الملف المهني · يجب حفظ السيرة الذاتية",
    application_phone:"رقم الهاتف",
    application_availability:"موعد التوفر",
    application_choose:"اختر موعد التوفر",
    application_now:"فوراً",
    application_two_weeks:"خلال أسبوعين",
    application_one_month:"خلال شهر",
    application_to_define:"يُحدد لاحقاً",
    application_letter:"رسالة التحفيز",
    application_letter_hint:"اشرح دوافعك وخبرتك وسبب اهتمامك بهذه الوظيفة…",
    application_send:"إرسال طلب التوظيف 🚀",
    application_sending:"جارٍ الإرسال…",
    application_back:"العودة إلى الوظيفة ←",
    billing_eyebrow:"WORKWAY SMART • الاشتراكات", billing_title:"💳 الخطط والاشتراكات", billing_intro:"اختر الأدوات التي تساعدك على تنظيم البحث عن العمل. سيتم تفعيل الدفع بعد اعتماد الحساب التجاري.", billing_free_tag:"متاح", billing_free_name:"مجاني", billing_free_price:"0 دولار / دائماً", billing_free_feature1:"البحث عن وظائف حول العالم", billing_free_feature2:"ملف مهني أساسي", billing_free_feature3:"متابعة طلبات التوظيف", billing_free_status:"الخطة الأساسية", billing_soon:"قريباً", billing_plus_name:"بلس", billing_pro_name:"احترافي", billing_price_pending:"سيُعلن السعر بعد الإعداد", billing_plus_feature1:"تنبيهات ووظائف محفوظة", billing_plus_feature2:"أدوات متقدمة للسيرة الذاتية", billing_plus_feature3:"متابعة موسعة للإجراءات", billing_pro_feature1:"جميع مزايا بلس", billing_pro_feature2:"وظائف متقدمة للمساعد الذكي", billing_pro_feature3:"أدوات إضافية لزيادة الإنتاجية", billing_button_pending:"الدفع غير مفعّل حالياً", billing_global_note:"الدفع الدولي مخطط عبر Paddle بعد اعتماد البائع، مع مراعاة القيود التنظيمية. تختلف الإتاحة حسب بلد العميل."
  }
};
function workwayLang(){ return getLanguage(); }
function workwayCopy(ar,fr,en){ const lang=workwayLang(); return lang==="ar"?ar:lang==="en"?en:fr; }
function localizeDynamicJobs(){
  const country=document.getElementById("countryFilter"),sector=document.getElementById("typeFilter"),currency=document.getElementById("currencyFilter");
  if(country?.options?.[0])country.options[0].textContent=workwayCopy("كل البلدان","Tous les pays","All countries");
  if(sector?.options?.[0])sector.options[0].textContent=workwayCopy("كل القطاعات","Tous les secteurs","All sectors");
  if(currency?.options?.[0])currency.options[0].textContent=workwayCopy("كل العملات","Toutes les devises","All currencies");
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{if(el.dataset.i18nPlaceholder==="search_placeholder")el.placeholder=workwayCopy("المهنة أو البلد أو المدينة…","Métier, pays ou ville...","Role, country or city…");});
}
function getLanguage(){
  try {
    const saved = localStorage.getItem("workTravelLanguage") || "ar";
    return I18N[saved] ? saved : "ar";
  } catch {
    return "ar";
  }
}
function setLanguage(lang){
  const selected = Object.prototype.hasOwnProperty.call(I18N, lang) ? lang : "fr";
  // Apply the language synchronously: changing to Arabic must never hide or replace the page.
  document.documentElement.lang = selected;
  document.documentElement.dir = selected === "ar" ? "rtl" : "ltr";
  document.documentElement.classList.toggle("rtl-language", selected === "ar");
  if (document.body) {
    document.body.lang = selected;
    document.body.dir = selected === "ar" ? "rtl" : "ltr";
    document.body.classList.toggle("rtl-language", selected === "ar");
  }
  // Keep language switching independent from legacy RTL CSS classes; dir alone controls text direction.
  try { localStorage.setItem("workTravelLanguage", selected); } catch (error) {
    console.warn("WorkWay could not save language preference:", error);
  }
  const select = document.getElementById("languageSelect");
  if (select && select.value !== selected) select.value = selected;
  // Apply translations for Arabic as well as French and English.
  // Each translated node is guarded inside applyLanguage so one bad label cannot blank the page.
  try {
    applyLanguage(selected);
  } catch (error) {
    console.error("WorkWay language translation failed; keeping the current page visible:", error);
    document.documentElement.lang = selected;
    document.documentElement.dir = selected === "ar" ? "rtl" : "ltr";
    if (document.body) {
      document.body.lang = selected;
      document.body.dir = selected === "ar" ? "rtl" : "ltr";
    }
  }
  if (document.querySelector("#account .dashboard")) {
    Promise.resolve().then(() => renderDashboard().catch(error => console.error("Dashboard refresh after language change failed:", error)));
  }
}
window.setLanguage = setLanguage;
window.applyLanguage = applyLanguage;

const WORKWAY_UI_PHRASES = [
["Aller directement aux offres","Skip to jobs","الانتقال مباشرة إلى الوظائف"],
["✨ Votre recherche, en plus intelligent","✨ Smarter job search","✨ بحثك بطريقة أذكى"],
["Décrivez le travail ou la destination recherchée. WorkWay applique les filtres disponibles et calcule un score de correspondance pour les offres.","Describe the job or destination you want. WorkWay applies available filters and calculates a match score.","صف العمل أو الوجهة التي تبحث عنها. يطبق WorkWay عوامل التصفية المتاحة ويحسب درجة توافق الوظائف."],
["Que recherchez-vous ?","What are you looking for?","ما الذي تبحث عنه؟"],["Trouver des offres","Find jobs","ابحث عن وظائف"],
["LIENS UTILES","USEFUL LINKS","روابط مفيدة"],["🌐 Sites officiels pour travailler et préparer son départ","🌐 Official work and travel websites","🌐 مواقع رسمية للعمل والتحضير للسفر"],
["Accédez aux portails de recrutement internationaux et aux services nationaux de l’emploi.","Access international recruitment portals and national employment services.","ادخل إلى منصات التوظيف الدولية وخدمات التشغيل الوطنية."],
["Emplois et mobilité professionnelle en Europe","Jobs and professional mobility in Europe","وظائف والتنقل المهني في أوروبا"],["Recherche d’offres et services pour l’emploi","Job search and employment services","البحث عن الوظائف وخدمات التشغيل"],["Recherche d’emplois en Belgique","Find jobs in Belgium","ابحث عن وظائف في بلجيكا"],["Jobbörse officielle allemande","Official German job portal","منصة التوظيف الألمانية الرسمية"],["Service public de l’emploi en Espagne","Spanish public employment service","خدمة التوظيف العامة في إسبانيا"],["Informations officielles sur le travail à l’étranger","Official information about working abroad","معلومات رسمية حول العمل في الخارج"],["Recherche d’emplois à l’international","Search for jobs worldwide","البحث عن وظائف دولية"],["Portails Indeed disponibles par pays","Indeed job portals by country","منصات Indeed حسب الدولة"],["Opportunités de carrière des Nations Unies","United Nations career opportunities","فرص العمل لدى الأمم المتحدة"],["Portail officiel canadien de recherche d’emploi","Official Canadian job search portal","منصة البحث عن الوظائف الرسمية في كندا"],["Services et offres d’emploi en Australie","Employment services and jobs in Australia","خدمات التشغيل والوظائف في أستراليا"],["Offres d’emploi dans le Moyen-Orient et l’Afrique du Nord","Jobs in the Middle East and North Africa","وظائف في الشرق الأوسط وشمال أفريقيا"],
["WORK BY SPECIALTY","WORK BY SPECIALTY","العمل حسب التخصص"],["Agriculture & Farming","Agriculture & Farming","الفلاحة والزراعة"],["Hotels & Hospitality","Hotels & Hospitality","الفنادق والضيافة"],["Restaurant & Kitchen","Restaurant & Kitchen","المطاعم والمطبخ"],["طباخ · نادل · Chef de rang","Cook · Waiter · Chef de rang","طباخ · نادل · رئيس صف المطعم"],["Construction & Trades","Construction & Trades","البناء والحرف"],["Transport & Logistics","Transport & Logistics","النقل والخدمات اللوجستية"],["IT & Technology","IT & Technology","الإعلام الآلي والتكنولوجيا"],["برمجة · دعم · شبكات · AI","Development · Support · Networks · AI","برمجة · دعم · شبكات · ذكاء اصطناعي"],["Healthcare & Care","Healthcare & Care","الصحة والرعاية"],["Cleaning & Services","Cleaning & Services","التنظيف والخدمات"],["Factory & Production","Factory & Production","المصانع والإنتاج"],["Administration & Finance","Administration & Finance","الإدارة والمالية"],["Retail & Sales","Retail & Sales","التجارة والمبيعات"],["Education","Education","التعليم"],["Security","Security","الأمن والحراسة"],["Beauty & Wellness","Beauty & Wellness","الجمال والعناية"],["Fishing & Seafood","Fishing & Seafood","الصيد والمنتجات البحرية"],["Maintenance & Crafts","Maintenance & Crafts","الصيانة والحرف"],
["Tous les pays","All countries","كل الدول"],["Tous les secteurs","All sectors","كل القطاعات"],["Tous les modes","All work modes","كل أنماط العمل"],["Présentiel","On-site","حضوري"],["Hybride","Hybrid","مختلط"],["À distance","Remote","عن بُعد"],["Toutes les devises","All currencies","كل العملات"],
["RECHERCHE EXTERNE","EXTERNAL SEARCH","بحث خارجي"],["🌐 Rechercher directement sur les sites officiels","🌐 Search official websites directly","🌐 ابحث مباشرة في المواقع الرسمية"],["Utilisez un métier et, si besoin, une ville. Le bouton ouvre la recherche correspondante.","Enter a job title and, if needed, a city. The button opens the matching search.","أدخل المهنة والمدينة عند الحاجة. يفتح الزر صفحة البحث المناسبة."],["💼 Métier / mot-clé","💼 Job title / keyword","💼 المهنة / كلمة البحث"],["📍 Ville / région","📍 City / region","📍 المدينة / المنطقة"],["🔎 Indeed dans le pays sélectionné","🔎 Indeed in selected country","🔎 البحث في Indeed بالدولة المحددة"],
["OPPORTUNITÉS","OPPORTUNITIES","فرص العمل"],["🔎 Rechercher un emploi","🔎 Find a job","🔎 ابحث عن وظيفة"],["Filtrez les offres par métier, pays, ville ou secteur.","Filter jobs by role, country, city or sector.","صفِّ الوظائف حسب المهنة أو الدولة أو المدينة أو القطاع."],
["Assistant WorkWay","WorkWay Assistant","مساعد WorkWay"],["Guide disponible","Help guide available","دليل المساعدة متاح"],["Aide","Help","مساعدة"],["Bonjour ! Je suis l’assistant WorkWay. Je peux vous guider pour rechercher un emploi, préparer votre profil, suivre vos candidatures et organiser votre départ.","Hello! I’m the WorkWay assistant. I can guide you through job search, profile setup, applications and travel preparation.","مرحباً! أنا مساعد WorkWay. أساعدك في البحث عن عمل وإعداد ملفك ومتابعة طلبات التوظيف والتحضير للسفر."],["Écrivez votre question…","Type your question…","اكتب سؤالك…"],["Envoyer","Send","إرسال"],["Assistant d’orientation. Vérifiez toujours les règles de visa auprès des autorités officielles.","Guidance assistant. Always confirm visa rules with official authorities.","مساعد إرشادي. تحقق دائماً من شروط التأشيرة لدى الجهات الرسمية."],
["Se connecter","Sign in","تسجيل الدخول"],["Créer mon compte","Create my account","إنشاء حسابي"],["Créer un compte","Create an account","إنشاء حساب"],["J'ai déjà un compte","I already have an account","لدي حساب بالفعل"],["Nom complet","Full name","الاسم الكامل"],["Adresse e-mail","Email address","البريد الإلكتروني"],["Mot de passe","Password","كلمة المرور"],["Mot de passe oublié ?","Forgot password?","هل نسيت كلمة المرور؟"],["Compte sécurisé par Supabase Auth. Vos données sont accessibles depuis vos différents appareils.","Account secured by Supabase Auth. Your data is available across your devices.","حسابك محمي بواسطة Supabase Auth. يمكنك الوصول إلى بياناتك من أجهزتك المختلفة."],
["Chargement…","Loading…","جارٍ التحميل…"],["Réinitialiser","Reset","إعادة ضبط"],["Conseil","Tip","نصيحة"],["Choisissez votre destination","Choose your destination","اختر وجهتك"],["Checklist avant le départ","Pre-departure checklist","قائمة التجهيز قبل السفر"],["Votre compte","Your account","حسابك"],["Mon compte","My account","حسابي"],["Favoris","Favorites","المفضلة"],["Candidatures","Applications","طلبات التوظيف"],["En cours","In progress","قيد المعالجة"],["Acceptées","Accepted","مقبولة"],["Postuler maintenant","Apply now","قدّم الآن"],["Voir les détails","View details","عرض التفاصيل"],["Déjà postulé","Already applied","تم التقديم"],["Aucune offre dans WorkWay pour ces critères","No WorkWay jobs match these filters","لا توجد وظائف في WorkWay تطابق هذه المعايير"],["La recherche externe est momentanément indisponible","External search is temporarily unavailable","البحث الخارجي غير متاح مؤقتاً"],["Vérifiez la connexion, puis réessayez ou consultez les sites partenaires.","Check your connection, try again, or visit partner sites.","تحقق من الاتصال ثم أعد المحاولة أو زر مواقع التوظيف الشريكة."],
["🌐 Google Jobs / Web","🌐 Google Jobs / Web","🌐 وظائف Google والويب"],
["💼 Jooble","💼 Jooble","💼 Jooble"],
["🔗 LinkedIn","🔗 LinkedIn","🔗 LinkedIn"],
["⭐ Glassdoor","⭐ Glassdoor","⭐ Glassdoor"],
["🔎 Indeed","🔎 Indeed","🔎 Indeed"],
["🇪🇺 EURES Europe","🇪🇺 EURES Europe","🇪🇺 EURES أوروبا"],
["اختر الدولة لفتح نتائج الوظائف في LinkedIn. أدخل المهنة أو المدينة أعلاه لتحسين البحث.","Choose a country to open LinkedIn job results. Enter a job title or city above to refine your search.","اختر الدولة لفتح نتائج الوظائف في LinkedIn. أدخل المهنة أو المدينة أعلاه لتحسين البحث."],
["💼 Offres d'emploi","💼 Job listings","💼 عروض العمل"],
["☆ Favoris (","☆ Favorites (","☆ المفضلة ("],
["🗑️ Vider","🗑️ Clear","🗑️ مسح"],
["ESPACE CANDIDAT","CANDIDATE AREA","مساحة المرشح"],
["👤 Créer mon compte","👤 Create my account","👤 أنشئ حسابك"],
["Créez votre compte pour gérer votre profil et vos candidatures.","Create an account to manage your profile and applications.","أنشئ حسابك لإدارة ملفك وطلبات التوظيف."],
["VISA • TRAVEL • OFFICIAL SOURCES","VISA • TRAVEL • OFFICIAL SOURCES","التأشيرة • السفر • مصادر رسمية"],
["🛂 التأشيرات والسفر حول العالم | Visas & Travel","🛂 Visas and travel worldwide","🛂 التأشيرات والسفر حول العالم"],
["روابط رسمية للتحقق من شروط التأشيرة، الدخول، الإقامة والسفر قبل حجز رحلتك. Vérifiez les conditions auprès des sites officiels avant de réserver.","Official links to check visa, entry, residence and travel requirements before booking. Verify conditions with official sources.","روابط رسمية للتحقق من شروط التأشيرة والدخول والإقامة والسفر قبل حجز رحلتك. تحقق من الشروط لدى المواقع الرسمية قبل الحجز."],
["Vérifier les exigences de voyage selon passeport et destination · متطلبات السفر","Check travel requirements by passport and destination","تحقق من متطلبات السفر حسب جواز السفر والوجهة"],
["Politique officielle des visas de l’Union européenne","Official European Union visa policy","سياسة التأشيرات الرسمية للاتحاد الأوروبي"],
["Portail officiel français pour demandes et informations de visa","Official French visa application and information portal","البوابة الفرنسية الرسمية لطلبات ومعلومات التأشيرة"],
["Vérifier si un visa est nécessaire pour le Royaume-Uni","Check whether you need a visa for the United Kingdom","تحقق مما إذا كنت تحتاج إلى تأشيرة للمملكة المتحدة"],
["Informations officielles sur les visas américains","Official information about US visas","معلومات رسمية حول التأشيرات الأمريكية"],
["Visiteur, visa et autorisation de voyage électronique","Visitor visas and electronic travel authorization","تأشيرات الزيارة وتصريح السفر الإلكتروني"],
["Explorer les catégories de visas selon le motif de voyage","Explore visa categories by travel purpose","استكشف فئات التأشيرات حسب غرض السفر"],
["Portail officiel des visas de Nouvelle‑Zélande","Official New Zealand visa portal","بوابة التأشيرات الرسمية لنيوزيلندا"],
["Informations du ministère turc des Affaires étrangères","Information from the Turkish Ministry of Foreign Affairs","معلومات من وزارة الخارجية التركية"],
["Portail officiel de demande de visa électronique","Official electronic visa application portal","البوابة الرسمية لطلب التأشيرة الإلكترونية"],
["PRÉPARER SON DÉPART","PREPARE YOUR DEPARTURE","حضّر سفرك"],
["🧳 Votre checklist de voyage","🧳 Your travel checklist","🧳 قائمة تجهيز السفر"],
["Préparez votre départ vers la destination de votre choix avec une checklist simple et pratique.","Prepare for your trip with a simple, practical checklist for your chosen destination.","حضّر رحلتك إلى الوجهة التي تختارها باستخدام قائمة تجهيز بسيطة وعملية."],
["🌍 Destination","🌍 Destination","🌍 الوجهة"],
["Progression","Progress","التقدم"],
["Vous obtiendrez une checklist adaptée à votre départ.","You'll get a checklist tailored to your trip.","ستحصل على قائمة تجهيز مناسبة لرحلتك."],
["WORK TRAVEL","WORK TRAVEL","العمل والسفر"],
["Votre projet de travail et de voyage, partout dans le monde","Your work and travel plans, anywhere in the world","مشروعك للعمل والسفر في أي مكان حول العالم"],
["Créez votre profil, ajoutez votre CV et gardez une trace de vos candidatures.","Create your profile, add your CV and keep track of your applications.","أنشئ ملفك وأضف سيرتك الذاتية وتابع طلبات التوظيف."],
["Travail et voyage autour du monde","Work and travel around the world","العمل والسفر حول العالم"],
["Privacy policy / سياسة الخصوصية","Privacy policy","سياسة الخصوصية"],
["Terms / شروط الاستخدام","Terms of use","شروط الاستخدام"],
["Support / الدعم","Support","الدعم"],
["Delete account / طلب حذف الحساب","Delete account","حذف الحساب"],
["WorkWay Assistant","WorkWay Assistant","مساعد WorkWay"],
["console.warn(\"WorkWay offline mode unavailable:\", err));","console.warn(\"WorkWay offline mode unavailable:\", err));","console.warn(\"WorkWay offline mode unavailable:\", err));"],
["Chargement des détails de l’offre…","Loading job details…","جارٍ تحميل تفاصيل الوظيفة…"],
["Offre introuvable","Job not found","الوظيفة غير موجودة"],
["Cette annonce n’est plus disponible.","This listing is no longer available.","هذا الإعلان لم يعد متاحاً."],
["Retour aux offres","Back to jobs","العودة إلى الوظائف"],
["✓ Déjà postulé","✓ Already applied","✓ سبق لك التقديم"],
["ENTREPRISE","COMPANY","الشركة"],
["À propos","About","نبذة عن الشركة"],
["Offres de cette entreprise","Jobs at this company","وظائف هذه الشركة"],
["Aucune offre publiée actuellement.","No jobs currently posted.","لا توجد وظائف منشورة حالياً."],
["Votre message professionnel","Your professional message","رسالتك المهنية"],
["Envoyer le message","Send message","إرسال الرسالة"],
["Envoi en cours…","Sending…","جارٍ الإرسال…"],
["Message envoyé. Vous pouvez suivre la réponse dans votre messagerie.","Message sent. You can follow the reply in your inbox.","تم إرسال الرسالة. يمكنك متابعة الرد في صندوق الرسائل."],
["Échec de l’envoi. Vérifiez votre connexion puis réessayez.","Message failed to send. Check your connection and try again.","تعذر إرسال الرسالة. تحقق من الاتصال ثم أعد المحاولة."],
["Messagerie professionnelle","Professional inbox","المراسلات المهنية"],
["Échangez directement avec les entreprises et les candidats.","Message companies and candidates directly.","تواصل مباشرة مع الشركات والمرشحين."],
["Aucun message pour le moment. Ouvrez le profil d’une entreprise pour la contacter.","No messages yet. Open a company profile to contact it.","لا توجد رسائل حالياً. افتح ملف شركة للتواصل معها."],
["Conversation professionnelle","Professional conversation","محادثة مهنية"],
["Commencez la conversation.","Start the conversation.","ابدأ المحادثة."],
["Votre réponse","Your reply","ردك"],
["Toutes les conversations","All conversations","كل المحادثات"],
["PERSONNALISATION","PERSONALIZATION","تخصيص"],
["Mes préférences","My preferences","تفضيلاتي"],
["Choisissez les destinations et secteurs qui vous intéressent.","Choose the destinations and sectors that interest you.","اختر الوجهات والقطاعات التي تهمك."],
["Pays","Countries","الدول"],
["Secteurs","Sectors","القطاعات"],
["💾 Enregistrer mes préférences","💾 Save my preferences","💾 حفظ تفضيلاتي"],
["Préférences enregistrées.","Preferences saved.","تم حفظ التفضيلات."],
["Impossible de charger les détails de la fonction","Could not load job details","تعذر تحميل تفاصيل الوظيفة"],
["حدث خطأ أثناء تحميل الإعلان. تحقق من الاتصال ثم أعد المحاولة.","An error occurred while loading this listing. Check your connection and try again.","حدث خطأ أثناء تحميل الإعلان. تحقق من الاتصال ثم أعد المحاولة."],
["Réessayer","Try again","إعادة المحاولة"]
,
["Impossible de charger les offres de cette entreprise : ","Could not load this company's jobs: ","تعذر تحميل وظائف هذه الشركة: "],
["Impossible de charger les messages: ","Could not load messages: ","تعذر تحميل الرسائل: "],
["Message non envoyé: ","Message not sent: ","لم يتم إرسال الرسالة: "],
["Envoyer","Send","إرسال"],
["Vous","You","أنت"],
["Contact","Contact","جهة الاتصال"],
["Conversation","Conversation","محادثة"],
["Aucune offre publiée actuellement.","No jobs currently posted.","لا توجد وظائف منشورة حالياً."],
["Offre(s)","Job(s)","وظيفة"],
["À propos","About","نبذة عن الشركة"],
["OPPORTUNITÉS","OPPORTUNITIES","فرص العمل"],
["Site web","Website","الموقع الإلكتروني"],
["Fermer les détails","Close details","إغلاق التفاصيل"],
["Votre candidature","Your application","طلبك"],
["Prêt à postuler ?","Ready to apply?","هل أنت مستعد للتقديم؟"],
["Préparez votre CV et votre lettre de motivation avant d’envoyer votre candidature.","Prepare your CV and cover letter before submitting your application.","حضّر سيرتك الذاتية ورسالة التحفيز قبل إرسال طلبك."],
["Impossible de vérifier votre candidature précédente. Vous pouvez consulter l’offre ; une nouvelle vérification aura lieu avant l’envoi.","Could not verify your previous application. You can review the job; it will be checked again before submission.","تعذر التحقق من طلبك السابق. يمكنك مراجعة الوظيفة وسيعاد التحقق قبل الإرسال."],
["Votre candidature pour « ","Your application for “ ","طلبك للوظيفة « "],
[" » est toujours en cours de traitement."," ” is still being processed."," » لا يزال قيد المعالجة."],
["Bonne nouvelle : votre candidature pour « ","Good news: your application for “ ","خبر سار: تم قبول طلبك للوظيفة « "],
[" » a été acceptée."," ” has been accepted."," »."],
["Le recruteur a terminé l’examen de votre candidature pour « ","The recruiter has finished reviewing your application for “ ","أنهى مسؤول التوظيف مراجعة طلبك للوظيفة « "],
[" ». Consultez le statut dans votre historique."," ”. Check the status in your history."," ». راجع الحالة في سجل طلباتك."]
];
function translateUnkeyedText(lang){
  const index=lang==="ar"?2:lang==="en"?1:0;
  const lookup=new Map();
  for(const row of WORKWAY_UI_PHRASES) for(let i=0;i<3;i++){const source=String(row[i]||"").trim();if(source)lookup.set(source,row[index]);}
  const root=document.body;if(!root)return;
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(node){const p=node.parentElement;if(!p||p.closest("script,style,textarea,pre,code,[contenteditable='true']"))return NodeFilter.FILTER_REJECT;return lookup.has(node.nodeValue.trim())?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;}});
  const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  for(const node of nodes){const raw=node.nodeValue;const leading=raw.match(/^\s*/)?.[0]||"";const trailing=raw.match(/\s*$/)?.[0]||"";const translated=lookup.get(raw.trim());if(translated&&translated!==raw.trim())node.nodeValue=leading+translated+trailing;}
  root.querySelectorAll("input[placeholder],textarea[placeholder],[title],[aria-label]").forEach(el=>{for(const attr of ["placeholder","title","aria-label"]){const value=el.getAttribute(attr);if(value){const translated=lookup.get(value.trim());if(translated)el.setAttribute(attr,translated);}}});
}

function applyLanguage(requestedLang){
  const lang = Object.prototype.hasOwnProperty.call(I18N, requestedLang) ? requestedLang : getLanguage();
  const dict = I18N[lang] || I18N.fr;
  // Keep the existing document intact; translate each label independently so one bad node
  // cannot interrupt the rest of the page or trigger the blank-screen fallback.
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.documentElement.classList.toggle("rtl-language", lang === "ar");
  if (document.body) {
    document.body.lang = lang;
    document.body.dir = lang === "ar" ? "rtl" : "ltr";
    document.body.classList.toggle("rtl-language", lang === "ar");
  }
  document.querySelectorAll("[data-i18n]").forEach(el => {
    try {
      const key = el.dataset.i18n;
      const value = dict[key];
      if (value == null) return;
      if (key === "hero_title") {
        // This heading contains a nested span. Update both parts without replacing the heading.
        const titleSpan = el.querySelector("span");
        const phrase = lang === "fr" ? "vivez votre aventure." : lang === "en" ? "live your adventure." : "عِش مغامرتك.";
        if (titleSpan) titleSpan.textContent = phrase;
        const firstText = Array.from(el.childNodes).find(node => node.nodeType === 3);
        if (firstText) firstText.nodeValue = value + " ";
        else el.insertBefore(document.createTextNode(value + " "), el.firstChild);
      } else if (el.children.length) {
        // Keep icons and nested markup, replacing only a direct text node when available.
        const textNode = Array.from(el.childNodes).find(node => node.nodeType === 3 && node.nodeValue.trim());
        if (textNode) textNode.nodeValue = " " + value + " ";
        else el.insertBefore(document.createTextNode(value + " "), el.firstChild);
      } else {
        el.textContent = value;
      }
    } catch (nodeError) {
      console.warn("WorkWay skipped one translation label:", nodeError);
    }
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    try {
      const value = dict[el.dataset.i18nPlaceholder];
      if (value != null) el.setAttribute("placeholder", value);
    } catch (nodeError) {
      console.warn("WorkWay skipped one placeholder translation:", nodeError);
    }
  });
  const select = document.getElementById("languageSelect");
  if (select) select.value = lang;
  document.title = lang === "ar" ? "WorkWay Smart | العمل والسفر" : lang === "en" ? "WorkWay Smart | Jobs & Travel" : "WorkWay Smart | Emploi & Voyage";
  translateSectorHub(lang);
  localizeDynamicJobs();
  translateUnkeyedText(lang);
  if (document.body && !window.__workwayLanguageObserver) {
    window.__workwayLanguageObserver = new MutationObserver(() => {
      if (window.__workwayLanguageTranslateQueued) return;
      window.__workwayLanguageTranslateQueued = true;
      Promise.resolve().then(() => {
        window.__workwayLanguageTranslateQueued = false;
        try { translateUnkeyedText(getLanguage()); } catch (error) { console.warn("WorkWay dynamic translation skipped:", error); }
      });
    });
    window.__workwayLanguageObserver.observe(document.body,{subtree:true,childList:true,characterData:true});
  }
  return true;
}

let supabase = null;
let supabaseLoadError = null;
// Do not block the entire application module on a third-party CDN.
// Public search and UI handlers must initialize even if Supabase is slow or unavailable.
async function loadSupabaseClient() {
  if (supabase) return supabase;
  try {
    const result = await Promise.race([
      import("./supabase-config.js?v=20261226-02"),
      new Promise((_, reject) => setTimeout(() => reject(new Error("انتهت مهلة الاتصال بخدمة الحسابات.")), 10000))
    ]);
    supabase = result.supabase;
    supabaseLoadError = null;
    return supabase;
  } catch (error) {
    supabaseLoadError = error;
    console.error("WorkWay: Supabase could not be loaded; public pages remain available.", error);
    return null;
  }
}
// Do not dismiss the HTML startup notice merely because this module began evaluating.
// It is removed only after the first synchronous UI setup has completed.
let jobs = [];
let favoritesOnly = false;
const $ = id => document.getElementById(id);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]));

async function checkLocalPythonBridge(){
  const host=window.location.hostname;
  if(!["127.0.0.1","localhost"].includes(host)) return;
  const badge=document.getElementById("py3ConnectionStatus");
  if(!badge) return;
  badge.hidden=false;
  const lang=getLanguage();
  badge.textContent=lang==="ar"?"جارٍ الاتصال بـ Python 3…":lang==="en"?"Connecting to Python 3…":"Connexion à Python 3…";
  const endpoints=["/api/health","http://127.0.0.1:8080/api/health"];
  let lastError=null;
  for(const endpoint of endpoints){
    try{
      const response=await fetch(endpoint,{cache:"no-store",signal:AbortSignal.timeout(2500)});
      if(!response.ok) throw new Error("Python bridge endpoint unavailable");
      const info=await response.json();
      if(info?.status!=="ok"||!String(info.runtime||"").includes("Python 3")) throw new Error("Unexpected Python bridge response");
      badge.textContent=lang==="ar"?"Python 3 متصل":lang==="en"?"Python 3 connected":"Python 3 connecté";
      badge.dataset.connected="true";
      badge.title="WorkWay Smart local Python 3 bridge · "+String(info.python||"");
      return;
    }catch(error){lastError=error;}
  }
  badge.textContent=lang==="ar"?"Python 3 غير متصل":lang==="en"?"Python 3 not connected":"Python 3 non connecté";
  badge.dataset.connected="false";
  badge.title=lang==="ar"?"افتح Pydroid 3 وشغّل python py3_server.py ثم أعد المحاولة":"Open Pydroid 3, run python py3_server.py, then retry";
}

function safeExternalUrl(value) { const raw=String(value || '').trim(); if (!raw) return ''; try { const url=new URL(raw, window.location.origin); return ['http:','https:'].includes(url.protocol) ? url.href : ''; } catch { return ''; } }

function withUiTimeout(promise, milliseconds, message) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(message || "Request timed out")), milliseconds);
  });
  return Promise.race([Promise.resolve(promise), timeout]).finally(() => clearTimeout(timer));
}

async function currentUser() {
  try {
    const { data, error } = await withUiTimeout(
      supabase.auth.getUser(), 7000, "انتهت مهلة التحقق من جلسة الدخول."
    );
    if (error) return null;
    return data.user || null;
  } catch (error) {
    console.warn("WorkWay: session lookup unavailable; keeping the public app usable.", error);
    return null;
  }
}

// Build a minimal, non-sensitive work profile context for more useful AI answers.
// Never send contact details, account identifiers, passwords, or CV file contents.
function buildWorkWayAssistantContext() {
  const fields = [
    ["المهنة", $("profileHeadline")?.value],
    ["المهارات", $("profileSkills")?.value],
    ["الخبرة", $("profileExperience")?.value],
    ["التعليم", $("profileEducation")?.value],
    ["البلد المستهدف", $("countryFilter")?.value],
    ["المدينة", $("externalSearchLocation")?.value],
    ["القطاع", $("typeFilter")?.value]
  ];
  return fields
    .map(([label, value]) => [label, String(value || "").trim().slice(0, 220)])
    .filter(([, value]) => value)
    .map(([label, value]) => label + ": " + value)
    .join("\n")
    .slice(0, 1200);
}

// Secure AI assistant bridge: the OpenAI key remains on the Supabase server.
window.workwayAskAssistant = async function(question, language) {
  if (!supabase) await loadSupabaseClient();
  if (!supabase) throw new Error("تعذر الاتصال بخدمة الحسابات. تحقق من الإنترنت ثم أعد المحاولة.");
  const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
  const session = sessionData?.session;
  if (sessionError || !session) throw new Error(
    language === "ar" ? "سجّل الدخول إلى حسابك أولاً لاستخدام المساعد الذكي." :
    language === "en" ? "Please sign in to use the AI assistant." :
    "Connectez-vous pour utiliser l’assistant intelligent."
  );
  const { data, error } = await withUiTimeout(
    supabase.functions.invoke("workway-assistant", {
      body: {
        question: String(question || "").trim().slice(0, 1200),
        language: ["ar","fr","en"].includes(language) ? language : "fr",
        context: buildWorkWayAssistantContext()
      }
    }),
    25000,
    language === "ar" ? "تأخر رد المساعد أكثر من اللازم. تحقق من الاتصال ثم أعد المحاولة." :
    language === "en" ? "The assistant took too long to respond. Check your connection and try again." :
    "L’assistant met trop de temps à répondre. Vérifiez la connexion puis réessayez."
  );
  if (error) throw new Error(error.message || "تعذر الاتصال بالمساعد.");
  if (data?.error) throw new Error(data.error);
  if (!data?.answer) throw new Error("لم تصل إجابة من المساعد. حاول مرة أخرى.");
  return data.answer;
};

async function populateFilters() {
  const countries = [...new Set(jobs.map(j => j.country))].sort();
  const types = [...new Set([...jobs.map(j => j.type).filter(Boolean), "Agriculture"])].sort();
  const currencies = [...new Set(jobs.map(j => j.salary_currency).filter(Boolean))].sort();
  $("countryFilter").innerHTML = '<option value="">'+workwayCopy("كل البلدان","Tous les pays","All countries")+'</option>' + countries.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
  $("typeFilter").innerHTML = '<option value="">'+workwayCopy("كل القطاعات","Tous les secteurs","All sectors")+'</option>' + types.map(t => `<option value="${esc(t)}">${esc(t)}</option>`).join("");
  if ($("currencyFilter")) $("currencyFilter").innerHTML = '<option value="">'+workwayCopy("كل العملات","Toutes les devises","All currencies")+'</option>' + currencies.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
}

function getSearchHistory() {
  try {
    const parsed = JSON.parse(localStorage.getItem("workTravelSearchHistory") || "[]");
    if (!Array.isArray(parsed)) return [];
    const seen = new Set();
    return parsed
      .filter(item => typeof item === "string")
      .map(item => item.trim())
      .filter(item => item && !seen.has(item.toLocaleLowerCase()) && seen.add(item.toLocaleLowerCase()))
      .slice(0, 5);
  } catch { return []; }
}

function saveSearchHistory(term) {
  const value = String(term || "").trim();
  if (!value) return;
  try {
    const next = [value, ...getSearchHistory().filter(x => String(x).toLowerCase() !== value.toLowerCase())].slice(0,5);
    localStorage.setItem("workTravelSearchHistory", JSON.stringify(next));
    renderSearchHistory();
  } catch (error) {
    console.warn("WorkWay: search history could not be saved.", error);
  }
}

function renderSearchHistory() {
  const box = $("searchHistory");
  if (!box) return;
  const history = getSearchHistory();
  box.innerHTML = history.length ? `<span>${esc(workwayCopy("🕘 عمليات البحث الأخيرة","🕘 Recherches récentes","🕘 Recent searches"))}</span>${history.map(x => `<button type="button" onclick="useSearchHistory(this.dataset.query)" data-query="${esc(x)}">${esc(x)}</button>`).join("")}` : "";
}

function useSearchHistory(value) {
  if (!$("search")) return;
  $("search").value = value;
  searchJobs();
}

function clearSearchHistory() {
  try { localStorage.removeItem("workTravelSearchHistory"); }
  catch (error) { console.warn("WorkWay: search history could not be cleared.", error); }
  renderSearchHistory();
}

function getReadNotifications() {
  try {
    const parsed = JSON.parse(localStorage.getItem("workTravelReadNotifications") || "[]");
    if (!Array.isArray(parsed)) return [];
    return [...new Set(parsed.filter(item => typeof item === "string" || typeof item === "number").map(String))];
  } catch { return []; }
}

function applicationStatusLabel(status) {
  const value = status || 'En cours';
  if (value === 'Acceptée') {
    return workwayCopy('🟢 مقبولة', '🟢 Acceptée', '🟢 Accepted');
  }
  if (value === 'Refusée') {
    return workwayCopy('🔴 مرفوضة', '🔴 Refusée', '🔴 Rejected');
  }
  return workwayCopy('🟡 قيد المعالجة', '🟡 En cours', '🟡 In progress');
}

function applicationStatusDescription(status) {
  const value = status || 'En cours';
  if (value === 'Acceptée') {
    return workwayCopy('وافق صاحب العمل على طلبك.', 'Le recruteur a accepté votre candidature.', 'The employer accepted your application.');
  }
  if (value === 'Refusée') {
    return workwayCopy('رفض صاحب العمل طلبك.', 'Le recruteur a refusé votre candidature.', 'The employer declined your application.');
  }
  return workwayCopy('طلبك قيد المعالجة لدى صاحب العمل.', 'Votre candidature est toujours en cours de traitement.', 'Your application is still being reviewed.');
}

function applicationAvailabilityLabel(value) {
  const lang = getLanguage();
  const labels = {
    immediate: { fr: "Immédiate", en: "Immediately", ar: "فوراً" },
    two_weeks: { fr: "Dans 2 semaines", en: "In 2 weeks", ar: "خلال أسبوعين" },
    one_month: { fr: "Dans 1 mois", en: "In 1 month", ar: "خلال شهر" },
    to_define: { fr: "À définir", en: "To be confirmed", ar: "يُحدد لاحقاً" }
  };
  if (!value) return lang === "ar" ? "غير محدد" : lang === "en" ? "Not specified" : "Non précisée";
  return labels[value]?.[lang] || value;
}

function notificationKey(app) { return String(app.id) + ':' + String(app.status || 'En cours'); }

async function markNotificationRead(key) {
  const user = await currentUser();
  if (!user) return renderAuth("login");
  if (String(key).startsWith("db:")) {
    const id = Number(String(key).slice(3));
    if (Number.isFinite(id)) {
      const { error } = await supabase.from("notifications").update({is_read:true}).eq("id",id).eq("user_id",user.id);
      if (error) showNotification("Impossible de mettre à jour la notification. Réessayez.", "error");
    }
  } else {
    const next = [...new Set([...getReadNotifications(), String(key)])];
    try {
      localStorage.setItem("workTravelReadNotifications", JSON.stringify(next));
    } catch (error) {
      console.warn("WorkWay: notification state could not be saved.", error);
      showNotification("Impossible d’enregistrer l’état de notification sur cet appareil.", "error");
    }
  }
  await renderDashboard();
}

function notificationMessage(app) {
  const title = app?.jobs?.title || 'Votre candidature';
  if ((app?.status || 'En cours') === 'Acceptée') return 'Bonne nouvelle : votre candidature pour « ' + title + ' » a été acceptée.';
  if ((app?.status || '') === 'Refusée') return 'Le recruteur a terminé l’examen de votre candidature pour « ' + title + ' ». Consultez le statut dans votre historique.';
  return 'Votre candidature pour « ' + title + ' » est toujours en cours de traitement.';
}

async function markAllNotificationsRead() {
  const user = await currentUser();
  if (!user) return renderAuth('login');
  const { error: notificationError } = await supabase.from('notifications').update({is_read:true}).eq('user_id',user.id).eq('is_read',false);
  if (notificationError) {
    console.warn("WorkWay: could not mark database notifications as read.", notificationError);
    showNotification("Une partie des notifications n’a pas pu être marquée comme lue.", "error");
  }
  const {data:apps, error:applicationsError} = await supabase.from('applications').select('id,status').eq('user_id',user.id);
  if (applicationsError) {
    console.warn("WorkWay: could not load application statuses for notification cleanup.", applicationsError);
    showNotification("Les notifications liées aux candidatures n’ont pas pu être actualisées.", "error");
    return renderDashboard();
  }
  const keys = (apps || []).filter(a => (a.status || 'En cours') !== 'En cours').map(notificationKey);
  const next = [...new Set([...getReadNotifications(), ...keys])];
  try {
    localStorage.setItem('workTravelReadNotifications', JSON.stringify(next));
  } catch (error) {
    console.warn("WorkWay: bulk read state could not be saved.", error);
    showNotification("Impossible de sauvegarder l’état des notifications sur cet appareil.", "error");
  }
  await renderDashboard();
}

async function buildUserNotifications(apps) {
  const user = await currentUser();
  const db = user ? await supabase.from('notifications').select('id,title,message,created_at,is_read,application_id,type').eq('user_id',user.id).order('created_at',{ascending:false}).limit(8) : {data:[]};
  const dbNotifications = db.data || [];
  const dbApplicationIds = new Set(dbNotifications.map(n => Number(n.application_id)).filter(Number.isFinite));
  const read = getReadNotifications();
  const legacyNotifications = (apps || []).filter(a => {
    const status = a.status || 'En cours';
    return status !== 'En cours' && !dbApplicationIds.has(Number(a.id)) && !read.includes(notificationKey(a));
  }).map(a => ({
    ...a,
    title: 'Mise à jour de candidature',
    message: notificationMessage(a),
    id: 'legacy:' + String(a.id),
    is_read: false,
    type: 'application_status'
  }));
  return [...dbNotifications, ...legacyNotifications]
    .sort((a,b) => new Date(b.created_at || 0) - new Date(a.created_at || 0))
    .slice(0, 8);
}
async function getUnreadNotificationCount() {
  const user = await currentUser();
  if (!user) return 0;
  const {count} = await supabase.from('notifications').select('id',{count:'exact',head:true}).eq('user_id',user.id).eq('is_read',false);
  return count || 0;
}
function showNotification(message, type="info") {
  const old = document.querySelector(".app-notification");
  if (old) old.remove();
  const el = document.createElement("div");
  el.className = "app-notification notification-" + type;
  el.innerHTML = `<span>${type === "success" ? "✓" : "🔔"}</span><p>${esc(message)}</p><button aria-label="Fermer" onclick="this.parentElement.remove()">×</button>`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 4500);
}

function getFavorites() {
  try {
    const parsed = JSON.parse(localStorage.getItem("workTravelFavorites") || "[]");
    if (!Array.isArray(parsed)) return [];
    const ids = parsed.map(Number).filter(id => Number.isSafeInteger(id) && id > 0);
    return [...new Set(ids)];
  } catch { return []; }
}

function isFavorite(id) {
  return getFavorites().includes(Number(id));
}

function clearFavorites() {
  const count = getFavorites().length;
  if (!count) return;
  if (!confirm("Supprimer toutes les offres favorites ?")) return;
  try {
    localStorage.removeItem("workTravelFavorites");
  } catch (error) {
    console.warn("WorkWay: favorites could not be cleared.", error);
    showNotification("Impossible de supprimer les favoris sur cet appareil.", "error");
    return;
  }
  favoritesOnly = false;
  if ($("favoritesFilter")) $("favoritesFilter").classList.remove("active");
  searchJobs();
}

function toggleFavoritesOnly() {
  favoritesOnly = !favoritesOnly;
  $("favoritesFilter").classList.toggle("active", favoritesOnly);
  searchJobs();
}

function toggleFavorite(id) {
  const job = jobs.find(j => Number(j.id) === Number(id));
  const favorites = getFavorites();
  if (job?.is_active === false && !favorites.includes(Number(id))) {
    showNotification("Cette offre est fermée et ne peut pas être ajoutée aux favoris.", "info");
    return;
  }
  const next = favorites.includes(Number(id)) ? favorites.filter(x => x !== Number(id)) : [...favorites, Number(id)];
  try {
    localStorage.setItem("workTravelFavorites", JSON.stringify(next));
  } catch (error) {
    console.warn("WorkWay: favorites could not be saved.", error);
    showNotification("Impossible d’enregistrer les favoris sur cet appareil. Vérifiez l’espace de stockage.", "error");
    return;
  }
  searchJobs();
}

function getPreferences() {
  try { return JSON.parse(localStorage.getItem('workTravelPreferences') || '{}'); } catch { return {}; }
}

function savePreferences() {
  const countries = [...document.querySelectorAll('.pref-country:checked')].map(x => x.value);
  const types = [...document.querySelectorAll('.pref-type:checked')].map(x => x.value);
  try {
    localStorage.setItem('workTravelPreferences', JSON.stringify({countries, types}));
  } catch (error) {
    console.warn("WorkWay: preferences could not be saved.", error);
    showNotification("Impossible d’enregistrer vos préférences sur cet appareil.", "error");
    return;
  }
  showNotification('Préférences enregistrées.', 'success');
  searchJobs();
}

function renderPreferences() {
  const box = $('preferencesBox');
  if (!box) return;
  const prefs = getPreferences();
  const countries = [...new Set(jobs.map(j => j.country))].sort();
  const types = [...new Set(jobs.map(j => j.type))].sort();
  box.innerHTML = `<div class="preferences-head"><div><span class="eyebrow">PERSONNALISATION</span><h3>🎯 Mes préférences</h3><p>Choisissez les destinations et secteurs qui vous intéressent.</p></div></div><div class="preference-groups"><div><strong>🌍 Pays</strong><div class="preference-options">${countries.map(x => `<label><input class="pref-country" type="checkbox" value="${esc(x)}" ${prefs.countries?.includes(x) ? 'checked' : ''}> ${esc(x)}</label>`).join('')}</div></div><div><strong>💼 Secteurs</strong><div class="preference-options">${types.map(x => `<label><input class="pref-type" type="checkbox" value="${esc(x)}" ${prefs.types?.includes(x) ? 'checked' : ''}> ${esc(x)}</label>`).join('')}</div></div></div><button type="button" onclick="savePreferences()">💾 Enregistrer mes préférences</button>`;
}
function jobMatchScore(job) {
  // Transparent, bounded relevance estimate (not an employer decision).
  const q = normalizeSmartText($("search")?.value || "");
  const headline = normalizeSmartText($("profileHeadline")?.value || "");
  const skillList = csvValues($("profileSkills")?.value || "").map(normalizeSmartText).filter(Boolean);
  const languageList = csvValues($("profileLanguages")?.value || "").map(normalizeSmartText).filter(Boolean);
  const prefs = getPreferences();
  const hay = normalizeSmartText([
    job.title, job.country, job.city, job.type, job.contract,
    job.description, job.requirements
  ].join(" "));
  const titleHay = normalizeSmartText([job.title, job.type].join(" "));
  const tokenize = value => normalizeSmartText(value).split(/\s+/).filter(w => w.length >= 3 && !["the","and","with","for","from","dans","avec","pour","les","des","une","un","aux","sur","job","work"].includes(w));
  const unique = words => [...new Set(words)];
  const skillWords = unique(skillList.flatMap(tokenize));
  const matchedSkills = skillWords.filter(word => hay.includes(word));
  // Weights add up to exactly 100: baseline 10, skills 35, role 20,
  // query 20, preferences 10, explicitly mentioned languages 5.
  let score = 10;
  score += Math.min(35, matchedSkills.length * 7);
  const headlineWords = unique(tokenize(headline));
  if (headlineWords.length) {
    const hits = headlineWords.filter(word => titleHay.includes(word)).length;
    score += Math.round(20 * hits / headlineWords.length);
  }
  const queryWords = unique(tokenize(q));
  if (queryWords.length) {
    const hits = queryWords.filter(word => hay.includes(word)).length;
    score += Math.round(20 * hits / queryWords.length);
  }
  if (Array.isArray(prefs.countries) && prefs.countries.includes(job.country)) score += 5;
  if (Array.isArray(prefs.types) && prefs.types.includes(job.type)) score += 5;
  const languageHits = unique(languageList).filter(language => hay.includes(language));
  if (languageHits.length) score += Math.min(5, languageHits.length * 2);
  return Math.max(0, Math.min(100, score));
}
function matchLabel(score) {
  const lang = getLanguage();
  if (score >= 85) return lang === "ar" ? "ممتاز" : lang === "en" ? "Excellent" : "Excellent";
  if (score >= 70) return lang === "ar" ? "جيد جداً" : lang === "en" ? "Very good" : "Très bon";
  if (score >= 55) return lang === "ar" ? "جيد" : lang === "en" ? "Good" : "Bon";
  return lang === "ar" ? "للاكتشاف" : lang === "en" ? "Explore" : "À découvrir";
}
function displayJobs(list = jobs) {
  const lang = getLanguage();
  const copy = (ar, fr, en) => lang === "ar" ? ar : lang === "en" ? en : fr;
  const favoritesCount = getFavorites().length;
  if ($("favoritesCount")) $("favoritesCount").textContent = favoritesCount;
  $("resultsCount").textContent = lang === "ar" ? `${list.length} وظيفة` : lang === "en" ? `${list.length} ${list.length === 1 ? "job" : "jobs"}` : `${list.length} ${list.length === 1 ? "offre" : "offres"}`;
  if (!list.length) {
    const queryInput = $("externalSearchQuery");
    const mainQuery = $("search")?.value?.trim() || "";
    if (queryInput && mainQuery && !queryInput.value.trim()) queryInput.value = mainQuery;
    $("jobs").innerHTML = `<div class="empty-state"><h3>${copy("لا توجد وظائف في WorkWay بهذه المعايير","Aucune offre dans WorkWay pour ces critères","No WorkWay jobs match these filters")}</h3><p>${copy("لا توجد حالياً إعلانات داخلية مطابقة. جرّب البحث نفسه في مواقع التوظيف الخارجية:","La liste interne ne contient pas encore d’annonce correspondante. Lancez la même recherche sur un site d’emploi externe :","There are no matching internal listings yet. Try the same search on an external job site:")}</p><div class="empty-search-actions"><button type="button" onclick="openExternalJobSearch('Indeed')">${copy('البحث في Indeed','Rechercher sur Indeed','Search Indeed')}</button> <button type="button" onclick="openExternalJobSearch('LinkedIn')">${copy('البحث في LinkedIn','Rechercher sur LinkedIn','Search LinkedIn')}</button> <button type="button" onclick="openExternalJobSearch('EURES')">${copy('وظائف أوروبا EURES','Emplois européens EURES','EURES Europe jobs')}</button> <button type="button" onclick="openExternalJobSearch('UN')">${copy('وظائف الأمم المتحدة','ONU Careers','UN Careers')}</button> <a class="primary-button" target="_blank" rel="noopener noreferrer" href="https://www.google.com/search?q=${encodeURIComponent(mainQuery + " jobs " + ($("countryFilter")?.value || ""))}">${copy('🌍 بحث الويب','🌍 Recherche web','🌍 Web search')}</a></div></div>`;
    return;
  }
  const jobsContainer = $("jobs");
  if (!jobsContainer.dataset.jobDetailsBound) {
    jobsContainer.dataset.jobDetailsBound = "true";
    jobsContainer.addEventListener("click", event => {
      const detailButton = event.target.closest?.("[data-workway-job-details]");
      if (!detailButton || !jobsContainer.contains(detailButton)) return;
      event.preventDefault();
      const jobId = Number(detailButton.dataset.workwayJobDetails);
      if (!Number.isSafeInteger(jobId) || jobId <= 0) return;
      detailButton.disabled = true;
      Promise.resolve(showJob(jobId)).catch(error => {
        console.error("WorkWay: opening job details failed:", error);
      }).finally(() => {
        if (detailButton.isConnected) detailButton.disabled = false;
      });
    });
  }
  jobsContainer.innerHTML = list.map(j => `
    <article class="job-card">
      <button class="favorite-button ${isFavorite(j.id) ? "is-favorite" : ""}" onclick="toggleFavorite(${j.id})" title="${copy("أضف إلى المفضلة","Ajouter aux favoris","Add to favorites")}">${isFavorite(j.id) ? "★" : "☆"}</button>
      <div class="job-card-title"><h3>${esc(j.title)}</h3>${j.employer_id && j.profiles?.company_name ? "" : `<span class="job-activity-badge">${getLanguage() === "ar" ? "⚠️ إعلان تجريبي — التقديم غير متاح" : getLanguage() === "en" ? "⚠️ Demo listing — applications unavailable" : "⚠️ Annonce de démonstration — candidature indisponible"}</span>`}<span class="match-score">${jobMatchScore(j)}% · ${matchLabel(jobMatchScore(j))}</span></div>
      <div class="job-meta"><span>📍 ${esc(j.city)}, ${esc(j.country)}</span><span>💼 ${esc(j.type)}</span><span>🕐 ${esc(j.contract)}</span><span>🌐 ${esc(j.remote_type === "remote" ? (lang === "ar" ? "عن بُعد" : lang === "en" ? "Remote" : "À distance") : j.remote_type === "hybrid" ? (lang === "ar" ? "هجين" : lang === "en" ? "Hybrid" : "Hybride") : (lang === "ar" ? "حضوري" : lang === "en" ? "On-site" : "Présentiel"))}</span>${j.salary_currency && (j.salary_min != null || j.salary_max != null) ? `<span>💰 ${j.salary_min != null ? Number(j.salary_min).toLocaleString() : ""}${j.salary_max != null ? "–"+Number(j.salary_max).toLocaleString() : ""} ${esc(j.salary_currency)}</span>` : ""}</div>
      <p>${esc(j.description)}</p>
      ${j.profiles?.company_name ? `<div class="job-company-mini">${safeExternalUrl(j.profiles.company_logo_url) ? `<img src="${esc(safeExternalUrl(j.profiles.company_logo_url))}" alt="">` : "<span>🏢</span>"}<div><strong>${esc(j.profiles.company_name)}</strong><small>${esc(j.profiles.company_city || j.profiles.company_country || "Entreprise")}</small></div></div>` : ""}
      <button type="button" data-workway-job-details="${Number(j.id)}">${copy("عرض التفاصيل ←","Voir les détails →","View details →")}</button>
    </article>`).join("");
}

async function showJob(id) {
  const jobsContainer = $("jobs");
  if (!jobsContainer) {
    console.error("WorkWay: jobs container is missing.");
    return;
  }
  // Keep the job cards mounted; render details in a separate panel above them.
  let panel = $("jobDetailsPanel");
  if (!panel) {
    panel = document.createElement("div");
    panel.id = "jobDetailsPanel";
    panel.className = "job-details-panel";
    jobsContainer.parentNode.insertBefore(panel, jobsContainer);
  }
  panel.hidden = false;
  panel.innerHTML = '<div class="empty-state" role="status">Chargement des détails de l’offre…</div>';
  try {
    const normalizedId = Number(id);
    if (!Number.isSafeInteger(normalizedId) || normalizedId <= 0) throw new Error("Identifiant de l’offre invalide.");
    let j = jobs.find(x => Number(x.id) === normalizedId);
    if (!j) {
      const { data, error } = await supabase.from("jobs").select("*").eq("id", normalizedId).maybeSingle();
      if (error) throw error;
      if (!data) {
        panel.innerHTML = '<div class="empty-state"><h3>Offre introuvable</h3><p>Cette annonce n’est plus disponible.</p><button type="button" onclick="resetView()">Retour aux offres</button></div>';
        return;
      }
      j = data;
      // A directly opened listing may not be in the in-memory feed. Load its
      // public employer profile as well, so verified jobs keep the same apply
      // eligibility as cards rendered by loadJobs().
      if (j.employer_id) {
        try {
          const {data: profileResult, error: profileError} = await supabase.rpc(
            "get_company_public_profile", {company_user_id: j.employer_id}
          );
          if (profileError) throw profileError;
          const company = Array.isArray(profileResult) ? profileResult[0] : profileResult;
          j = {...j, profiles: company?.company_name ? company : null};
        } catch (profileError) {
          console.warn("WorkWay: employer profile for directly opened job could not be loaded:", j.employer_id, profileError);
          j = {...j, profiles: null};
        }
      }
    }
    const similar = jobs.filter(x => Number(x.id) !== normalizedId && (x.country === j.country || x.type === j.type)).slice(0,3);
    const jobClosed = j.is_active === false;
    const hasVerifiedEmployer = Boolean(j.employer_id && j.profiles?.company_name);
    const employerNotice = getLanguage() === "ar"
      ? "إعلان تجريبي: لم يتم ربطه بشركة موثّقة، لذلك التقديم معطّل."
      : getLanguage() === "en"
      ? "Demo listing: no verified employer is linked, so applications are disabled."
      : "Annonce de démonstration : aucune entreprise vérifiée n’est associée. Les candidatures sont désactivées.";
    panel.innerHTML = `
      <article class="job-detail-card">
        <div class="job-detail-top"><div><span class="eyebrow">${workwayCopy("عرض عمل","OFFRE D'EMPLOI","JOB LISTING")}</span><h2>${esc(j.title)} ${jobClosed ? '<span class="job-activity-badge">⚪ ${workwayCopy("الوظيفة مغلقة","Offre fermée","Job closed")}</span>' : hasVerifiedEmployer ? '<span class="job-activity-badge">🟢 ${workwayCopy("وظيفة نشطة","Offre active","Active job")}</span>' : '<span class="job-activity-badge">⚠️ ${workwayCopy("صاحب العمل قيد التحقق","Employeur à vérifier","Employer needs verification")}</span>'}</h2><div class="job-meta"><span>📍 ${esc(j.city)}, ${esc(j.country)}</span><span>💼 ${esc(j.type)}</span><span>🕐 ${esc(j.contract)}</span></div></div><button type="button" class="favorite-button ${isFavorite(j.id) ? "is-favorite" : ""}" onclick="toggleFavorite(${j.id})">${isFavorite(j.id) ? "★" : "☆"}</button></div>
        <div class="job-detail-grid"><div>
          ${j.profiles?.company_name ? `<section class="job-company-profile"><div class="company-profile-head">${safeExternalUrl(j.profiles.company_logo_url) ? `<img src="${esc(safeExternalUrl(j.profiles.company_logo_url))}" alt="">` : `<div class="company-logo-placeholder">🏢</div>`}<div><span class="eyebrow">${workwayCopy("الشركة","ENTREPRISE","COMPANY")}</span><h3>${esc(j.profiles.company_name)}</h3><p>📍 ${esc(j.profiles.company_city || "")}${j.profiles.company_city && j.profiles.company_country ? ", " : ""}${esc(j.profiles.company_country || "")}</p></div></div>${j.profiles.company_description ? `<p>${esc(j.profiles.company_description)}</p>` : ""}<button type="button" class="company-profile-link" onclick="showCompanyProfile('${j.employer_id}')">${workwayCopy("عرض ملف الشركة","Voir le profil de l’entreprise","View company profile")} →</button><div class="company-links">${safeExternalUrl(j.profiles.company_website) ? `<a href="${esc(safeExternalUrl(j.profiles.company_website))}" target="_blank" rel="noopener noreferrer">🌐 ${workwayCopy("الموقع الإلكتروني","Site web","Website")}</a>` : ""}${j.profiles.company_phone ? `<span>📞 ${esc(j.profiles.company_phone)}</span>` : ""}${j.profiles.company_email ? `<span>✉️ ${esc(j.profiles.company_email)}</span>` : ""}</div></section>` : ""}
          <section class="detail-section"><h3>📝 ${workwayCopy("الوصف","Description","Description")}</h3><p>${esc(j.description)}</p></section>
          <section class="detail-section"><h3>✅ ${workwayCopy("الشروط والمتطلبات","Conditions & exigences","Requirements")}</h3><p>${esc(j.requirements)}</p></section>
          <section class="detail-section"><h3>🧳 ${workwayCopy("الاستعداد للسفر","Préparer votre départ","Prepare for your move")}</h3><div class="travel-mini"><span>📄 ${workwayCopy("الوثائق","Documents","Documents")}</span><span>🏠 ${workwayCopy("السكن","Logement","Housing")}</span><span>🚌 ${workwayCopy("النقل","Transport","Transport")}</span><span>🛡️ ${workwayCopy("التأمين","Assurance","Insurance")}</span></div></section>
        </div><aside class="job-apply-box"><span class="eyebrow">${workwayCopy("طلب التوظيف","VOTRE CANDIDATURE","YOUR APPLICATION")}</span><h3>${workwayCopy("هل أنت مستعد للتقديم؟","Prêt à postuler ?","Ready to apply?")}</h3><p>${workwayCopy("حضّر سيرتك الذاتية ورسالة التحفيز قبل إرسال طلبك.","Préparez votre CV et votre lettre de motivation avant d’envoyer votre candidature.","Prepare your CV and cover letter before submitting.")}</p><div id="jobApplyStatus">${jobClosed ? '<div class="applied-badge">⚪ ${workwayCopy("هذه الوظيفة مغلقة","Cette offre est fermée","This job is closed")}</div>' : !hasVerifiedEmployer ? `<div class="applied-badge">${esc(employerNotice)}</div>` : `<button type="button" class="apply-main" onclick="openApplicationForm(${j.id})">🚀 ${workwayCopy("قدّم الآن","Postuler maintenant","Apply now")}</button>`}</div><button type="button" onclick="resetView()" class="back-button detail-back">← ${workwayCopy("إغلاق التفاصيل","Fermer les détails","Close details")}</button></aside></div>
        ${similar.length ? `<section class="similar-section"><div class="panel-heading"><div><span class="eyebrow">${workwayCopy("اكتشف أيضاً","À DÉCOUVRIR","DISCOVER MORE")}</span><h3>💼 ${workwayCopy("وظائف مشابهة","Offres similaires","Similar jobs")}</h3></div></div><div class="similar-jobs">${similar.map(x => `<button type="button" class="similar-job" onclick="showJob(${x.id})"><strong>${esc(x.title)}</strong><span>📍 ${esc(x.city)}, ${esc(x.country)}</span><small>${esc(x.type)} · ${esc(x.contract)}</small></button>`).join("")}</div></section>` : ""}
      </article>`;
    panel.scrollIntoView({behavior:"smooth", block:"start"});
    if (!jobClosed) {
      const user = await currentUser();
      if (user) {
        const status = $("jobApplyStatus");
        try {
          const alreadyApplied = await hasApplied(normalizedId, user.id);
          if (status && alreadyApplied) status.innerHTML = '<div class="applied-badge">✓ ' + workwayCopy("سبق أن تقدمت لهذه الوظيفة","Vous avez déjà postulé à cette offre","You have already applied for this job") + '</div>';
        } catch (statusError) {
          // A failed status lookup must not hide otherwise valid job details.
          // Submission still performs its own fail-closed duplicate check.
          console.warn("WorkWay: existing application status could not be checked:", statusError);
          if (status) {
            const note = getLanguage() === "ar"
              ? "تعذر التحقق من حالة طلبك السابق. يمكنك قراءة تفاصيل الوظيفة، وسيُعاد التحقق قبل الإرسال."
              : getLanguage() === "en"
              ? "Your previous application status could not be checked. You can still review the job; it will be checked again before submission."
              : "Impossible de vérifier votre candidature précédente. Vous pouvez consulter l’offre ; une nouvelle vérification aura lieu avant l’envoi.";
            status.insertAdjacentHTML("afterbegin", '<p class="small-note">' + esc(note) + '</p>');
          }
        }
      }
    }
  } catch (error) {
    console.error("WorkWay showJob failed:", error);
    panel.innerHTML = '<div class="empty-state"><h3>تعذر تحميل تفاصيل الوظيفة</h3><p>حدث خطأ أثناء تحميل الإعلان. تحقق من الاتصال ثم أعد المحاولة.</p><button type="button" onclick="showJob(' + Number(id) + ')">إعادة المحاولة</button> <button type="button" onclick="resetView()">العودة إلى الوظائف</button></div>';
  }
}
async function showCompanyProfile(userId) {
  const viewer = await currentUser();
  if (!viewer) return renderAuth("login");
  const {data:company,error}=await supabase.rpc("get_company_public_profile",{company_user_id:userId}).maybeSingle();
  if(error||!company?.company_name) return;
  const {data:companyJobs,error:jobsError}=await supabase.from("jobs").select("id,title,city,country,type,contract,is_active,created_at,employer_id").eq("employer_id",userId).eq("is_active",true).order("created_at",{ascending:false});
  if(jobsError) return alert("Impossible de charger les offres de cette entreprise : "+jobsError.message);
  $("jobs").innerHTML=`
    <article class="company-page">
      <div class="company-page-head">
        ${safeExternalUrl(company.company_logo_url) ? `<img src="${esc(safeExternalUrl(company.company_logo_url))}" alt="">` : '<div class="company-logo-large">🏢</div>'}
        <div><span class="eyebrow">ENTREPRISE</span><h2>${esc(company.company_name)}</h2><p>📍 ${esc(company.company_city||"")}${company.company_city&&company.company_country?", ":""}${esc(company.company_country||"")}</p></div>
      </div>
      ${company.company_description ? `<section class="company-page-section"><h3>À propos</h3><p>${esc(company.company_description)}</p></section>` : ""}
      <div class="company-links">${safeExternalUrl(company.company_website) ? `<a href="${esc(safeExternalUrl(company.company_website))}" target="_blank" rel="noopener noreferrer">🌐 Site web</a>` : ""}${company.company_phone ? `<span>📞 ${esc(company.company_phone)}</span>` : ""}${company.company_email ? `<span>✉️ ${esc(company.company_email)}</span>` : ""}</div>
      <div class="account-actions"><button type="button" onclick="openCompanyMessageForm('${esc(userId)}')">✉️ Contacter cette entreprise</button><button type="button" class="back-button" onclick="openCompanyInbox()">📥 Ma messagerie</button></div>
      <section class="company-page-section"><div class="panel-heading"><div><span class="eyebrow">OPPORTUNITÉS</span><h3>💼 Offres de cette entreprise</h3></div><span>${companyJobs.length} offre(s)</span></div>
        <div class="similar-jobs">${companyJobs.map(j=>`<button class="similar-job" onclick="showJob(${j.id})"><strong>${esc(j.title)}</strong><span>📍 ${esc(j.city)}, ${esc(j.country)}</span><small>${esc(j.type)} · ${esc(j.contract)}</small></button>`).join("") || '<p class="small-note">Aucune offre publiée actuellement.</p>'}</div>
      </section>
      <button onclick="resetView()" class="back-button">← Retour aux offres</button>
    </article>`;
  $("offres").scrollIntoView({behavior:"smooth"});
}
async function openCompanyMessageForm(companyUserId) {
  const viewer = await currentUser();
  if (!viewer) return renderAuth('login');
  if (!companyUserId || companyUserId === viewer.id) return;
  const page = document.querySelector('.company-page');
  if (!page) return;
  let panel = document.getElementById('companyMessagePanel');
  if (!panel) { panel = document.createElement('section'); panel.id = 'companyMessagePanel'; panel.className = 'company-page-section'; page.insertBefore(panel, page.firstChild); }
  panel.innerHTML = '<h3>✉️ Contacter cette entreprise</h3><form id="companyMessageForm" class="application-form"><label for="companyMessageBody">Votre message professionnel</label><textarea id="companyMessageBody" rows="5" maxlength="4000" required></textarea><button type="submit">Envoyer le message</button><p id="companyMessageStatus" class="small-note" role="status"></p></form>';
  panel.scrollIntoView({behavior:'smooth',block:'center'});
  document.getElementById('companyMessageForm').addEventListener('submit', async function(event) {
    event.preventDefault(); const body = document.getElementById('companyMessageBody').value.trim(); const status = document.getElementById('companyMessageStatus'); const button = event.currentTarget.querySelector('button');
    if (body.length < 2 || body.length > 4000) return; button.disabled = true; status.textContent = 'Envoi en cours…';
    try { const result = await supabase.from('company_messages').insert({sender_id:viewer.id,recipient_id:companyUserId,body:body}); if (result.error) throw result.error; document.getElementById('companyMessageBody').value = ''; status.textContent = 'Message envoyé. Vous pouvez suivre la réponse dans votre messagerie.'; }
    catch (error) { console.error('WorkWay messaging:',error); status.textContent = 'Échec de l’envoi. Vérifiez votre connexion puis réessayez.'; }
    finally { if (button.isConnected) button.disabled = false; }
  });
}

async function openCompanyInbox() {
  const viewer = await currentUser(); if (!viewer) return renderAuth('login');
  const result = await supabase.from('company_messages').select('id,sender_id,recipient_id,body,created_at,read_at').order('created_at',{ascending:false}).limit(200);
  if (result.error) return alert('Impossible de charger les messages: ' + result.error.message);
  const latest = new Map(); (result.data || []).forEach(function(m) { const peer = m.sender_id === viewer.id ? m.recipient_id : m.sender_id; if (!latest.has(peer)) latest.set(peer,m); });
  const rows = Array.from(latest.entries()).map(function(pair) { const peer = pair[0], m = pair[1]; const preview = m.body.length > 140 ? m.body.slice(0,140) + '…' : m.body; return '<button type="button" class="similar-job" onclick="openCompanyThread(' + JSON.stringify(peer) + ')"><strong>Conversation · ' + esc(peer.slice(0,8)) + '</strong><span>' + esc(preview) + '</span><small>' + esc(new Date(m.created_at).toLocaleString()) + '</small></button>'; }).join('');
  const container = $('jobs'); if (!container) return;
  container.innerHTML = '<section class="company-page"><h2>✉️ Messagerie professionnelle</h2><p class="small-note">Échangez directement avec les entreprises et les candidats.</p><div class="similar-jobs">' + (rows || '<p class="small-note">Aucun message pour le moment. Ouvrez le profil d’une entreprise pour la contacter.</p>') + '</div><button type="button" class="back-button" onclick="resetView()">Retour aux offres</button></section>';
  $('offres').scrollIntoView({behavior:'smooth'});
}

async function openCompanyThread(peerId) {
  const viewer = await currentUser(); if (!viewer) return renderAuth('login');
  if (typeof peerId !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(peerId) || peerId === viewer.id) return;
  const conversationFilter = 'and(sender_id.eq.' + viewer.id + ',recipient_id.eq.' + peerId + '),and(sender_id.eq.' + peerId + ',recipient_id.eq.' + viewer.id + ')';
  const result = await supabase.from('company_messages').select('id,sender_id,recipient_id,body,created_at,read_at').or(conversationFilter).order('created_at',{ascending:true}).limit(500);
  if (result.error) return alert('Impossible de charger la conversation: ' + result.error.message);
  const thread = result.data || [];
  const unread = thread.filter(function(m) { return m.sender_id === peerId && m.recipient_id === viewer.id && !m.read_at; });
  if (unread.length) {
    const marked = await supabase.from('company_messages').update({read_at:new Date().toISOString()}).eq('sender_id',peerId).eq('recipient_id',viewer.id).is('read_at',null);
    if (marked.error) console.warn('WorkWay: impossible de marquer les messages comme lus.', marked.error);
  }
  const bubbles = thread.map(function(m) { return '<article class="notification-row"><div><strong>' + (m.sender_id === viewer.id ? 'Vous' : 'Contact') + '</strong><p>' + esc(m.body) + '</p><small>' + esc(new Date(m.created_at).toLocaleString()) + '</small></div></article>'; }).join('');
  const container = $('jobs'); if (!container) return;
  container.innerHTML = '<section class="company-page"><h2>Conversation professionnelle</h2><div class="company-thread">' + (bubbles || '<p class="small-note">Commencez la conversation.</p>') + '</div><form id="companyReplyForm" class="application-form"><label for="companyReplyBody">Votre réponse</label><textarea id="companyReplyBody" rows="4" maxlength="4000" required></textarea><button type="submit">Envoyer</button></form><button type="button" class="back-button" onclick="openCompanyInbox()">Toutes les conversations</button></section>';
  document.getElementById('companyReplyForm').addEventListener('submit', async function(event) { event.preventDefault(); const body = document.getElementById('companyReplyBody').value.trim(); const button = event.currentTarget.querySelector('button'); if (!body || body.length > 4000) return; button.disabled = true; const sent = await supabase.from('company_messages').insert({sender_id:viewer.id,recipient_id:peerId,body:body}); if (sent.error) { button.disabled = false; return alert('Message non envoyé: ' + sent.error.message); } await openCompanyThread(peerId); });
  $('offres').scrollIntoView({behavior:'smooth'});
}
async function hasApplied(jobId, userId) {
  const { data, error } = await supabase.from("applications").select("id").eq("user_id", userId).eq("job_id", jobId).maybeSingle();
  // A failed duplicate check must fail closed; never treat a database error as "not applied".
  if (error) throw new Error("Impossible de vérifier votre candidature existante : " + error.message);
  return !!data;
}

async function openApplicationForm(id) {
  const normalizedId = Number(id);
  if (!Number.isSafeInteger(normalizedId) || normalizedId <= 0) {
    alert("Identifiant de l’offre invalide. Réessayez depuis la liste des offres.");
    return;
  }
  try {
    let j = jobs.find(x => Number(x.id) === normalizedId);
    if (!j) {
      const { data, error } = await supabase.from("jobs")
        .select("id,title,country,country_code,city,type,contract,remote_type,salary_min,salary_max,salary_currency,description,requirements,is_active")
        .eq("id", normalizedId).maybeSingle();
      if (error) throw error;
      if (!data) { alert("Cette offre n'est plus disponible."); return; }
      j = data;
    }
    if (j.is_active === false) { alert("Cette offre est actuellement fermée."); return; }

    // Always keep the job list mounted. If the details panel is missing,
    // create it beside the list instead of replacing the list with the application form.
    const jobsContainer = $("jobs");
    if (!jobsContainer) throw new Error("Zone d’affichage des offres introuvable.");
    let target = $("jobDetailsPanel");
    if (!target) {
      target = document.createElement("div");
      target.id = "jobDetailsPanel";
      target.className = "job-details-panel";
      jobsContainer.parentNode.insertBefore(target, jobsContainer);
    }
    target.hidden = false;
    const lang = getLanguage();
    const dict = I18N[lang] || I18N.fr;
    target.innerHTML = `
      <article class="job-card application-card" lang="${lang}" dir="${lang === "ar" ? "rtl" : "ltr"}">
        <span class="eyebrow">CANDIDATURE</span>
        <h2>📩 <span data-i18n="application_title">${esc(dict.application_title)}</span> « ${esc(j.title)} »</h2>
        <p data-i18n="application_intro">${esc(dict.application_intro)}</p>
        <form class="application-form" id="jobApplicationForm">
          <div class="application-profile-status" data-i18n="application_profile">${esc(dict.application_profile)}</div>
          <label><span data-i18n="application_phone">${esc(dict.application_phone)}</span><input id="applicationPhone" type="tel" maxlength="30" placeholder="+213 ..." autocomplete="tel"></label>
          <label><span data-i18n="application_availability">${esc(dict.application_availability)}</span>
            <select id="applicationAvailability" required>
              <option value="" data-i18n="application_choose">${esc(dict.application_choose)}</option>
              <option value="immediate" data-i18n="application_now">${esc(dict.application_now)}</option>
              <option value="two_weeks" data-i18n="application_two_weeks">${esc(dict.application_two_weeks)}</option>
              <option value="one_month" data-i18n="application_one_month">${esc(dict.application_one_month)}</option>
              <option value="to_define" data-i18n="application_to_define">${esc(dict.application_to_define)}</option>
            </select>
          </label>
          <label><span data-i18n="application_letter">${esc(dict.application_letter)}</span>
            <textarea id="coverLetter" rows="7" maxlength="2000" required data-i18n-placeholder="application_letter_hint" placeholder="${esc(dict.application_letter_hint)}"></textarea>
          </label>
          <div class="application-actions">
            <button type="submit" data-i18n="application_send">${esc(dict.application_send)}</button>
            <button type="button" class="back-button" id="returnToJob" data-i18n="application_back">${esc(dict.application_back)}</button>
          </div>
        </form>
      </article>`;
    const form = $("jobApplicationForm");
    if (!form) throw new Error("Le formulaire de candidature n’a pas pu être affiché.");
    if (typeof applyLanguage === "function") applyLanguage(lang);
    $("returnToJob")?.addEventListener("click", () => showJob(normalizedId));
    form.addEventListener("submit", async e => {
      e.preventDefault();
      if (form.dataset.submitting === "true") return;
      form.dataset.submitting = "true";
      const submitButton = form.querySelector('button[type="submit"]');
      if (submitButton) { submitButton.disabled = true; submitButton.textContent = dict.application_sending; }
      try {
        await applyJob(e, normalizedId);
      } catch (error) {
        console.error("WorkWay application submission failed:", error);
        alert("تعذر إكمال التقديم. تحقق من الاتصال ثم أعد المحاولة. " + (error?.message || ""));
      } finally {
        form.dataset.submitting = "false";
        if (submitButton?.isConnected) { submitButton.disabled = false; submitButton.textContent = dict.application_send; }
      }
    });
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (error) {
    console.error("WorkWay openApplicationForm failed:", error);
    alert("تعذر فتح نموذج التقديم: " + (error?.message || "خطأ غير معروف"));
  }
}

async function applyJob(e, id) {
  e.preventDefault();
  const submitButton = e.submitter || e.currentTarget?.querySelector('button[type="submit"]');
  if (submitButton) { submitButton.disabled = true; submitButton.dataset.originalText = submitButton.textContent; submitButton.textContent = getLanguage() === "ar" ? "جارٍ الإرسال…" : getLanguage() === "en" ? "Sending…" : "Envoi en cours…"; }
  try {
  const normalizedJobId = Number(id);
  if (!Number.isSafeInteger(normalizedJobId) || normalizedJobId <= 0) {
    alert(workwayCopy("معرّف الوظيفة غير صالح. أعد اختيار الإعلان من قائمة الوظائف.","Identifiant de l’offre invalide. Sélectionnez à nouveau l’annonce dans la liste.","Invalid job ID. Select the listing again from the jobs list."));
    return;
  }
  id = normalizedJobId;
  const user = await currentUser();
  if (!user) { openAccount("login"); return; }
  const {data:job,error:jobError} = await supabase.from("jobs").select("id,title,is_active,employer_id").eq("id",id).maybeSingle();
  if (jobError || !job) { alert(workwayCopy("هذا الإعلان لم يعد متاحاً.","Cette offre n’est plus disponible.","This listing is no longer available.")); return; }
  if (job.is_active === false) { alert(workwayCopy("هذا الإعلان مغلق حالياً ولا يمكن إرسال طلب توظيف.","Cette offre est actuellement fermée. Vous ne pouvez plus envoyer de candidature.","This listing is currently closed and cannot accept applications.")); return; }
  // Re-check employer eligibility at submission time; never trust only the visible button.
  if (!job.employer_id) {
    alert(getLanguage() === "ar" ? "لا يمكن التقديم: هذا الإعلان غير مرتبط بصاحب عمل موثّق." : getLanguage() === "en" ? "You cannot apply: this listing is not linked to a verified employer." : "Candidature impossible : cette annonce n’est pas liée à un employeur vérifié.");
    return;
  }
  const {data:employerResult,error:employerError} = await supabase.rpc("get_company_public_profile", {company_user_id: job.employer_id});
  const employer = Array.isArray(employerResult) ? employerResult[0] : employerResult;
  if (employerError || !employer?.company_name) {
    alert(getLanguage() === "ar" ? "تعذر التحقق من الشركة. لم يتم إرسال الطلب." : getLanguage() === "en" ? "The employer could not be verified. Your application was not sent." : "L’employeur n’a pas pu être vérifié. Votre candidature n’a pas été envoyée.");
    return;
  }
  if (await hasApplied(id, user.id)) { alert(workwayCopy("سبق أن تقدمت إلى هذه الوظيفة.","Vous avez déjà postulé à cette offre.","You have already applied for this job.")); return; }
  const cover_letter = $("coverLetter").value.trim();
  const availability = $("applicationAvailability").value;
  const phone = $("applicationPhone").value.trim();
  if (!cover_letter || !availability) return alert(workwayCopy("أكمل رسالة التحفيز وحدد موعد توفرك.","Veuillez compléter la lettre de motivation et votre disponibilité.","Complete your cover letter and select your availability."));
  if (cover_letter.length < 30) return alert(workwayCopy("يجب ألا تقل رسالة التحفيز عن 30 حرفاً.","Votre lettre de motivation doit contenir au moins 30 caractères.","Your cover letter must contain at least 30 characters."));
  const { data: profile, error: profileError } = await supabase.from("profiles").select("full_name,phone,headline,bio,skills,languages,experience,education,cv_path,role,is_admin").eq("id", user.id).maybeSingle();
  if (profileError) return alert(workwayCopy("تعذر تحميل ملفك الشخصي: ","Impossible de charger votre profil : ","Could not load your profile: ") + profileError.message);
  if (!profile?.cv_path) return alert(workwayCopy("أضف سيرتك الذاتية في حسابك قبل إرسال طلب التوظيف.","Ajoutez votre CV dans votre espace candidat avant d’envoyer une candidature.","Add your CV to your candidate account before applying."));
  const cvName = profile.cv_path.split("/").pop().replace(/^[0-9a-f-]+-/i, "") || "CV";
  // Use a cryptographically secure token; do not create a predictable CV copy name.
  let applicationToken;
  try {
    if (typeof crypto === "undefined" || typeof crypto.randomUUID !== "function") throw new Error("Secure random UUID unavailable");
    applicationToken = crypto.randomUUID();
  } catch (tokenError) {
    console.warn("WorkWay: secure application token generation failed.", tokenError);
    alert(workwayCopy("متصفحك لا يدعم تأمين هذا الطلب. استخدم متصفحاً حديثاً.","Votre navigateur ne permet pas de sécuriser cette candidature. Essayez avec un navigateur récent.","Your browser cannot secure this application. Please use a recent browser."));
    return;
  }
  const applicationCvPath = "applications/" + user.id + "/" + applicationToken + "-" + cvName;
  const { error: copyError } = await supabase.storage.from("cvs").copy(profile.cv_path, applicationCvPath);
  if (copyError) return alert(workwayCopy("تعذر تجهيز نسخة السيرة الذاتية لهذا الطلب: ","Impossible de préparer la copie du CV pour cette candidature : ","Could not prepare the CV copy for this application: ") + copyError.message);
  const profile_snapshot = {
    full_name: profile.full_name || user.user_metadata?.full_name || "",
    phone: phone || profile.phone || "", headline: profile.headline || "", bio: profile.bio || "",
    skills: profile.skills || [], languages: profile.languages || [], experience: profile.experience || "",
    education: profile.education || "", cv_name: cvName
  };
  const { error } = await supabase.from("applications").insert({user_id:user.id,job_id:id,cover_letter,availability,phone:phone || profile.phone || "",profile_snapshot,cv_path:applicationCvPath,cv_name:cvName});
  if (error) {
    const { error: cleanupError } = await supabase.storage.from("cvs").remove([applicationCvPath]);
    if (cleanupError) console.warn("WorkWay: orphan CV copy cleanup failed.", cleanupError);
    if (error.code === "23505") alert(workwayCopy("سبق أن تقدمت إلى هذه الوظيفة.","Vous avez déjà postulé à cette offre.","You have already applied for this job.")); else alert(workwayCopy("تعذر حفظ طلب التوظيف: ","Impossible d’enregistrer la candidature : ","Could not save the application: ") + error.message);
    return;
  }
  showNotification(workwayCopy("تم إرسال طلب التوظيف بنجاح.","Votre candidature a été envoyée avec succès.","Your application was submitted successfully."), "success");
  await renderDashboard();
  $("compte").scrollIntoView({behavior:"smooth"});
  } catch (error) {
    console.error("WorkWay application submission failed:", error);
    const message = getLanguage() === "ar"
      ? "تعذر إكمال طلب التوظيف بسبب مشكلة في الاتصال أو قاعدة البيانات. لم نؤكد إرسال الطلب؛ تحقق من لوحة حسابك قبل إعادة المحاولة."
      : getLanguage() === "en"
      ? "The application could not be completed because of a network or database error. Submission is not confirmed; check your dashboard before trying again."
      : "La candidature n’a pas pu être finalisée à cause d’un problème réseau ou de base de données. L’envoi n’est pas confirmé ; vérifiez votre tableau de bord avant de réessayer.";
    alert(message);
  } finally {
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = submitButton.dataset.originalText || (getLanguage() === "ar" ? "إرسال طلب التوظيف 🚀" : getLanguage() === "en" ? "Send my application 🚀" : "Envoyer ma candidature 🚀");
      delete submitButton.dataset.originalText;
    }
  }
}
function openAccount(mode="register") {
  // Afficher immédiatement l'espace compte : ne pas bloquer l'interface
  // en attendant la réponse réseau de Supabase.
  renderAuth(mode);
  $("compte").scrollIntoView({behavior:"smooth"});
  currentUser().then(user => {
    if (user) renderDashboard();
  });
}

function renderPasswordRecovery() {
  $("account").innerHTML = `
    <div class="account-card">
      <span class="eyebrow">${workwayCopy("مساحة المرشح","ESPACE CANDIDAT","CANDIDATE AREA")}</span>
      <h2>🔁 Réinitialiser le mot de passe</h2>
      <p>Choisissez un nouveau mot de passe pour votre compte.</p>
      <form class="application-form" id="recoveryForm">
        <input id="recoveryPassword" type="password" placeholder="Nouveau mot de passe" minlength="6" required>
        <button type="submit">Enregistrer le nouveau mot de passe</button>
      </form>
      <button class="link-button" onclick="renderAuth('login')">← Retour à la connexion</button>
    </div>`;
  $("recoveryForm").addEventListener("submit", async e => {
    e.preventDefault();
    const password = $("recoveryPassword").value;
    if (password.length < 6) return alert("Le mot de passe doit contenir au moins 6 caractères.");
    const button = $("recoveryForm")?.querySelector('button[type="submit"]');
    if (button) { button.disabled = true; button.textContent = "Mise à jour…"; }
    try {
      const {error} = await supabase.auth.updateUser({password});
      if (error) return alert(friendlyAuthError(error));
      await supabase.auth.signOut();
      renderAuth("login", "Mot de passe mis à jour. Vous pouvez vous reconnecter.");
    } catch (error) {
      alert(friendlyAuthError(error));
    } finally {
      const currentButton = $("recoveryForm")?.querySelector('button[type="submit"]');
      if (currentButton) { currentButton.disabled = false; currentButton.textContent = "Enregistrer le nouveau mot de passe"; }
    }
  });
}
function handleAuthRedirectError() {
  // Supabase may return authentication errors in the URL fragment or query string.
  // URLSearchParams already decodes parameter values; decoding again can throw.
  const hash = window.location.hash.startsWith("#") ? window.location.hash.slice(1) : "";
  const fragmentParams = new URLSearchParams(hash);
  const queryParams = new URLSearchParams(window.location.search);
  const error = fragmentParams.get("error") || queryParams.get("error");
  if (!error) return false;
  const code = fragmentParams.get("error_code") || queryParams.get("error_code");
  const description = fragmentParams.get("error_description") || queryParams.get("error_description");
  const normalizedDescription = String(description || "").replace(/\\+/g, " ").trim();
  const message = code === "otp_expired"
    ? "Le lien de confirmation a expiré ou a déjà été utilisé. Demandez un nouveau lien."
    : code === "access_denied"
      ? "Le lien d’authentification a été refusé ou a expiré. Demandez un nouveau lien puis réessayez."
      : normalizedDescription || "Le lien d’authentification n’est plus valide. Réessayez.";
  renderAuth("login", message);
  return true;
}

async function forgotPassword() {
  const email = (window.prompt("Adresse e-mail du compte :") || "").trim().toLowerCase();
  if (!email) return;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return alert("Cette adresse e-mail semble incomplète. Vérifiez-la puis réessayez.");
  }
  const redirectTo = window.location.origin + window.location.pathname;
  try {
    const {error} = await supabase.auth.resetPasswordForEmail(email, {redirectTo});
    if (error) return alert(friendlyAuthError(error));
    renderAuth("login", "Si cette adresse correspond à un compte, un lien de réinitialisation a été demandé. Vérifiez aussi les courriers indésirables.");
  } catch (error) {
    alert(friendlyAuthError(error));
  }
}

function renderAuth(mode="register", message="") {
  $("account").innerHTML = `
    <div class="account-card">
      <span class="eyebrow">${workwayCopy("مساحة المرشح","ESPACE CANDIDAT","CANDIDATE AREA")}</span>
      <h2>${mode === "login" ? workwayCopy("🔐 تسجيل الدخول","🔐 Connexion","🔐 Sign in") : workwayCopy("👤 إنشاء حساب","👤 Créer mon compte","👤 Create account")}</h2>
      <p>${mode === "login" ? workwayCopy("سجّل الدخول لإدارة ملفك وطلبات التوظيف.","Connectez-vous pour gérer votre profil et vos candidatures.","Sign in to manage your profile and applications.") : workwayCopy("أنشئ ملفاً للتقديم إلى الوظائف وحفظ سيرتك الذاتية.","Créez un profil pour postuler et enregistrer votre CV.","Create a profile to apply for jobs and save your CV.")}</p>
      <p id="authMessage" class="auth-error" hidden></p>
      ${message ? `<p class="success-note">${esc(message)}</p>` : ""}
      <form class="application-form" id="authForm">
        <input id="authName" type="text" placeholder="${workwayCopy("الاسم الكامل","Nom complet","Full name")}" ${mode === "login" ? 'style="display:none"' : "required"}>
        <input id="authEmail" type="email" placeholder="${workwayCopy("البريد الإلكتروني","Adresse e-mail","Email address")}" required>
        <input id="authPassword" type="password" placeholder="${workwayCopy("كلمة المرور","Mot de passe","Password")}" minlength="6" required>
        <button type="submit">${mode === "login" ? workwayCopy("دخول","Se connecter","Sign in") : workwayCopy("إنشاء حساب","Créer mon compte","Create account")}</button>
      </form>
      <button class="link-button" onclick="renderAuth('${mode === "login" ? "register" : "login"}')">${mode === "login" ? workwayCopy("إنشاء حساب","Créer un compte","Create an account") : workwayCopy("لدي حساب بالفعل","J’ai déjà un compte","I already have an account")}</button>
      <p class="demo-note">${workwayCopy("حسابك محمي بواسطة Supabase Auth. يمكنك الوصول إلى بياناتك من أجهزتك المختلفة.","Compte sécurisé par Supabase Auth. Vos données sont accessibles depuis vos différents appareils.","Your account is secured by Supabase Auth. Access your data across your devices.")}</p>
    </div>`;
  const authForm = $("authForm");
  if (authForm) {
    authForm.noValidate = true;
    const submitAuth = async event => {
      if (event) event.preventDefault();
      const submitButton = authForm.querySelector('button[type="submit"]');
      if (submitButton?.disabled) return;
      if (mode === "login") await login(event || { preventDefault() {} });
      else await register(event || { preventDefault() {} });
    };
    // Use the native submit event for touch, keyboard Enter, and assistive technology.
    // A submit button already fires this event when tapped; a second click handler would
    // risk sending the same authentication request twice.
    authForm.addEventListener("submit", submitAuth);
  }
  if (mode === "login") {
    const forgot = document.createElement("button");
    forgot.type = "button";
    forgot.className = "link-button";
    forgot.textContent = workwayCopy("هل نسيت كلمة المرور؟","Mot de passe oublié ?","Forgot password?");
    forgot.addEventListener("click", forgotPassword);
    $("authForm").after(forgot);
    // Keep the confirmation resend action visible even before a failed login.
    showResendConfirmation("");
  }
}

function authMessage(message, type="error") {
  const box = document.getElementById("authMessage");
  if (!box) return;
  box.className = type === "error" ? "auth-error" : "success-note";
  box.textContent = message;
  box.hidden = !message;
}
function friendlyAuthError(error) {
  const message = String(error?.message || "");
  const lower = message.toLowerCase();
  if (lower.includes("invalid login credentials")) return workwayCopy("البريد الإلكتروني أو كلمة المرور غير صحيحة.","E-mail ou mot de passe incorrect.","Incorrect email or password.");
  if (lower.includes("email not confirmed")) return workwayCopy("لم يتم تأكيد بريدك الإلكتروني بعد.","Votre e-mail n’est pas encore confirmé.","Your email has not been confirmed yet.");
  if (lower.includes("email address not authorized") || lower.includes("email not authorized")) return "Le service e-mail de test de Supabase peut refuser les adresses qui ne font pas partie de l’équipe. Pour envoyer des confirmations à tous les utilisateurs, configurez un serveur SMTP personnalisé dans les paramètres Auth de Supabase.";
  if (lower.includes("user already registered")) return workwayCopy("يوجد حساب بهذا البريد. اختر تسجيل الدخول.","Un compte existe déjà avec cet e-mail. Utilisez « Se connecter ».","An account already exists for this email. Choose Sign in.");
  if ((lower.includes("email address") && lower.includes("invalid")) || String(error?.code || "").toLowerCase() === "email_address_invalid") return "Supabase a refusé cette adresse. Gmail est normalement accepté : vérifiez les espaces et les fautes de frappe. Si le refus continue, consultez les journaux Auth du projet Supabase pour voir la cause exacte (format, domaine de test ou réglage du fournisseur).";
  if (lower.includes("rate limit")) return workwayCopy("محاولات كثيرة. انتظر بضع دقائق ثم أعد المحاولة.","Trop de tentatives. Attendez quelques minutes puis réessayez.","Too many attempts. Wait a few minutes and try again.");
  if (lower.includes("network") || lower.includes("fetch")) return workwayCopy("تعذر الاتصال بالإنترنت. تحقق من الشبكة ثم أعد المحاولة.","Connexion réseau impossible. Vérifiez Internet puis réessayez.","Network connection failed. Check your internet and try again.");
  return message || workwayCopy("حدث خطأ أثناء تسجيل الدخول. حاول مجدداً.","Une erreur d’authentification est survenue.","An authentication error occurred. Please try again.");
}
async function resendConfirmation(email) {
  const value = String(email || "").trim().toLowerCase();
  if (!value) return authMessage(workwayCopy("أدخل بريدك الإلكتروني لاستلام رابط التأكيد.","Saisissez votre adresse e-mail pour recevoir le lien de confirmation.","Enter your email address to receive the confirmation link."));
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return authMessage(workwayCopy("يبدو أن البريد الإلكتروني غير مكتمل. تحقق من العنوان والنطاق.","Cette adresse e-mail semble incomplète. Vérifiez la partie avant et après @, puis le domaine (ex. exemple@gmail.com).","This email address looks incomplete. Check the address and domain."));
  }
  const button = document.getElementById("resendConfirmation");
  if (button) { button.disabled = true; button.textContent = workwayCopy("جارٍ الإرسال…","Envoi en cours…","Sending…"); }
  try {
    const { error } = await supabase.auth.resend({ type: "signup", email: value });
    if (error) return authMessage(friendlyAuthError(error));
    authMessage(workwayCopy("قبل Supabase طلب إعادة الإرسال، لكن وصول الرسالة غير مضمون. تحقق من البريد غير المرغوب فيه وإعداد SMTP.","Supabase a accepté la demande de renvoi, mais cela ne garantit pas la livraison. Vérifiez aussi le dossier spam. Si aucun e-mail n’arrive, le SMTP du projet doit être configuré.","Supabase accepted the resend request, but delivery is not guaranteed. Check spam and the project's SMTP setup."), "success");
  } catch (error) {
    authMessage(friendlyAuthError(error));
  } finally {
    if (button) { button.disabled = false; button.textContent = workwayCopy("📩 إعادة إرسال رسالة التأكيد","📩 Renvoyer l’e-mail de confirmation","📩 Resend confirmation email"); }
  }
}
function showResendConfirmation(email) {
  const form = $("authForm");
  if (!form) return;
  const old = document.getElementById("resendConfirmation");
  if (old) old.remove();
  const button = document.createElement("button");
  button.id = "resendConfirmation";
  button.type = "button";
  button.className = "link-button";
  button.textContent = "📩 Renvoyer l’e-mail de confirmation";
  button.addEventListener("click", () => {
    const currentEmail = document.getElementById("authEmail")?.value.trim() || email || "";
    resendConfirmation(currentEmail);
  });
  form.after(button);
}
async function register(e) {
  e.preventDefault();
  authMessage("");
  const name = $("authName")?.value.trim() || "";
  const email = $("authEmail")?.value.trim().toLowerCase() || "";
  const password = $("authPassword")?.value || "";
  if (!name) return authMessage(workwayCopy("أدخل اسمك الكامل.","Veuillez saisir votre nom complet.","Enter your full name."));
  if (!email) return authMessage(workwayCopy("أدخل بريدك الإلكتروني.","Veuillez saisir votre adresse e-mail.","Enter your email address."));
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return authMessage(workwayCopy("صيغة البريد الإلكتروني غير صحيحة. تحقق منه.","L’adresse e-mail semble incorrecte. Vérifiez-la (ex. exemple@gmail.com).","The email address looks invalid. Please check it."));
  if (password.length < 6) return authMessage(workwayCopy("يجب أن تتكون كلمة المرور من 6 أحرف على الأقل.","Le mot de passe doit contenir au moins 6 caractères.","Password must contain at least 6 characters."));
  const button = $("authForm")?.querySelector('button[type="submit"], button[type="button"]');
  if (button) { button.disabled = true; button.textContent = workwayCopy("جارٍ إنشاء الحساب…","Création du compte…","Creating account…"); }
  try {
    if (!supabase) await loadSupabaseClient();
    if (!supabase) throw new Error(workwayCopy("خدمة الحساب غير متاحة. تحقق من الاتصال ثم أعد المحاولة.","Service de compte indisponible. Vérifiez la connexion puis réessayez.","Account service is unavailable. Check your connection and try again."));
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: name }, emailRedirectTo: window.location.origin + window.location.pathname }
    });
    if (error) return authMessage(friendlyAuthError(error));
    if (data?.session) return await renderDashboard();
    // Supabase may return an empty identities array when this email already has an account.
    // Guide the user to login/resend confirmation instead of implying a new account was created.
    if (data?.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
      renderAuth("login", "قد يكون هذا البريد مرتبطًا بحساب موجود مسبقًا. جرّب تسجيل الدخول، أو أعد إرسال رسالة التأكيد إذا لم تؤكد بريدك.");
      $("authEmail").value = email;
      showResendConfirmation(email);
      return;
    }
    renderAuth("login", "تم استلام طلب التسجيل. افحص بريدك ومجلد الرسائل غير المرغوب فيها لتأكيد الحساب. إذا لم تصل الرسالة، استخدم «إعادة إرسال رسالة التأكيد».");
    $("authEmail").value = email;
    showResendConfirmation(email);
  } catch (error) {
    authMessage(friendlyAuthError(error));
  } finally {
    // Do not modify a new login form rendered after signup succeeds.
    if (button?.isConnected) {
      button.disabled = false;
      button.textContent = workwayCopy("إنشاء حساب","Créer mon compte","Create account");
    }
  }
}
async function login(e) {
  e.preventDefault();
  authMessage("");
  const email = $("authEmail")?.value.trim().toLowerCase() || "";
  const password = $("authPassword")?.value || "";
  if (!email) return authMessage(workwayCopy("أدخل بريدك الإلكتروني.","Veuillez saisir votre adresse e-mail.","Enter your email address."));
  if (!password) return authMessage(workwayCopy("أدخل كلمة المرور.","Veuillez saisir votre mot de passe.","Enter your password."));
  const button = $("authForm")?.querySelector('button[type="submit"], button[type="button"]');
  if (button) { button.disabled = true; button.textContent = workwayCopy("جارٍ تسجيل الدخول…","Connexion…","Signing in…"); }
  try {
    if (!supabase) await loadSupabaseClient();
    if (!supabase) throw new Error("Service de compte indisponible. Vérifiez la connexion puis réessayez.");
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      authMessage(friendlyAuthError(error));
      if (String(error?.message || "").toLowerCase().includes("email not confirmed")) showResendConfirmation(email);
      return;
    }
    if (!data?.user) return authMessage(workwayCopy("لم يتم تأكيد تسجيل الدخول. أعد المحاولة.","Connexion non confirmée. Réessayez.","Sign-in was not confirmed. Please try again."));
    await renderDashboard();
  } catch (error) {
    authMessage(friendlyAuthError(error));
  } finally {
    // Restore only the button that initiated this request; the dashboard may replace the form.
    if (button?.isConnected) {
      button.disabled = false;
      button.textContent = workwayCopy("دخول","Se connecter","Sign in");
    }
  }
}

function getProfileCompletion(profile, fallbackName="") {
  const fields = [
    fallbackName || profile?.full_name,
    profile?.phone,
    profile?.headline,
    profile?.bio,
    profile?.skills?.length,
    profile?.languages?.length,
    profile?.experience,
    profile?.education,
    profile?.cv_path
  ];
  return Math.round(fields.filter(Boolean).length / fields.length * 100);
}

function csvValues(value) {
  return value.split(",").map(x => x.trim()).filter(Boolean).slice(0, 12);
}

async function saveCandidateProfile(e) {
  e.preventDefault();
  const user = await currentUser();
  if (!user) return renderAuth("login");
  const payload = {
    full_name: $("profileName").value.trim(),
    phone: $("profilePhone").value.trim(),
    headline: $("profileHeadline").value.trim(),
    bio: $("profileBio").value.trim(),
    skills: csvValues($("profileSkills").value),
    languages: csvValues($("profileLanguages").value),
    experience: $("profileExperience").value.trim(),
    education: $("profileEducation").value.trim(),
    updated_at: new Date().toISOString()
  };
  if (!payload.full_name) {
    return alert(workwayCopy("أدخل اسمك الكامل.","Veuillez saisir votre nom.","Please enter your full name."));
  }
  // Create the profile row when an account exists but its profile row does not.
  // The primary key is the authenticated user's id; existing profiles are updated.
  const { data: savedProfile, error } = await supabase
    .from("profiles")
    .upsert({ ...payload, id: user.id }, { onConflict: "id" })
    .select("id")
    .maybeSingle();
  if (error) {
    return alert(workwayCopy(
      "تعذر حفظ الملف الشخصي: ",
      "Impossible d’enregistrer le profil : ",
      "Could not save the profile: "
    ) + error.message);
  }
  // PostgREST UPDATE may succeed with zero affected rows under RLS.
  // Never tell the user the profile was saved unless a row was actually returned.
  if (!savedProfile?.id) {
    return alert(workwayCopy(
      "لم يُحفظ الملف: لم يُعثر على ملف مرتبط بهذا الحساب. حسابك ما زال نشطاً. تواصل مع الدعم إذا استمرت المشكلة.",
      "Le profil n’a pas été enregistré : aucun profil associé à ce compte n’a été trouvé. Votre compte reste actif. Contactez le support si le problème persiste.",
      "The profile was not saved: no profile linked to this account was returned. Your account remains active. Contact support if the problem persists."
    ));
  }
  const { error: authError } = await supabase.auth.updateUser({data:{full_name:payload.full_name}});
  if (authError) {
    return alert(workwayCopy(
      "تم حفظ الملف، لكن تعذرت مزامنة اسم الحساب: ",
      "Profil enregistré, mais le compte n'a pas pu être synchronisé : ",
      "Profile saved, but the account name could not be synchronized: "
    ) + authError.message);
  }
  showNotification(workwayCopy("تم حفظ الملف المهني بنجاح.","Profil professionnel enregistré.","Professional profile saved successfully."), "success");
  await renderDashboard();
}

function optimizeCandidateProfile() {
  const headline = $("profileHeadline");
  const bio = $("profileBio");
  const skills = $("profileSkills");
  const languages = $("profileLanguages");
  const experience = $("profileExperience");
  const education = $("profileEducation");
  const normalize = value => String(value || "").trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[.،,;]+/g, " ").replace(/\s+/g, " ").toLowerCase();

  // Correct the known spelling error while preserving other user-entered titles.
  if (headline && (!headline.value.trim() || /^(agent sécurité|cgef de rang|chef de rang)$/i.test(headline.value.trim()))) {
    headline.value = /cgef de rang|chef de rang/i.test(headline.value.trim())
      ? workwayCopy("رئيس صف – خدمة المطاعم","Chef de rang – Service en restauration","Restaurant floor supervisor")
      : workwayCopy("موظف أمن واستقبال","Agent de sécurité et d’accueil","Security and reception officer");
  }
  const normalizedBio = normalize(bio?.value);
  if (bio && ["restaurant accueil presentation service restaurant", "restaurant accueil presentation service"].includes(normalizedBio)) {
    bio.value = workwayCopy("مهني جاد ومتعدد المهارات في قطاع الفنادق والمطاعم، أمتلك خبرة في أقسام فندقية مختلفة، وأسعى للمساهمة في جودة الاستقبال والخدمة والعمل الجماعي.","Professionnel de l’hôtellerie et de la restauration, sérieux et polyvalent, avec une expérience dans différents services hôteliers. Motivé, je souhaite contribuer à la qualité de l’accueil, du service et au bon fonctionnement de l’équipe.","Reliable and versatile hospitality professional with experience across hotel departments, focused on excellent reception, service, and teamwork.");
  } else if (bio && !bio.value.trim()) {
    bio.value = workwayCopy("مهني جاد ومنضبط ومتحمس، مستعد لتوظيف مهاراته ضمن فريق عمل والمساهمة في بيئة منظمة ومرحبة.","Professionnel sérieux, ponctuel et motivé, prêt à mettre ses compétences au service d’une équipe. Je souhaite contribuer à un environnement de travail organisé et accueillant.","Reliable, punctual, and motivated professional ready to contribute skills to a team and support an organized, welcoming workplace.");
  }
  const normalizedExperience = normalize(experience?.value);
  if (experience && ["j'ai 10 travailler en hotel dans tous les services", "j ai 10 travailler en hotel dans tous les services"].includes(normalizedExperience)) {
    experience.value = workwayCopy("10 سنوات من الخبرة في أقسام فندقية مختلفة.","10 ans d’expérience dans différents services hôteliers.","10 years of experience across different hotel departments.");
  }
  const normalizedSkills = normalize(skills?.value);
  if (skills && ["securite accueil informatique"].includes(normalizedSkills)) {
    skills.value = workwayCopy("الأمن، الاستقبال، خدمة العملاء، تعدد المهارات الفندقية، المعلوماتية، العمل الجماعي","Sécurité, accueil, service à la clientèle, polyvalence hôtelière, informatique, travail en équipe","Security, reception, customer service, hotel operations, IT, teamwork");
  } else if (skills && !skills.value.trim()) {
    skills.value = workwayCopy("الأمن، الاستقبال، المراقبة، التواصل، المعلوماتية، العمل الجماعي","Sécurité, accueil, surveillance, communication, informatique, travail en équipe","Security, reception, monitoring, communication, IT, teamwork");
  }
  if (languages && !languages.value.trim()) languages.value = workwayCopy("العربية، الفرنسية، الإنجليزية","Arabe, français, anglais","Arabic, French, English");
  if (education && /technicien hôtellerie tourisme/i.test(education.value.trim())) {
    education.value = workwayCopy("تقني في الفندقة والسياحة","Technicien en hôtellerie et tourisme","Hospitality and tourism technician");
  } else if (education && !education.value.trim()) {
    education.value = "Technicien en hôtellerie et tourisme";
  }
  showNotification(workwayCopy("تم تحسين الملف. راجع المعلومات ثم اضغط على «حفظ ملفي».","Profil amélioré. Vérifiez les informations puis cliquez sur « Enregistrer mon profil ».","Profile improved. Review the details, then select “Save my profile”."), "success");
  $("profileName")?.focus();
}

async function updateProfileName(e) {
  e.preventDefault();
  const user = await currentUser();
  if (!user) return renderAuth("login");
  const name = $("profileName").value.trim();
  if (!name) return alert(workwayCopy("أدخل اسمك.","Veuillez saisir votre nom.","Enter your name."));
  const { error: profileError } = await supabase.from("profiles").update({full_name:name,updated_at:new Date().toISOString()}).eq("id",user.id);
  if (profileError) return alert(workwayCopy("تعذر تحديث الملف: ","Impossible de mettre à jour le profil : ","Could not update profile: ") + profileError.message);
  const { error: authError } = await supabase.auth.updateUser({data:{full_name:name}});
  if (authError) return alert(workwayCopy("تم حفظ الملف، لكن تعذرت مزامنة بيانات الحساب: ","Profil enregistré, mais les données du compte n'ont pas pu être synchronisées : ","Profile saved, but account data could not be synchronized: ") + authError.message);
  await renderDashboard();
}

function safeHtml(v){return esc(v || "");}
async function saveCompanyProfile(e){
  e.preventDefault(); const user=await currentUser(); if(!user)return renderAuth("login");
  const payload={company_name:$("companyName").value.trim(),company_logo_url:$("companyLogo").value.trim(),company_description:$("companyDescription").value.trim(),company_website:$("companyWebsite").value.trim(),company_phone:$("companyPhone").value.trim(),company_email:$("companyEmail").value.trim(),company_city:$("companyCity").value.trim(),company_country:$("companyCountry").value.trim()};
  const {error}=await supabase.rpc("update_company_profile",{p_company_name:payload.company_name,p_company_logo_url:payload.company_logo_url,p_company_description:payload.company_description,p_company_website:payload.company_website,p_company_phone:payload.company_phone,p_company_email:payload.company_email,p_company_city:payload.company_city,p_company_country:payload.company_country});
  if(error)return alert("Impossible d'enregistrer les informations : "+error.message);
  showNotification("Profil entreprise enregistré.","success"); await renderEmployerDashboard();
}

async function renderEmployerDashboard() {
  const user = await currentUser();
  if (!user) return renderAuth("login");

  const {data:profile, error:profileError} = await supabase.from("profiles").select("role,full_name,company_name,company_logo_url,company_description,company_website,company_phone,company_email,company_city,company_country").eq("id",user.id).maybeSingle();
  if (profileError) return alert("Erreur lors du chargement du profil entreprise : " + profileError.message);
  if (profile?.role !== "employer") return renderDashboard();

  const [{data:ownedJobs,error:jobsError},{data:apps,error:appsError}] = await Promise.all([
    supabase.from("jobs").select("id,title,country,country_code,city,type,contract,remote_type,salary_min,salary_max,salary_currency,description,requirements,created_at,employer_id,is_active").eq("employer_id",user.id).order("created_at",{ascending:false}),
    supabase.from("applications").select("id,created_at,status,cover_letter,availability,phone,profile_snapshot,cv_path,cv_name,jobs!inner(id,title,city,country,employer_id)").eq("jobs.employer_id",user.id).order("created_at",{ascending:false})
  ]);
  if (jobsError) return alert("Impossible de charger vos offres : " + jobsError.message);
  if (appsError) return alert("Impossible de charger les candidatures : " + appsError.message);


  const list = apps || [];
  const jobList = ownedJobs || [];
  const jobStats = jobList.reduce((acc,j) => {
    const items = list.filter(a => a.jobs?.id === j.id);
    acc[j.id] = { total: items.length, pending: items.filter(a => (a.status || "En cours") === "En cours").length, accepted: items.filter(a => a.status === "Acceptée").length, refused: items.filter(a => a.status === "Refusée").length };
    return acc;
  }, {});

  const cards = list.map(a => {
    const current = a.status || "En cours";
    return `<article class="employer-application-card" data-search="${esc([a.profile_snapshot?.full_name,a.profile_snapshot?.headline,a.jobs?.title,a.jobs?.city,a.jobs?.country].filter(Boolean).join(" "))}" data-status="${esc(current)}" data-job-id="${esc(a.jobs?.id || "")}" data-candidate-name="${esc(a.profile_snapshot?.full_name || "")}" data-job-title="${esc(a.jobs?.title || "")}" data-created-at="${esc(a.created_at || "")}" data-phone="${esc(a.phone || "")}" data-availability="${esc(a.availability || "")}">
      <div class="employer-application-head"><div>
        <h3>${esc(a.profile_snapshot?.full_name || "Candidat")}</h3>
        <p>${esc(a.profile_snapshot?.headline || "Profil candidat")} · ${esc(a.jobs?.title || "Offre")}</p>
        <small>📍 ${esc(a.jobs?.city || "")}, ${esc(a.jobs?.country || "")}</small>
      </div>
      <div class="application-status-actions">
        <button type="button" class="${current==="En cours"?"active":""}" onclick="updateApplicationStatus(${a.id},'En cours')">🟡 En cours</button>
        <button type="button" class="${current==="Acceptée"?"active":""}" onclick="updateApplicationStatus(${a.id},'Acceptée')">🟢 Acceptée</button>
        <button type="button" class="${current==="Refusée"?"active":""}" onclick="updateApplicationStatus(${a.id},'Refusée')">🔴 Refusée</button>
      </div></div>
      <div class="employer-application-grid">
        <div><small>${dd.availability}</small><strong>${esc(applicationAvailabilityLabel(a.availability))}</strong></div>
        <div><small>${dd.phoneLabel}</small><strong>${esc(a.phone || "Non précisé")}</strong></div>
        <div><small>${dd.cvLabel}</small>${a.cv_path ? `<button type="button" class="cv-link" onclick="openApplicationCV('${esc(a.cv_path)}')">Ouvrir</button>` : "<strong>Non joint</strong>"}</div>
      </div>
      <details class="employer-details"><summary>Voir le profil et la lettre</summary>
        <p>${esc(a.profile_snapshot?.bio || "")}</p>
        <p><strong>✍️ Lettre</strong><br>${esc(a.cover_letter || "")}</p>
        ${(a.profile_snapshot?.skills || []).length ? `<p><strong>🧰 Compétences</strong><br>${esc(a.profile_snapshot.skills.join(" · "))}</p>` : ""}
      </details>
    </article>`;
  }).join("");

  const jobCards = jobList.map(j => {
    const s = jobStats[j.id] || {total:0,pending:0,accepted:0,refused:0};
    const active = j.is_active !== false;
    return `<article class="employer-job-card ${active ? "" : "job-closed"}" data-job-card-id="${j.id}">
      <div><h3>${esc(j.title)} <span class="job-activity-badge">${active ? "🟢 Active" : "⚪ Fermée"}</span></h3><p>📍 ${esc(j.city)}, ${esc(j.country)} · 💼 ${esc(j.type)} · 🕐 ${esc(j.contract)}</p></div>
      <div class="employer-job-count">${s.total} candidature(s)</div>
      <div class="employer-job-status-summary"><span>🟡 ${s.pending}</span><span>🟢 ${s.accepted}</span><span>🔴 ${s.refused}</span></div>
      <div class="employer-job-actions">
        <button type="button" onclick="focusEmployerApplications(${j.id})">📩 Voir les candidatures</button>
        <button type="button" onclick="toggleEmployerJob(${j.id},${active})">${active ? "⏸️ Fermer l'offre" : "▶️ Réactiver"}</button>
        <button type="button" onclick="editEmployerJob(${j.id})">✏️ Modifier</button>
        <button type="button" class="danger-button" onclick="deleteEmployerJob(${j.id})">🗑️ Supprimer</button>
      </div>
    </article>`;
  }).join("");

  $("account").innerHTML = `
    <div class="account-card dashboard employer-dashboard">
      <div class="dashboard-header">
        <div class="account-identity"><span class="eyebrow">ESPACE ENTREPRISE</span><h2>🏢 ${esc(profile?.full_name || "Entreprise")}</h2><p class="account-email">✉️ ${esc(user.email)}</p></div>
        <div class="account-actions"><button class="refresh-button" onclick="renderEmployerDashboard()">↻ Actualiser</button><button class="danger-button" style="border:1px solid #b42318;color:#b42318;background:#fff" onclick="requestAccountDeletion()">${getLanguage() === "ar" ? "🗑️ حذف الحساب" : getLanguage() === "en" ? "🗑️ Delete account" : "🗑️ Supprimer le compte"}</button><button class="back-button" onclick="logout()">Se déconnecter</button></div>
      </div>
      <div class="dashboard-stats">
        <div class="stat-card"><span>💼</span><strong>${jobList.length}</strong><small>Mes offres</small></div>
        <div class="stat-card employer-inbox-stat"><span>📩</span><strong>${list.length}</strong><small>Candidatures reçues</small>${list.filter(a => (a.status || "En cours") === "En cours").length ? `<em>${list.filter(a => (a.status || "En cours") === "En cours").length} à traiter</em>` : ""}</div>
        <div class="stat-card"><span>🟡</span><strong>${list.filter(a=>(a.status||"En cours")==="En cours").length}</strong><small>${dc.pending}</small></div>
        <div class="stat-card"><span>🟢</span><strong>${list.filter(a=>a.status==="Acceptée").length}</strong><small>${dc.accepted}</small></div>
        <div class="stat-card"><span>🔴</span><strong>${list.filter(a=>a.status==="Refusée").length}</strong><small>Refusées</small></div>
      </div>
      <section class="company-profile-manager">
        <div class="panel-heading"><div><span class="eyebrow">IDENTITÉ ENTREPRISE</span><h3>🏢 Profil de votre entreprise</h3><p class="small-note">Ces informations peuvent être affichées avec vos offres.</p></div></div>
        <form class="company-profile-form" onsubmit="saveCompanyProfile(event)">
          <div class="profile-form-grid">
            <label>Nom de l'entreprise<input id="companyName" value="${safeHtml(profile?.company_name)}" required maxlength="160"></label>
            <label>Logo (URL)<input id="companyLogo" value="${safeHtml(profile?.company_logo_url)}" type="url" maxlength="500"></label>
            <label>Site web<input id="companyWebsite" value="${safeHtml(profile?.company_website)}" type="url" maxlength="200"></label>
            <label>Téléphone<input id="companyPhone" value="${safeHtml(profile?.company_phone)}" maxlength="40"></label>
            <label>Email professionnel<input id="companyEmail" value="${safeHtml(profile?.company_email)}" type="email" maxlength="160"></label>
            <label>Ville<input id="companyCity" value="${safeHtml(profile?.company_city)}" maxlength="80"></label>
            <label>Pays<input id="companyCountry" value="${safeHtml(profile?.company_country)}" maxlength="80"></label>
          </div>
          <label>Présentation<textarea id="companyDescription" rows="4" maxlength="2000">${safeHtml(profile?.company_description)}</textarea></label>
          <button type="submit">💾 Enregistrer le profil entreprise</button>
        </form>
      </section>
      <section class="employer-job-manager">
        <div class="panel-heading"><div><span class="eyebrow">RECRUTEMENT</span><h3>➕ Publier une offre</h3><p class="small-note">Chaque offre est automatiquement rattachée à votre compte entreprise.</p></div></div>
        <form class="employer-job-form" onsubmit="saveEmployerJob(event)">
          <div class="profile-form-grid">
            <label>💼 Intitulé<input id="employerJobTitle" required maxlength="120"></label>
            <label>🌍 Pays<input id="employerJobCountry" required maxlength="80"></label>
            <label>🔤 Code pays<input id="employerJobCountryCode" maxlength="2" placeholder="FR, DE, CA"></label>
            <label>📍 Ville<input id="employerJobCity" required maxlength="80"></label>
            <label>🏷️ Secteur<input id="employerJobType" required maxlength="80" placeholder="Hôtellerie, Logistique..."></label>
            <label>🕐 Contrat<input id="employerJobContract" required maxlength="80" value="Temps plein"></label>
            <label>🌐 Mode de travail<select id="employerJobRemoteType"><option value="onsite">Présentiel</option><option value="hybrid">Hybride</option><option value="remote">À distance</option></select></label>
            <label>💰 Salaire minimum<input id="employerJobSalaryMin" type="number" min="0" step="0.01" placeholder="Ex. 1800"></label>
            <label>💰 Salaire maximum<input id="employerJobSalaryMax" type="number" min="0" step="0.01" placeholder="Ex. 2600"></label>
            <label>💱 Devise<select id="employerJobSalaryCurrency"><option value="">Choisir</option><option>EUR</option><option>USD</option><option>GBP</option><option>CAD</option><option>AUD</option><option>CHF</option><option>AED</option><option>SAR</option><option>QAR</option><option>JPY</option><option>CNY</option><option>SEK</option><option>NOK</option><option>DKK</option><option>PLN</option><option>TRY</option><option>DZD</option></select></label>
          </div>
          <label>📝 Description<textarea id="employerJobDescription" rows="5" required maxlength="3000"></textarea></label>
          <label>✅ Conditions & exigences<textarea id="employerJobRequirements" rows="4" required maxlength="2000"></textarea></label>
          <input type="hidden" id="employerJobId">
          <div class="employer-job-form-actions"><button type="submit">💾 Enregistrer l'offre</button><button type="button" class="back-button" onclick="resetEmployerJobForm()">Réinitialiser</button></div>
        </form>
      </section>
      <section class="employer-job-manager">
        <div class="panel-heading"><div><span class="eyebrow">MES OFFRES</span><h3>📋 Offres publiées</h3></div></div>
        <div class="employer-job-list">${jobCards || '<p class="small-note">Aucune offre publiée pour le moment.</p>'}</div>
      </section>
      <section class="employer-applications">
        <div class="panel-heading"><div><span class="eyebrow">CANDIDATURES</span><h3>📩 Candidatures reçues</h3></div><span class="small-note">${list.length} au total</span></div>
        <div class="employer-filters">
          <input id="employerApplicationSearch" type="search" placeholder="🔎 Rechercher un candidat ou une offre..." oninput="filterEmployerApplications()">
          <select id="employerApplicationStatus" onchange="filterEmployerApplications()">
            <option value="">Tous les statuts</option><option>En cours</option><option>Acceptée</option><option>Refusée</option>
          </select>
          <select id="employerApplicationJob" onchange="filterEmployerApplications()">
            <option value="">Toutes les offres</option>
            ${jobList.map(j=>`<option value="${j.id}">${esc(j.title)}</option>`).join("")}
          </select>
          <select id="employerApplicationSort" onchange="sortEmployerApplications()">
            <option value="newest">Plus récentes</option><option value="oldest">Plus anciennes</option><option value="name">Nom du candidat</option>
          </select>
          <button type="button" class="secondary-button" onclick="exportEmployerApplicationsCSV()">⬇️ Exporter CSV</button>
          <button type="button" class="secondary-button" onclick="resetEmployerApplicationFilters()">↺ Réinitialiser</button>
        </div>
        <p id="employerApplicationResultCount" class="filter-result-count">${list.length} candidature(s) affichée(s)</p>
        <div id="employerApplicationResults">${cards || '<p class="small-note">Aucune candidature reçue sur vos offres.</p>'}<p id="employerApplicationEmpty" class="filter-empty-state" hidden>Aucun résultat ne correspond aux filtres sélectionnés.</p></div>
      </section>
    </div>`;
}

function sortEmployerApplications() {
  const container = $("employerApplicationResults");
  if (!container) return;
  const cards = [...container.querySelectorAll(".employer-application-card")];
  const mode = $("employerApplicationSort")?.value || "newest";
  cards.sort((a,b) => {
    if (mode === "name") return (a.dataset.candidateName || "").localeCompare(b.dataset.candidateName || "", "fr");
    const da = new Date(a.dataset.createdAt || 0).getTime();
    const db = new Date(b.dataset.createdAt || 0).getTime();
    return mode === "oldest" ? da - db : db - da;
  });
  cards.forEach(card => container.appendChild(card));
  filterEmployerApplications();
}

function focusEmployerApplications(jobId){
  const select = $("employerApplicationJob");
  if (select) { select.value = String(jobId); filterEmployerApplications(); }
  const section = $("employerApplicationResults");
  if (section) section.scrollIntoView({behavior:"smooth", block:"start"});
}

function exportEmployerApplicationsCSV() {
  const cards = [...document.querySelectorAll("#employerApplicationResults .employer-application-card")]
    .filter(card => !card.hidden);
  if (!cards.length) return alert("Aucune candidature à exporter.");

  const rows = cards.map(card => ({
    candidat: card.dataset.candidateName || card.querySelector(".employer-candidate-name")?.textContent?.trim() || "",
    offre: card.dataset.jobTitle || "",
    statut: card.dataset.status || "En cours",
    date: card.dataset.createdAt || "",
    telephone: card.dataset.phone || "",
    disponibilite: card.dataset.availability || ""
  }));

  const escCsv = value => '"' + String(value ?? "").replace(/"/g, '""') + '"';
  const header = ["Candidat","Offre","Statut","Date","Téléphone","Disponibilité"];
  const csv = "\ufeff" + [header, ...rows.map(r => Object.values(r))]
    .map(row => row.map(escCsv).join(";")).join("\r\n");
  const blob = new Blob([csv], {type:"text/csv;charset=utf-8;"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "candidatures-work-travel.csv";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function resetEmployerApplicationFilters() {
  const search = $("employerApplicationSearch");
  const status = $("employerApplicationStatus");
  const job = $("employerApplicationJob");
  const sort = $("employerApplicationSort");
  if (search) search.value = "";
  if (status) status.value = "";
  if (job) job.value = "";
  if (sort) sort.value = "newest";
  sortEmployerApplications();
}

function filterEmployerApplications() {
  const q = ($("employerApplicationSearch")?.value || "").trim().toLowerCase();
  const status = $("employerApplicationStatus")?.value || "";
  const jobId = $("employerApplicationJob")?.value || "";
  const cards = [...document.querySelectorAll("#employerApplicationResults .employer-application-card")];
  let visible = 0;
  cards.forEach(card => {
    const hay = (card.dataset.search || "").toLowerCase();
    card.hidden = Boolean((q && !hay.includes(q)) || (status && card.dataset.status !== status) || (jobId && card.dataset.jobId !== jobId));
    if (!card.hidden) visible++;
  });
  const empty = $("employerApplicationEmpty");
  if (empty) empty.hidden = visible !== 0;
  const counter = $("employerApplicationResultCount");
  if (counter) counter.textContent = `${visible} candidature(s) affichée(s) sur ${cards.length}`;
}

async function saveEmployerJob(e) {
  e.preventDefault();
  const user = await currentUser();
  if (!user) return renderAuth("login");
  const id = $("employerJobId").value;
  const salaryMinRaw = $("employerJobSalaryMin")?.value.trim() || "";
  const salaryMaxRaw = $("employerJobSalaryMax")?.value.trim() || "";
  const payload = {
    title: $("employerJobTitle").value.trim(),
    country: $("employerJobCountry").value.trim(),
    country_code: (($("employerJobCountryCode")?.value.trim() || "").toUpperCase() || null),
    city: $("employerJobCity").value.trim(),
    type: $("employerJobType").value.trim(),
    contract: $("employerJobContract").value.trim(),
    remote_type: $("employerJobRemoteType")?.value || "onsite",
    salary_min: salaryMinRaw === "" ? null : Number(salaryMinRaw),
    salary_max: salaryMaxRaw === "" ? null : Number(salaryMaxRaw),
    salary_currency: $("employerJobSalaryCurrency")?.value || null,
    description: $("employerJobDescription").value.trim(),
    requirements: $("employerJobRequirements").value.trim()
  };
  if (!payload.title || !payload.country || !payload.city || !payload.type || !payload.contract || !payload.description || !payload.requirements) return alert("Veuillez compléter les champs obligatoires.");
  if (payload.country_code && !/^[A-Z]{2}$/.test(payload.country_code)) return alert("Le code pays doit contenir 2 lettres, par exemple FR ou CA.");
  if (payload.salary_min !== null && (!Number.isFinite(payload.salary_min) || payload.salary_min < 0)) return alert("Salaire minimum invalide.");
  if (payload.salary_max !== null && (!Number.isFinite(payload.salary_max) || payload.salary_max < 0)) return alert("Salaire maximum invalide.");
  if (payload.salary_min !== null && payload.salary_max !== null && payload.salary_max < payload.salary_min) return alert("Le salaire maximum doit être supérieur ou égal au salaire minimum.");
  if ((payload.salary_min !== null || payload.salary_max !== null) && !payload.salary_currency) return alert("Choisissez la devise du salaire.");
  const query = id
    ? supabase.from("jobs").update(payload).eq("id",id).eq("employer_id",user.id)
    : supabase.from("jobs").insert({...payload,employer_id:user.id});
  const {error} = await query;
  if (error) return alert("Impossible d'enregistrer l'offre : " + error.message);
  showNotification(id ? "Offre mise à jour." : "Offre publiée avec succès.", "success");
  await loadJobs();
  await renderEmployerDashboard();
}

async function editEmployerJob(id) {
  let job = jobs.find(j => Number(j.id) === Number(id));
  if (!job) {
    const user = await currentUser();
    if (!user) return renderAuth("login");
    const {data,error} = await supabase.from("jobs").select("id,title,country,city,type,contract,description,requirements,is_active").eq("id",id).eq("employer_id",user.id).maybeSingle();
    if (error || !data) return alert("Offre introuvable.");
    job = data;
  }
  $("employerJobId").value = job.id;
  $("employerJobTitle").value = job.title || "";
  $("employerJobCountry").value = job.country || "";
  $("employerJobCountryCode").value = job.country_code || "";
  $("employerJobCity").value = job.city || "";
  $("employerJobType").value = job.type || "";
  $("employerJobContract").value = job.contract || "";
  $("employerJobRemoteType").value = job.remote_type || "onsite";
  $("employerJobSalaryMin").value = job.salary_min ?? "";
  $("employerJobSalaryMax").value = job.salary_max ?? "";
  $("employerJobSalaryCurrency").value = job.salary_currency || "";
  $("employerJobDescription").value = job.description || "";
  $("employerJobRequirements").value = job.requirements || "";
  $("employerJobTitle").focus();
}

function resetEmployerJobForm() {
  const form = document.querySelector(".employer-job-form");
  if (form) form.reset();
  if ($("employerJobId")) $("employerJobId").value = "";
  if ($("employerJobContract")) $("employerJobContract").value = "Temps plein";
  if ($("employerJobCountryCode")) $("employerJobCountryCode").value = "";
  if ($("employerJobRemoteType")) $("employerJobRemoteType").value = "onsite";
  if ($("employerJobSalaryMin")) $("employerJobSalaryMin").value = "";
  if ($("employerJobSalaryMax")) $("employerJobSalaryMax").value = "";
  if ($("employerJobSalaryCurrency")) $("employerJobSalaryCurrency").value = "";
}

async function updateApplicationStatus(id, status) {
  const user = await currentUser();
  if (!user) return renderAuth("login");
  const allowed = ["En cours", "Acceptée", "Refusée"];
  if (!allowed.includes(status)) return;

  const {data:app,error:loadError} = await supabase
    .from("applications")
    .select("id,status,jobs!inner(id,title,employer_id)")
    .eq("id",id)
    .eq("jobs.employer_id",user.id)
    .maybeSingle();

  if (loadError || !app) return alert("Candidature introuvable ou accès non autorisé.");
  if ((app.status || "En cours") === status) return;

  const {error} = await supabase
    .from("applications")
    .update({status})
    .eq("id",id);

  if (error) return alert("Impossible de modifier le statut : " + error.message);

  showNotification("Candidature mise à jour : " + status + ".", "success");
  await renderEmployerDashboard();
}

async function toggleEmployerJob(id, active) {
  const user = await currentUser();
  if (!user) return renderAuth("login");
  const message = active ? "Fermer cette offre ? Elle ne sera plus visible aux candidats." : "Réactiver cette offre ?";
  if (!confirm(message)) return;
  const {error} = await supabase.from("jobs").update({is_active: !active}).eq("id",id).eq("employer_id",user.id);
  if (error) return alert("Impossible de modifier le statut de l'offre : " + error.message);
  showNotification(active ? "Offre fermée." : "Offre réactivée.", "success");
  await loadJobs();
  await renderEmployerDashboard();
}

async function deleteEmployerJob(id) {
  const user = await currentUser();
  if (!user) return renderAuth("login");
  const {data:apps} = await supabase.from("applications").select("id").eq("job_id",id);
  if ((apps || []).length) return alert("Cette offre possède des candidatures. Modifiez-la plutôt que de la supprimer.");
  if (!confirm("Supprimer cette offre ?")) return;
  const {error} = await supabase.from("jobs").delete().eq("id",id).eq("employer_id",user.id);
  if (error) return alert("Impossible de supprimer l'offre : " + error.message);
  await loadJobs();
  await renderEmployerDashboard();
}

async function submitEmployerRequest(e) {
  e.preventDefault();
  const lang = getLanguage();
  const copy = {
    ar: {company:"يرجى إدخال اسم الشركة.", pending:"لديك طلب شركة قيد المراجعة بالفعل.", check:"تعذر التحقق من الطلب السابق. حاول مجدداً دون إرسال طلب مكرر.", send:"تعذر إرسال طلب الشركة. حاول مجدداً.", success:"تم إرسال طلب الشركة بنجاح.", network:"حدث خطأ في الاتصال. تحقق من الإنترنت وحاول مجدداً.", sending:"جارٍ الإرسال…"},
    en: {company:"Please enter your company name.", pending:"You already have an employer request under review.", check:"We couldn't verify your previous request. Please retry; no new request was sent.", send:"We couldn't submit the employer request. Please try again.", success:"Employer request sent successfully.", network:"A connection error occurred. Check your internet and try again.", sending:"Sending…"},
    fr: {company:"Veuillez saisir le nom de votre entreprise.", pending:"Une demande entreprise est déjà en cours d'examen.", check:"Impossible de vérifier votre demande précédente. Réessayez ; aucune nouvelle demande n'a été envoyée.", send:"Impossible d'envoyer la demande entreprise. Veuillez réessayer.", success:"Demande entreprise envoyée avec succès.", network:"Une erreur de connexion est survenue. Vérifiez Internet et réessayez.", sending:"Envoi…"}
  }[lang] || {
    company:"Veuillez saisir le nom de votre entreprise.", pending:"Une demande entreprise est déjà en cours d'examen.", check:"Impossible de vérifier votre demande précédente. Réessayez ; aucune nouvelle demande n'a été envoyée.", send:"Impossible d'envoyer la demande entreprise. Veuillez réessayer.", success:"Demande entreprise envoyée avec succès.", network:"Une erreur de connexion est survenue. Vérifiez Internet et réessayez.", sending:"Envoi…"
  };
  const form = e.currentTarget;
  const submitButton = form?.querySelector('button[type="submit"]');
  if (submitButton?.disabled) return;
  if (submitButton) {
    submitButton.disabled = true;
    submitButton.dataset.originalText = submitButton.textContent;
    submitButton.textContent = copy.sending;
  }
  try {
    const user = await currentUser();
    if (!user) return renderAuth("login");
    const company_name = $("employerCompanyName")?.value.trim() || "";
    if (!company_name) return alert(copy.company);
    const {data: pending, error: pendingError} = await supabase
      .from("employer_requests").select("id")
      .eq("user_id", user.id).eq("status", "pending").maybeSingle();
    if (pendingError) {
      console.error("WorkWay: employer request duplicate check failed:", pendingError);
      return alert(copy.check);
    }
    if (pending) return alert(copy.pending);
    const payload = {
      user_id: user.id,
      company_name,
      contact_phone: $("employerContactPhone")?.value.trim() || "",
      website: $("employerWebsite")?.value.trim() || "",
      message: $("employerRequestMessage")?.value.trim() || ""
    };
    const {error} = await supabase.from("employer_requests").insert(payload);
    if (error) {
      console.error("WorkWay: employer request insert failed:", error);
      return alert(copy.send);
    }
    showNotification(copy.success, "success");
    await renderDashboard();
  } catch (error) {
    console.error("WorkWay: employer request submission failed:", error);
    alert(copy.network);
  } finally {
    if (submitButton) {
      submitButton.disabled = false;
      if (submitButton.dataset.originalText) submitButton.textContent = submitButton.dataset.originalText;
    }
  }
}
function showEmployerRequestForm(){
  const box = document.getElementById("employerRequestBox");
  if (!box) return;
  const lang = getLanguage();
  const copy = {
    ar: {eyebrow:"طلب حساب شركة",title:"🏢 طلب حساب صاحب عمل",name:"اسم الشركة",phone:"هاتف مهني",website:"الموقع الإلكتروني",about:"نبذة عن الشركة",send:"📨 إرسال الطلب",cancel:"إلغاء"},
    en: {eyebrow:"EMPLOYER REQUEST",title:"🏢 Request an employer account",name:"Company name",phone:"Business phone",website:"Website",about:"Company introduction",send:"📨 Send request",cancel:"Cancel"},
    fr: {eyebrow:"DEMANDE ENTREPRISE",title:"🏢 Demander un compte recruteur",name:"Nom de l’entreprise",phone:"Téléphone professionnel",website:"Site web",about:"Présentation de l’entreprise",send:"📨 Envoyer la demande",cancel:"Annuler"}
  }[lang] || {
    eyebrow:"DEMANDE ENTREPRISE",title:"🏢 Demander un compte recruteur",name:"Nom de l’entreprise",phone:"Téléphone professionnel",website:"Site web",about:"Présentation de l’entreprise",send:"📨 Envoyer la demande",cancel:"Annuler"
  };
  box.innerHTML = '<span class="eyebrow">' + copy.eyebrow + '</span><h3>' + copy.title + '</h3><form class="employer-request-form" onsubmit="submitEmployerRequest(event)"><label>' + copy.name + '<input id="employerCompanyName" required maxlength="160" autocomplete="organization"></label><label>' + copy.phone + '<input id="employerContactPhone" type="tel" maxlength="40" autocomplete="tel"></label><label>' + copy.website + '<input id="employerWebsite" type="url" maxlength="200" autocomplete="url"></label><label>' + copy.about + '<textarea id="employerRequestMessage" rows="4" maxlength="1500"></textarea></label><div class="employer-request-actions"><button type="submit">' + copy.send + '</button><button type="button" class="back-button" onclick="renderEmployerRequestPanel()">' + copy.cancel + '</button></div></form>';
}
async function renderEmployerRequestPanel(){
  const user=await currentUser(),box=document.getElementById("employerRequestBox");
  if(!user||!box)return;
  const lang=getLanguage();
  const copy={
    ar:{eyebrow:"طلبات الشركات",title:"🏢 هل تمثل شركة؟",intro:"اطلب حساب شركة بعد التحقق من بياناتها لإدارة عروض العمل وطلبات المرشحين.",button:"طلب حساب شركة",pending:"قيد المراجعة",approved:"تمت الموافقة",rejected:"مرفوض",date:"تاريخ الطلب",pendingHelp:"طلبك قيد المراجعة. لا يمكنك نشر عروض حتى اعتماد الشركة.",approvedHelp:"تم اعتماد حساب الشركة. تواصل مع الدعم إذا لم تظهر أدوات النشر.",rejectedHelp:"لم تتم الموافقة على الطلب. يمكنك التواصل مع الدعم لمعرفة التفاصيل.",loadError:"تعذر تحميل حالة طلب الشركة. أعد المحاولة لاحقاً.",refresh:"إعادة المحاولة"},
    en:{eyebrow:"EMPLOYER REQUESTS",title:"🏢 Represent a company?",intro:"Request a company account. Company details must be reviewed before job publishing is enabled.",button:"Request a company account",pending:"Under review",approved:"Approved",rejected:"Declined",date:"Request date",pendingHelp:"Your request is under review. Job publishing stays disabled until approval.",approvedHelp:"Your company account is approved. Contact support if publishing tools are not visible.",rejectedHelp:"The request was not approved. Contact support for more information.",loadError:"We couldn't load your employer request status. Please retry later.",refresh:"Try again"},
    fr:{eyebrow:"DEMANDES ENTREPRISE",title:"🏢 Vous représentez une entreprise ?",intro:"Demandez un compte entreprise. Les informations doivent être vérifiées avant toute publication d'offres.",button:"Demander un compte entreprise",pending:"En cours d'examen",approved:"Approuvée",rejected:"Refusée",date:"Date de la demande",pendingHelp:"Votre demande est en cours d'examen. La publication reste désactivée avant validation.",approvedHelp:"Votre compte entreprise est approuvé. Contactez le support si les outils de publication n'apparaissent pas.",rejectedHelp:"La demande n'a pas été approuvée. Contactez le support pour plus d'informations.",loadError:"Impossible de charger le statut de votre demande entreprise. Réessayez plus tard.",refresh:"Réessayer"}
  }[lang]||{
    eyebrow:"DEMANDES ENTREPRISE",title:"🏢 Vous représentez une entreprise ?",intro:"Demandez un compte entreprise. Les informations doivent être vérifiées avant toute publication d'offres.",button:"Demander un compte entreprise",pending:"En cours d'examen",approved:"Approuvée",rejected:"Refusée",date:"Date de la demande",pendingHelp:"Votre demande est en cours d'examen. La publication reste désactivée avant validation.",approvedHelp:"Votre compte entreprise est approuvé. Contactez le support si les outils de publication n'apparaissent pas.",rejectedHelp:"La demande n'a pas été approuvée. Contactez le support pour plus d'informations.",loadError:"Impossible de charger le statut de votre demande entreprise. Réessayez plus tard.",refresh:"Réessayer"
  };
  const {data:rows,error}=await supabase.from("employer_requests").select("company_name,status,created_at").eq("user_id",user.id).order("created_at",{ascending:false}).limit(1);
  if(error){
    console.error("WorkWay: employer request status lookup failed:",error);
    box.innerHTML='<span class="eyebrow">'+copy.eyebrow+'</span><p role="alert">'+copy.loadError+'</p><button type="button" onclick="renderEmployerRequestPanel()">'+copy.refresh+'</button>';
    return;
  }
  const r=rows&&rows[0];
  if(!r){
    box.innerHTML='<span class="eyebrow">'+copy.eyebrow+'</span><h3>'+copy.title+'</h3><p>'+copy.intro+'</p><button type="button" onclick="showEmployerRequestForm()">'+copy.button+'</button>';
    return;
  }
  const labels={pending:copy.pending,approved:copy.approved,rejected:copy.rejected};
  const help={pending:copy.pendingHelp,approved:copy.approvedHelp,rejected:copy.rejectedHelp};
  const date=new Date(r.created_at);
  const formattedDate=Number.isNaN(date.getTime())?"—":date.toLocaleDateString(lang==="ar"?"ar-DZ":lang==="en"?"en-GB":"fr-FR");
  box.innerHTML='<span class="eyebrow">'+copy.eyebrow+'</span><h3>🏢 '+(labels[r.status]||esc(r.status))+'</h3><p><strong>'+esc(r.company_name)+'</strong></p><p>'+copy.date+': '+formattedDate+'</p><p class="small-note">'+(help[r.status]||copy.pendingHelp)+'</p>';
}
async function renderAdminPanel(){
  const lang = getLanguage();
  const copy = {
    ar: {
      loadError:"تعذر تحميل لوحة الإدارة. تحقق من الاتصال والصلاحيات ثم أعد المحاولة.",
      title:"مركز إدارة WorkWay",welcome:"مرحباً",refresh:"↻ تحديث",logout:"تسجيل الخروج",
      users:"المستخدمون",employers:"الشركات",candidates:"المرشحون",activeJobs:"الوظائف النشطة",
      totalJobs:"إجمالي الوظائف",applications:"طلبات التوظيف",toReview:"قيد المعالجة",
      requests:"طلبات تسجيل الشركات",pending:"قيد المراجعة",approved:"مقبولة",rejected:"مرفوضة",
      noRequests:"لا توجد طلبات شركات حالياً.",phoneMissing:"الهاتف غير متوفر",
      websiteMissing:"الموقع غير متوفر",noMessage:"لا توجد رسالة مرفقة.",
      approve:"✅ موافقة",reject:"❌ رفض",processed:"تمت مراجعة هذا الطلب",
      confirmApprove:"هل تريد الموافقة على تسجيل هذه الشركة؟",
      confirmReject:"هل تريد رفض طلب هذه الشركة؟"
    },
    en: {
      loadError:"The admin dashboard could not be loaded. Check your connection and permissions, then retry.",
      title:"WorkWay control centre",welcome:"Welcome",refresh:"↻ Refresh",logout:"Sign out",
      users:"Users",employers:"Companies",candidates:"Candidates",activeJobs:"Active jobs",
      totalJobs:"Total jobs",applications:"Applications",toReview:"In progress",
      requests:"Company registration requests",pending:"Pending review",approved:"Approved",rejected:"Rejected",
      noRequests:"There are no company requests yet.",phoneMissing:"Phone not provided",
      websiteMissing:"Website not provided",noMessage:"No message provided.",
      approve:"✅ Approve",reject:"❌ Reject",processed:"This request has already been reviewed",
      confirmApprove:"Approve this company registration?",confirmReject:"Reject this company request?"
    },
    fr: {
      loadError:"Impossible de charger le tableau d’administration. Vérifiez la connexion et les droits, puis réessayez.",
      title:"Centre de contrôle WorkWay",welcome:"Bienvenue",refresh:"↻ Actualiser",logout:"Se déconnecter",
      users:"Utilisateurs",employers:"Entreprises",candidates:"Candidats",activeJobs:"Offres actives",
      totalJobs:"Offres au total",applications:"Candidatures",toReview:"En cours",
      requests:"Demandes d’inscription des entreprises",pending:"En attente",approved:"Approuvées",rejected:"Refusées",
      noRequests:"Aucune demande entreprise pour le moment.",phoneMissing:"Téléphone non renseigné",
      websiteMissing:"Site non renseigné",noMessage:"Aucun message.",
      approve:"✅ Approuver",reject:"❌ Refuser",processed:"Cette demande a déjà été traitée",
      confirmApprove:"Approuver l’inscription de cette entreprise ?",confirmReject:"Refuser cette demande entreprise ?"
    }
  }[lang] || {
    loadError:"Impossible de charger le tableau d’administration. Réessayez.",
    title:"Centre de contrôle WorkWay",welcome:"Bienvenue",refresh:"↻ Actualiser",logout:"Se déconnecter",
    users:"Utilisateurs",employers:"Entreprises",candidates:"Candidats",activeJobs:"Offres actives",
    totalJobs:"Offres au total",applications:"Candidatures",toReview:"En cours",
    requests:"Demandes d’inscription des entreprises",pending:"En attente",approved:"Approuvées",rejected:"Refusées",
    noRequests:"Aucune demande entreprise pour le moment.",phoneMissing:"Téléphone non renseigné",
    websiteMissing:"Site non renseigné",noMessage:"Aucun message.",
    approve:"✅ Approuver",reject:"❌ Refuser",processed:"Cette demande a déjà été traitée",
    confirmApprove:"Approuver l’inscription de cette entreprise ?",confirmReject:"Refuser cette demande entreprise ?"
  };
  const user = await currentUser();
  if (!user) return renderAuth("login");
  const {data:profile,error:profileError} = await supabase.from("profiles")
    .select("is_admin,full_name").eq("id",user.id).maybeSingle();
  if (profileError) {
    console.error("WorkWay: admin profile lookup failed:",profileError);
    alert(copy.loadError);
    return renderDashboard();
  }
  if (!profile || !profile.is_admin) return renderDashboard();

  const results = await Promise.all([
    supabase.from("employer_requests").select("id,user_id,company_name,contact_phone,website,message,status,created_at").order("created_at",{ascending:false}),
    supabase.from("profiles").select("id",{count:"exact",head:true}),
    supabase.from("profiles").select("id",{count:"exact",head:true}).eq("role","employer"),
    supabase.from("profiles").select("id",{count:"exact",head:true}).eq("role","candidate"),
    supabase.from("jobs").select("id",{count:"exact",head:true}),
    supabase.from("jobs").select("id",{count:"exact",head:true}).eq("is_active",true),
    supabase.from("applications").select("id",{count:"exact",head:true}),
    supabase.from("applications").select("id",{count:"exact",head:true}).eq("status","En cours")
  ]);
  const failed = results.find(result => result.error);
  if (failed) {
    console.error("WorkWay: admin dashboard query failed:",failed.error);
    alert(copy.loadError);
    return;
  }
  const [requestResult,users,employers,candidates,jobs,activeJobs,applications,pendingApplications] = results;
  const list = requestResult.data || [];
  const pending = list.filter(item => item.status === "pending").length;
  const approved = list.filter(item => item.status === "approved").length;
  const rejected = list.filter(item => item.status === "rejected").length;
  const dateLocale = lang === "ar" ? "ar-DZ" : lang === "en" ? "en-GB" : "fr-FR";
  const cards = list.map(request => {
    const created = new Date(request.created_at);
    const date = Number.isNaN(created.getTime()) ? "—" : created.toLocaleDateString(dateLocale);
    const actions = request.status === "pending"
      ? '<div class="admin-request-actions"><button type="button" onclick="reviewEmployerRequest('+Number(request.id)+',\'approved\')">'+copy.approve+'</button><button type="button" class="danger-button" onclick="reviewEmployerRequest('+Number(request.id)+',\'rejected\')">'+copy.reject+'</button></div>'
      : '<p class="small-note">'+copy.processed+'</p>';
    const statusLabel = request.status === "pending" ? copy.pending : request.status === "approved" ? copy.approved : request.status === "rejected" ? copy.rejected : esc(request.status || "—");
    return '<article class="admin-request-card '+(request.status==="pending"?"admin-request-pending":"")+'"><div class="admin-request-head"><div><span class="eyebrow">#'+Number(request.id)+'</span><h3>'+esc(request.company_name)+'</h3><p>'+esc(request.contact_phone || copy.phoneMissing)+' · '+esc(request.website || copy.websiteMissing)+'</p><small>'+date+'</small></div><span class="status-badge">'+statusLabel+'</span></div><p class="admin-request-message">'+esc(request.message || copy.noMessage)+'</p>'+actions+'</article>';
  }).join("");
  const stat = (icon,value,label,extra="") => '<div class="stat-card"><span>'+icon+'</span><strong>'+Number(value || 0)+'</strong><small>'+label+'</small>'+extra+'</div>';
  $("account").innerHTML = '<div class="account-card dashboard admin-dashboard"><div class="dashboard-header"><div class="account-identity"><span class="eyebrow">ADMINISTRATION</span><h2>🛡️ '+copy.title+'</h2><p class="account-email">'+copy.welcome+' '+esc(profile.full_name || user.email || "")+'</p></div><div class="account-actions"><button type="button" onclick="renderAdminPanel()">'+copy.refresh+'</button><button type="button" class="back-button" onclick="logout()">'+copy.logout+'</button></div></div><div class="dashboard-stats">'+
    stat("👥",users.count,copy.users)+stat("🏢",employers.count,copy.employers)+stat("👤",candidates.count,copy.candidates)+
    stat("💼",activeJobs.count,copy.activeJobs,'<em>'+Number(jobs.count || 0)+' '+copy.totalJobs+'</em>')+
    stat("📩",applications.count,copy.applications,'<em>'+Number(pendingApplications.count || 0)+' '+copy.toReview+'</em>')+
    stat("🟡",pending,copy.pending)+'</div><section class="admin-requests"><div class="panel-heading"><div><span class="eyebrow">REVUE ENTREPRISES</span><h3>'+copy.requests+'</h3><p class="small-note">'+pending+' '+copy.pending+' · '+approved+' '+copy.approved+' · '+rejected+' '+copy.rejected+'</p></div></div>'+(cards || '<p class="small-note">'+copy.noRequests+'</p>')+'</section></div>';
}

async function reviewEmployerRequest(id,status){
  const lang = getLanguage();
  const copy = {
    ar:{approve:"هل تريد الموافقة على تسجيل هذه الشركة؟",reject:"هل تريد رفض طلب هذه الشركة؟",error:"تعذر معالجة الطلب. ربما تمت مراجعته مسبقاً أو لا تملك الصلاحية.",approved:"تم اعتماد الشركة وتفعيل حساب صاحب العمل.",rejected:"تم رفض طلب الشركة."},
    en:{approve:"Approve this company registration?",reject:"Reject this company request?",error:"The request could not be processed. It may already be reviewed or you may lack permission.",approved:"Company approved and employer account activated.",rejected:"Company request rejected."},
    fr:{approve:"Approuver l’inscription de cette entreprise ?",reject:"Refuser cette demande entreprise ?",error:"Impossible de traiter la demande. Elle a peut-être déjà été examinée ou vos droits sont insuffisants.",approved:"Entreprise approuvée et compte recruteur activé.",rejected:"Demande entreprise refusée."}
  }[lang] || {approve:"Approuver cette entreprise ?",reject:"Refuser cette demande ?",error:"Impossible de traiter cette demande.",approved:"Entreprise approuvée.",rejected:"Demande refusée."};
  const requestId = Number(id);
  if (!Number.isSafeInteger(requestId) || requestId <= 0 || !["approved","rejected"].includes(status)) return;
  const user = await currentUser();
  if (!user) return renderAuth("login");
  if (!confirm(status === "approved" ? copy.approve : copy.reject)) return;
  try {
    const {error} = await supabase.rpc("review_employer_request",{request_id:requestId,review_status:status});
    if (error) throw error;
    showNotification(status === "approved" ? copy.approved : copy.rejected,"success");
    await renderAdminPanel();
  } catch (error) {
    console.error("WorkWay: employer review failed:",error);
    alert(copy.error);
  }
}

const DASHBOARD_COPY = {
fr:{title:"TABLEAU DE BORD",hello:"Bonjour",refresh:"↻ Actualiser",logout:"Se déconnecter",space:"Votre espace candidat",intro:"Suivez vos candidatures, préparez votre départ et gardez votre profil prêt pour les prochaines opportunités.",completion:"Profil complété",ready:"Profil prêt pour postuler.",completeHint:"Ajoutez votre nom et votre CV pour compléter votre profil.",notifications:"NOTIFICATIONS",news:"🔔 Nouveautés",none:"Aucune notification.",applications:"Candidatures",pending:"En cours",accepted:"Acceptées",favorites:"Favoris",quick:"⚡ Accès rapide",quickIntro:"Retrouvez vos outils essentiels en un geste.",myProfile:"Mon profil",editProfile:"Modifier mes informations",myApplications:"Mes candidatures",follow:"Suivre mes demandes",travel:"Préparer mon départ",travelHelp:"Documents et voyage",explore:"Explorer les offres",find:"Trouver un nouvel emploi",history:"📋 Mes dernières candidatures",total:"au total",empty:"Aucune candidature pour le moment. Découvrez les offres disponibles."},
en:{title:"DASHBOARD",hello:"Hello",refresh:"↻ Refresh",logout:"Sign out",space:"Your candidate space",intro:"Track your applications, prepare your move and keep your profile ready for new opportunities.",completion:"Profile completed",ready:"Your profile is ready to apply.",completeHint:"Add your name and CV to complete your profile.",notifications:"NOTIFICATIONS",news:"🔔 Updates",none:"No notifications.",applications:"Applications",pending:"In progress",accepted:"Accepted",favorites:"Saved",quick:"⚡ Quick access",quickIntro:"Reach your essential tools in one tap.",myProfile:"My profile",editProfile:"Edit my information",myApplications:"My applications",follow:"Track your requests",travel:"Prepare my move",travelHelp:"Documents and travel",explore:"Explore jobs",find:"Find a new job",history:"📋 Recent applications",total:"total",empty:"No applications yet. Explore available jobs."},
ar:{title:"لوحة التحكم",hello:"مرحباً",refresh:"↻ تحديث",logout:"تسجيل الخروج",space:"مساحة المرشح",intro:"تابع طلبات التوظيف وجهّز سفرك وحافظ على ملفك جاهزاً للفرص الجديدة.",completion:"اكتمال الملف الشخصي",ready:"ملفك جاهز للتقديم.",completeHint:"أضف اسمك وسيرتك الذاتية لإكمال ملفك.",notifications:"الإشعارات",news:"🔔 المستجدات",none:"لا توجد إشعارات.",applications:"طلبات التوظيف",pending:"قيد المعالجة",accepted:"مقبولة",favorites:"المفضلة",quick:"⚡ الوصول السريع",quickIntro:"انتقل إلى أدواتك الأساسية بضغطة واحدة.",myProfile:"ملفي الشخصي",editProfile:"تعديل معلوماتي",myApplications:"طلباتي",follow:"متابعة الطلبات",travel:"تجهيز السفر",travelHelp:"الوثائق والسفر",explore:"استكشف الوظائف",find:"ابحث عن وظيفة جديدة",history:"📋 أحدث طلبات التوظيف",total:"الإجمالي",empty:"لا توجد طلبات بعد. استكشف الوظائف المتاحة."}
};
const DASHBOARD_DETAIL_COPY = {
fr:{statsApplications:"Candidatures",statsPending:"En cours",statsAccepted:"Acceptées",profileSection:"Mon profil",profileHelp:"Complétez votre profil pour mieux présenter votre candidature.",fullName:"Nom complet",phone:"Téléphone",headline:"Titre professionnel",skills:"Compétences",languages:"Langues",experience:"Expérience",education:"Formation",bio:"Présentation",preview:"APERÇU",previewTitle:"👁️ Profil professionnel",previewHelp:"Voici comment votre profil peut être présenté à un recruteur.",cvSection:"Mon CV",cvProfessional:"CV professionnel",activity:"ACTIVITÉ",summary:"📈 Résumé",activityPending:"candidature(s) en cours",activityAccepted:"candidature(s) acceptée(s)",activityRefused:"candidature(s) refusée(s)",sentOn:"📅 Envoyée le",availability:"🕐 Disponibilité",phoneLabel:"📱 Téléphone",cvLabel:"📄 CV",profileSent:"👤 Profil envoyé",coverLetter:"✍️ Lettre de motivation"},
en:{statsApplications:"Applications",statsPending:"In progress",statsAccepted:"Accepted",profileSection:"My profile",profileHelp:"Complete your profile to present your application more effectively.",fullName:"Full name",phone:"Phone",headline:"Professional title",skills:"Skills",languages:"Languages",experience:"Experience",education:"Education",bio:"About me",preview:"PREVIEW",previewTitle:"👁️ Professional profile",previewHelp:"See how your profile may appear to a recruiter.",cvSection:"My CV",cvProfessional:"Professional CV",activity:"ACTIVITY",summary:"📈 Summary",activityPending:"application(s) in progress",activityAccepted:"application(s) accepted",activityRefused:"application(s) declined",sentOn:"📅 Submitted",availability:"🕐 Availability",phoneLabel:"📱 Phone",cvLabel:"📄 CV",profileSent:"👤 Submitted profile",coverLetter:"✍️ Cover letter"},
ar:{statsApplications:"طلبات التوظيف",statsPending:"قيد المعالجة",statsAccepted:"مقبولة",profileSection:"ملفي الشخصي",profileHelp:"أكمل ملفك لتقديم طلبك بصورة أفضل.",fullName:"الاسم الكامل",phone:"الهاتف",headline:"المسمى المهني",skills:"المهارات",languages:"اللغات",experience:"الخبرة",education:"التكوين",bio:"نبذة شخصية",preview:"معاينة",previewTitle:"👁️ الملف المهني",previewHelp:"هكذا يمكن أن يظهر ملفك لمسؤول التوظيف.",cvSection:"سيرتي الذاتية",cvProfessional:"السيرة الذاتية المهنية",activity:"النشاط",summary:"📈 الملخص",activityPending:"طلبات قيد المعالجة",activityAccepted:"طلبات مقبولة",activityRefused:"طلبات مرفوضة",sentOn:"📅 تاريخ الإرسال",availability:"🕐 التوفر",phoneLabel:"📱 الهاتف",cvLabel:"📄 السيرة الذاتية",profileSent:"👤 الملف المرسل",coverLetter:"✍️ رسالة التحفيز"}
};
function exportCandidateCV() {
  const lang = getLanguage();
  const labels = {
    fr: {title:"Curriculum Vitae",about:"Présentation",skills:"Compétences",languages:"Langues",experience:"Expérience professionnelle",education:"Formation",contact:"Contact",print:"Imprimer / Enregistrer en PDF",hint:"Dans la fenêtre d’impression, choisissez « Enregistrer au format PDF »."},
    en: {title:"Curriculum Vitae",about:"Profile",skills:"Skills",languages:"Languages",experience:"Work experience",education:"Education",contact:"Contact",print:"Print / Save as PDF",hint:"In the print dialog, choose “Save as PDF”."},
    ar: {title:"السيرة الذاتية",about:"نبذة شخصية",skills:"المهارات",languages:"اللغات",experience:"الخبرة المهنية",education:"التكوين",contact:"معلومات الاتصال",print:"طباعة / حفظ بصيغة PDF",hint:"في نافذة الطباعة اختر «حفظ بصيغة PDF»."}
  };
  const t = labels[lang] || labels.fr;
  const value = id => document.getElementById(id)?.value?.trim() || "";
  const name = value("profileName");
  if (!name) return alert(lang === "ar" ? "أدخل اسمك الكامل أولاً." : lang === "en" ? "Enter your full name first." : "Saisissez d’abord votre nom complet.");
  const blocks = [
    ["about", value("profileBio")],
    ["skills", value("profileSkills")],
    ["languages", value("profileLanguages")],
    ["experience", value("profileExperience")],
    ["education", value("profileEducation")]
  ].filter(([,v]) => v);
  const w = window.open("", "_blank");
  if (!w) return alert(lang === "ar" ? "اسمح بالنوافذ المنبثقة لهذا الموقع ثم أعد المحاولة." : "Autorisez les fenêtres pop-up puis réessayez.");
  const section = (key, val) => "<section><h2>" + t[key] + "</h2><p>" + esc(val).replace(/\n/g,"<br>") + "</p></section>";
  w.document.write("<!doctype html><html lang=\"" + (lang === "ar" ? "ar" : lang) + "\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>" + t.title + " - " + esc(name) + "</title><style>*{box-sizing:border-box}body{font:15px/1.65 Arial,sans-serif;color:#172033;max-width:800px;margin:40px auto;padding:0 28px;direction:" + (lang === "ar" ? "rtl" : "ltr") + "}header{border-bottom:3px solid #2563eb;padding-bottom:18px;margin-bottom:24px}h1{font-size:30px;margin:0 0 6px}h2{font-size:17px;color:#1d4ed8;border-bottom:1px solid #dbe3ef;padding-bottom:5px}p{white-space:normal;margin:8px 0 20px}.contact{color:#475569}@media print{body{margin:0 auto;padding:0 10mm}.no-print{display:none}}</style></head><body><header><h1>" + esc(name) + "</h1><div>" + esc(value("profileHeadline")) + "</div><p class=\"contact\">" + esc(value("profilePhone")) + "</p></header>" + blocks.map(([k,v]) => section(k,v)).join("") + "<p class=\"no-print\">" + t.hint + "</p><button class=\"no-print\" onclick=\"window.print()\">" + t.print + "</button></body></html>");
  w.document.close();
}
async function renderDashboard() {
  const user = await currentUser();
  if (!user) return renderAuth("login");
  const [{data:profile}, {data:apps, error}] = await Promise.all([
    supabase.from("profiles").select("full_name,phone,headline,bio,skills,languages,experience,education,cv_path,role,is_admin").eq("id",user.id).maybeSingle(),
    supabase.from("applications").select("id,job_id,created_at,status,cover_letter,availability,phone,profile_snapshot,cv_path,cv_name,jobs(title,city,country)").eq("user_id",user.id).order("created_at",{ascending:false})
  ]);
  if (error) return alert(workwayCopy("تعذر تحميل الحساب: ","Erreur lors du chargement du compte : ","Could not load account: ") + error.message);
  if (profile?.is_admin) return renderAdminPanel();
  if (profile?.role === 'employer') return renderEmployerDashboard();
  const name = profile?.full_name || user.user_metadata?.full_name || 'Candidat';
  const dashboardLang = getLanguage();
  const dc = DASHBOARD_COPY[dashboardLang] || DASHBOARD_COPY.fr;
  const dd = DASHBOARD_DETAIL_COPY[dashboardLang] || DASHBOARD_DETAIL_COPY.fr;
  const totalApps = apps?.length || 0;
  const pending = apps?.filter(a => (a.status || "En cours") === "En cours").length || 0;
  const accepted = apps?.filter(a => a.status === "Acceptée").length || 0;
  const refused = apps?.filter(a => a.status === "Refusée").length || 0;
  const favoriteCount = getFavorites().length;
  const notifications = await buildUserNotifications(apps);
  const profileCompletion = getProfileCompletion(profile, name !== "Candidat" ? name : "");
  const latestApps = (apps || []).slice(0, 5);
  $("account").innerHTML = `
    <div class="account-card dashboard">
      <div class="dashboard-header">
        <div class="account-identity"><span class="eyebrow">${dc.title}</span><h2>👋 ${dc.hello} ${esc(name)}</h2><p class="account-email">✉️ ${esc(user.email)}</p></div>
        <div class="account-actions"><button class="refresh-button" onclick="renderDashboard()">${dc.refresh}</button><button class="danger-button" style="border:1px solid #b42318;color:#b42318;background:#fff" onclick="requestAccountDeletion()">${dashboardLang === "ar" ? "🗑️ حذف الحساب" : dashboardLang === "en" ? "🗑️ Delete account" : "🗑️ Supprimer le compte"}</button><button class="back-button" onclick="logout()">${dc.logout}</button></div>
      </div>
      <div class="dashboard-welcome"><div><strong>${dc.space}</strong><p>${dc.intro}</p></div><div class="completion"><div><span>${dc.completion}</span><strong>${profileCompletion}%</strong></div><div class="progress-track"><span style="width:${profileCompletion}%"></span></div><small>${profileCompletion === 100 ? dc.ready : dc.completeHint}</small></div></div>
      <div class="dashboard-notifications">
  <div class="panel-heading">
    <div>
      <span class="eyebrow">${dc.notifications}</span>
      <h3>${dc.news}</h3>
    </div>
    <span class="notification-count">${notifications.filter(n => !n.is_read).length}</span>
    ${notifications.some(n => !n.is_read) ? '<button type="button" class="link-button notification-read-all" onclick="markAllNotificationsRead()">✓ ' + workwayCopy("وضع علامة مقروء على الكل","Tout marquer comme lu","Mark all as read") + '</button>' : ""}
  </div>

  ${
    notifications.length
      ? notifications.map(n => {
          const isDbNotification = Number.isFinite(Number(n.id));
          const isRead = isDbNotification ? Boolean(n.is_read) : false;
          const key = isDbNotification ? "db:" + n.id : notificationKey(n);
          const title = n.title || n.jobs?.title || "Votre candidature";
          const message = n.message || notificationMessage(n);
          const icon =
            n.status === "Acceptée" ||
            String(n.title || "").toLowerCase().includes("accept")
              ? "🟢"
              : "🔔";

          return '<div class="notification-row' +
            (isRead ? ' is-read' : '') +
            '">' +
            '<span>' + icon + '</span>' +
            '<div><strong>' + esc(title) + '</strong>' +
            '<p>' + esc(message) + '</p></div>' +
            (isRead
              ? '<span class="notification-read-state">Lu</span>'
              : '<button type="button" onclick="markNotificationRead(\'' + key + '\')">✓ Lu</button>') +
            '</div>';
        }).join("")
      : '<p class="small-note">' + dc.none + '</p>'
  }
</div>
      <div class="dashboard-stats">
        <button class="stat-card" onclick="document.querySelector('.dashboard-history')?.scrollIntoView({behavior:'smooth'})"><span>📩</span><strong>${totalApps}</strong><small>${dd.statsApplications}</small></button>
        <button class="stat-card" onclick="document.querySelector('.dashboard-history')?.scrollIntoView({behavior:'smooth'})"><span>🟡</span><strong>${pending}</strong><small>${dd.statsPending}</small></button>
        <button class="stat-card" onclick="document.querySelector('.dashboard-history')?.scrollIntoView({behavior:'smooth'})"><span>🟢</span><strong>${accepted}</strong><small>${dd.statsAccepted}</small></button>
        <button class="stat-card" onclick="document.getElementById('offres')?.scrollIntoView({behavior:'smooth'})"><span>⭐</span><strong>${favoriteCount}</strong><small>${dc.favorites}</small></button>
      </div>
      <section class="dashboard-quick-access" aria-label="Accès rapide">
        <div class="panel-heading"><div><span class="eyebrow">WORKWAY SMART</span><h3>${dc.quick}</h3><p class="small-note">${dc.quickIntro}</p></div></div>
        <div class="dashboard-quick-grid">
          <button type="button" class="dashboard-quick-card" onclick="document.querySelector('.candidate-profile-editor')?.scrollIntoView({behavior:'smooth',block:'start'})"><span>👤</span><strong>${dc.myProfile}</strong><small>${dc.editProfile}</small></button>
          <button type="button" class="dashboard-quick-card" onclick="document.querySelector('.dashboard-history')?.scrollIntoView({behavior:'smooth',block:'start'})"><span>📩</span><strong>${dc.myApplications}</strong><small>${dc.follow}</small></button>
          <button type="button" class="dashboard-quick-card" onclick="document.getElementById('voyage')?.scrollIntoView({behavior:'smooth',block:'start'})"><span>🧳</span><strong>${dc.travel}</strong><small>${dc.travelHelp}</small></button>
          <button type="button" class="dashboard-quick-card" onclick="document.getElementById('offres')?.scrollIntoView({behavior:'smooth',block:'start'})"><span>🔎</span><strong>${dc.explore}</strong><small>${dc.find}</small></button>
        </div>
      </section>
      <section class="candidate-profile-editor">
        <div class="panel-heading"><div><span class="eyebrow">PROFIL PROFESSIONNEL</span><h3>👤 ${dd.profileSection}</h3><p class="small-note">${dd.profileHelp}</p></div><span class="completion-mini">${profileCompletion}%</span></div>
        <form class="candidate-profile-form" onsubmit="saveCandidateProfile(event)">
          <div class="profile-form-grid">
            <label>📛 ${dd.fullName}<input id="profileName" type="text" value="${esc(name)}" maxlength="80" required></label>
            <label>📱 ${dd.phone}<input id="profilePhone" type="tel" maxlength="30" value="${esc(profile?.phone || "")}" placeholder="+213 ..."></label>
            <label>🎯 ${dd.headline}<input id="profileHeadline" type="text" maxlength="120" value="${esc(profile?.headline || "")}" placeholder="Ex. Agent de sécurité"></label>
            <label>🧰 ${dd.skills}<input id="profileSkills" type="text" value="${esc((profile?.skills || []).join(", "))}" placeholder="Sécurité, accueil, informatique"></label>
            <label>🌐 ${dd.languages}<input id="profileLanguages" type="text" value="${esc((profile?.languages || []).join(", "))}" placeholder="Français, arabe, anglais"></label>
            <label>💼 ${dd.experience}<textarea id="profileExperience" rows="4" maxlength="1500" placeholder="Décrivez vos expériences professionnelles...">${esc(profile?.experience || "")}</textarea></label>
            <label>🎓 ${dd.education}<textarea id="profileEducation" rows="4" maxlength="1500" placeholder="Diplômes, formations, certifications...">${esc(profile?.education || "")}</textarea></label>
          </div>
          <label>📝 ${dd.bio}<textarea id="profileBio" rows="5" maxlength="2000" placeholder="Présentez votre profil en quelques lignes...">${esc(profile?.bio || "")}</textarea></label>
          <div class="profile-form-actions">
            <button type="button" class="secondary-button" onclick="optimizeCandidateProfile()">✨ Améliorer mon profil</button>
            <button type="submit">💾 Enregistrer mon profil</button>
          </div>
        </form>
      </section>
      <section class="candidate-profile-preview">
        <div class="panel-heading"><div><span class="eyebrow">${dd.preview}</span><h3>${dd.previewTitle}</h3><p class="small-note">${dd.previewHelp}</p></div><button type="button" class="secondary-button" onclick="exportCandidateCV()">${dashboardLang === "ar" ? "📄 إنشاء CV PDF" : dashboardLang === "en" ? "📄 Create CV PDF" : "📄 Créer mon CV PDF"}</button></div>
        <div class="profile-preview-card">
          <div class="profile-preview-head"><div class="profile-avatar">${esc((name || "C").charAt(0).toUpperCase())}</div><div><h3>${esc(profile?.headline || name)}</h3><p>${esc(profile?.headline ? name : "Candidat Work Travel")}</p></div></div>
          ${profile?.bio ? `<div class="preview-section"><strong>📝 Présentation</strong><p>${esc(profile.bio)}</p></div>` : ""}
          ${(profile?.skills || []).length ? `<div class="preview-section"><strong>🧰 Compétences</strong><div class="preview-tags">${profile.skills.map(x => `<span>${esc(x)}</span>`).join("")}</div></div>` : ""}
          ${(profile?.languages || []).length ? `<div class="preview-section"><strong>🌐 Langues</strong><p>${esc(profile.languages.join(" · "))}</p></div>` : ""}
          ${profile?.experience ? `<div class="preview-section"><strong>💼 Expérience</strong><p>${esc(profile.experience)}</p></div>` : ""}
          ${profile?.education ? `<div class="preview-section"><strong>🎓 Formation</strong><p>${esc(profile.education)}</p></div>` : ""}
          ${profile?.phone ? `<div class="preview-contact">📱 ${esc(profile.phone)}</div>` : ""}
        </div>
      </section>
      <section class="employer-request-panel" id="employerRequestBox"></section>
      <div class="dashboard-grid">
        <section class="dashboard-panel storage-quota-panel" id="workwayStorageQuota" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
          <div class="panel-heading"><div><span class="eyebrow">${dashboardLang === "ar" ? "مساحة التخزين" : dashboardLang === "en" ? "STORAGE" : "STOCKAGE"}</span><h3>🗄️ ${dashboardLang === "ar" ? "سعة WorkWay Smart المشتركة" : dashboardLang === "en" ? "WorkWay Smart shared storage" : "Stockage partagé WorkWay Smart"}</h3><p class="small-note">${dashboardLang === "ar" ? "السعة الحالية 700 MB لجميع ملفات التطبيق." : dashboardLang === "en" ? "The shared capacity is 700 MB for app files." : "La capacité partagée est de 700 Mo pour les fichiers de l’application."}</p></div></div>
          <div class="storage-quota-track"><span id="storageQuotaBar"></span></div>
          <p id="storageQuotaText" class="small-note" aria-live="polite">${dashboardLang === "ar" ? "جارٍ حساب المساحة…" : dashboardLang === "en" ? "Calculating storage…" : "Calcul du stockage…"}</p>
        </section>
        <section class="dashboard-panel"><div class="panel-heading"><div><span class="eyebrow">DOCUMENTS</span><h3>📄 ${dd.cvSection}</h3></div></div>
          <div class="cv-box"><div><strong>${dd.cvProfessional}</strong><p id="cvStatus" class="small-note">${profile?.cv_path ? `CV enregistré. <button type="button" class="cv-link" onclick="openCV()">Ouvrir</button> <button type="button" class="cv-delete" onclick="deleteCV()">Supprimer</button>` : "Ajoutez votre CV pour compléter votre profil."}</p></div><input type="file" id="cvFile" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"></div>
        </section>
         <section class="dashboard-panel user-documents-panel">
           <div class="panel-heading"><div><span class="eyebrow">${dashboardLang === "ar" ? "ملفاتي" : dashboardLang === "en" ? "MY FILES" : "MES FICHIERS"}</span><h3>🗂️ ${dashboardLang === "ar" ? "وثائقي الإضافية" : dashboardLang === "en" ? "Additional documents" : "Documents complémentaires"}</h3><p class="small-note">${dashboardLang === "ar" ? "وثائقك خاصة ولا يطلع عليها إلا حسابك." : dashboardLang === "en" ? "Your files are private and only accessible to your account." : "Vos fichiers sont privés et accessibles uniquement depuis votre compte."}</p></div></div>
           <div class="user-documents-upload"><label for="userDocumentFile">${dashboardLang === "ar" ? "إضافة وثيقة (PDF أو Word أو صورة، حتى 10 MB)" : dashboardLang === "en" ? "Add a document (PDF, Word or image, up to 10 MB)" : "Ajouter un document (PDF, Word ou image, jusqu’à 10 Mo)"}</label><input type="file" id="userDocumentFile" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.webp,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,image/jpeg,image/png,image/webp"></div>
           <div id="userDocumentsList" class="small-note" aria-live="polite">${dashboardLang === "ar" ? "جارٍ تحميل الوثائق…" : dashboardLang === "en" ? "Loading documents…" : "Chargement des documents…"}</div>
         </section>
        <section class="dashboard-panel"><div class="panel-heading"><div><span class="eyebrow">${dd.activity}</span><h3>${dd.summary}</h3></div></div>
          <div class="activity-list"><div><span>🟡</span><strong>${pending}</strong><p>${dd.activityPending}</p></div><div><span>🟢</span><strong>${accepted}</strong><p>${dd.activityAccepted}</p></div><div><span>🔴</span><strong>${refused}</strong><p>${dd.activityRefused}</p></div></div>
        </section>
      </div>
      <div class="applications-list dashboard-history"><div class="panel-heading"><div><span class="eyebrow">SUIVI</span><h3>${dc.history}</h3></div><span class="small-note">${totalApps} ${dc.total}</span></div>
        ${latestApps.length ? latestApps.map(a => `
          <article class="application-history-card">
            <div class="application-history-head"><div><strong>${esc(a.jobs?.title || "Offre")}</strong><span>📍 ${esc(a.jobs?.city || "")}, ${esc(a.jobs?.country || "")}</span></div><div class="application-history-status"><span class="status-badge status-${(a.status || "En cours").toLowerCase().replace(/\s+/g,"-")}">${esc(applicationStatusLabel(a.status))}</span><small>${esc(applicationStatusDescription(a.status))}</small></div></div>
            <div class="application-history-grid"><div><small>${dd.sentOn}</small><strong>${new Date(a.created_at).toLocaleDateString(dashboardLang === "ar" ? "ar-DZ" : dashboardLang === "en" ? "en-GB" : "fr-FR")}</strong></div><div><small>🕐 Disponibilité</small><strong>${esc(applicationAvailabilityLabel(a.availability))}</strong></div><div><small>📱 Téléphone</small><strong>${esc(a.phone || a.profile_snapshot?.phone || "Non précisé")}</strong></div><div><small>📄 CV</small>${a.cv_path ? `<button type="button" class="cv-link" onclick="openApplicationCV('${esc(a.cv_path)}')">Ouvrir ${esc(a.cv_name || "le CV")}</button>` : "<strong>Non joint</strong>"}</div></div>
            ${a.status === "En cours" ? `<div class="application-history-actions"><button type="button" class="secondary-button" onclick="withdrawApplication(${Number(a.id)})">↩ Retirer la candidature</button></div>` : ""}
            <div class="application-history-section"><small>${dd.profileSent}</small><div class="profile-snapshot-line"><strong>${esc(a.profile_snapshot?.full_name || "Candidat")}</strong>${a.profile_snapshot?.headline ? `<span>${esc(a.profile_snapshot.headline)}</span>` : ""}</div>${(a.profile_snapshot?.skills || []).length ? `<div class="preview-tags">${a.profile_snapshot.skills.map(x => `<span>${esc(x)}</span>`).join("")}</div>` : ""}</div>
            <div class="application-history-section"><small>${dd.coverLetter}</small><p class="application-cover-letter">${esc(a.cover_letter || "Aucune lettre enregistrée.")}</p></div>
          </article>`).join("") : '<p class="small-note">' + dc.empty + '</p>'}      </div>
    </div>`;
  $("cvFile").addEventListener("change", saveCV);
  $("userDocumentFile")?.addEventListener("change", saveUserDocument);
  await Promise.all([renderUserDocuments(), renderStorageQuota()]);
}

async function withdrawApplication(id) {
  const user = await currentUser();
  if (!user) return renderAuth('login');
  if (!confirm('Retirer cette candidature ? Cette action est définitive.')) return;
  const {data:app,error:loadError} = await supabase.from('applications').select('id,status,cv_path').eq('id',id).eq('user_id',user.id).maybeSingle();
  if (loadError || !app) return alert('Candidature introuvable ou accès non autorisé.');
  if ((app.status || 'En cours') !== 'En cours') return alert('Cette candidature ne peut plus être retirée car son statut a déjà été traité.');
  const {error} = await supabase.from('applications').delete().eq('id',id).eq('user_id',user.id);
  if (error) return alert('Impossible de retirer la candidature : ' + error.message);
  if (app.cv_path) await supabase.storage.from('cvs').remove([app.cv_path]);
  showNotification('Candidature retirée.', 'success');
  await renderDashboard();
}

async function openApplicationCV(path) {
  const user = await currentUser();
  if (!user) return renderAuth("login");
  const {data:profile} = await supabase.from("profiles").select("role").eq("id",user.id).maybeSingle();
  const isEmployer = profile?.role === "employer";
  if (!path) return alert("Document non autorisé.");
  if (!isEmployer && !path.startsWith("applications/" + user.id + "/") && !path.startsWith(user.id + "/")) return alert("Document non autorisé.");
  if (isEmployer && !path.startsWith("applications/")) return alert("Document non autorisé.");
  const { data, error } = await supabase.storage.from("cvs").createSignedUrl(path, 60);
  if (error) return alert("Impossible d’ouvrir le CV : " + error.message);
  window.open(data.signedUrl, "_blank", "noopener,noreferrer");
}
async function deleteCV() {
  const user = await currentUser();
  if (!user) return renderAuth("login");
  const { data: profile, error: profileError } = await supabase.from("profiles").select("cv_path").eq("id", user.id).maybeSingle();
  if (profileError || !profile?.cv_path) return alert("Aucun CV enregistré.");
  if (!confirm("Supprimer votre CV enregistré ?")) return;
  const { data: cleared, error: updateError } = await supabase.rpc("update_own_cv_path",{p_cv_path:null});
  if (updateError) return alert("Impossible de retirer le CV du profil : " + updateError.message);
  if (cleared !== true) return alert("Le CV n’a pas été retiré du profil. Aucun fichier n’a été supprimé.");
  const { error: storageError } = await supabase.storage.from("cvs").remove([profile.cv_path]);
  if (storageError) {
    await renderDashboard();
    return alert("Le CV a été retiré du profil, mais le fichier n’a pas pu être supprimé du stockage : " + storageError.message);
  }
  await renderDashboard();
}

async function openCV() {
  const user = await currentUser();
  if (!user) return renderAuth("login");
  const { data: profile, error: profileError } = await supabase.from("profiles").select("cv_path").eq("id", user.id).maybeSingle();
  if (profileError || !profile?.cv_path) return alert("Aucun CV enregistré.");
  const { data, error } = await supabase.storage.from("cvs").createSignedUrl(profile.cv_path, 60);
  if (error) return alert("Impossible d'ouvrir le CV : " + error.message);
  window.open(data.signedUrl, "_blank", "noopener,noreferrer");
}


const WORKWAY_STORAGE_QUOTA_BYTES = 700 * 1024 * 1024;
function formatStorageSize(bytes) {
  const value = Math.max(0, Number(bytes) || 0);
  if (value < 1024 * 1024) return Math.round(value / 1024) + " KB";
  return (value / (1024 * 1024)).toFixed(1) + " MB";
}
async function readWorkWayStorageUsage(excludeCvPath = null) {
  const { data, error } = await supabase.functions.invoke("workway-storage-usage", { body: { exclude_cv_path: excludeCvPath } });
  if (error) throw error;
  const row = Array.isArray(data) ? data[0] : data;
  if (!row) throw new Error("Storage usage response is empty");
  return {
    used: Math.max(0, Number(row.used_bytes) || 0),
    quota: Math.max(1, Number(row.quota_bytes) || WORKWAY_STORAGE_QUOTA_BYTES),
    files: Math.max(0, Number(row.file_count) || 0)
  };
}
async function checkStorageCapacity(file, excludeCvPath = null) {
  try {
    const usage = await readWorkWayStorageUsage(excludeCvPath);
    if (usage.used + file.size <= usage.quota) return true;
    const lang = getLanguage();
    alert(lang === "ar"
      ? "امتلأت مساحة WorkWay Smart المشتركة (700 MB). احذف ملفات قديمة أو وسّع سعة التخزين قبل رفع ملفات جديدة."
      : lang === "en"
      ? "The WorkWay Smart shared storage quota (700 MB) is full. Delete older files or increase storage before uploading."
      : "Le quota de stockage partagé WorkWay Smart (700 Mo) est atteint. Supprimez des fichiers ou augmentez le stockage avant un nouvel envoi.");
    return false;
  } catch (error) {
    console.error("WorkWay storage quota check failed:", error);
    const lang = getLanguage();
    alert(lang === "ar"
      ? "تعذر التحقق من مساحة التخزين. أوقفنا الرفع مؤقتاً لحماية ملفاتك."
      : lang === "en"
      ? "Storage capacity could not be verified. Upload was paused to protect your files."
      : "Impossible de vérifier l’espace de stockage. L’envoi est suspendu pour protéger vos fichiers.");
    return false;
  }
}
async function renderStorageQuota() {
  const panel = document.getElementById("workwayStorageQuota");
  const bar = document.getElementById("storageQuotaBar");
  const label = document.getElementById("storageQuotaText");
  if (!panel || !bar || !label) return;
  const lang = getLanguage();
  try {
    const usage = await readWorkWayStorageUsage();
    const percent = Math.min(100, (usage.used / usage.quota) * 100);
    bar.style.width = percent.toFixed(1) + "%";
    panel.setAttribute("aria-valuenow", String(Math.round(percent)));
    label.textContent = lang === "ar"
      ? formatStorageSize(usage.used) + " مستخدمة من " + formatStorageSize(usage.quota) + " • " + usage.files + " ملف"
      : lang === "en"
      ? formatStorageSize(usage.used) + " used of " + formatStorageSize(usage.quota) + " • " + usage.files + " files"
      : formatStorageSize(usage.used) + " utilisés sur " + formatStorageSize(usage.quota) + " • " + usage.files + " fichiers";
  } catch (error) {
    bar.style.width = "0%";
    label.textContent = lang === "ar" ? "تعذر قراءة مساحة التخزين حالياً." : lang === "en" ? "Storage usage is temporarily unavailable." : "Utilisation du stockage temporairement indisponible.";
    console.warn("WorkWay storage meter unavailable:", error);
  }
}

async function saveCV(e) {
  const file = e.target.files[0];
  const user = await currentUser();
  if (!file || !user) return;
  const allowed = ["application/pdf","application/msword","application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
  if (!allowed.includes(file.type) && !/\.(pdf|doc|docx)$/i.test(file.name)) return alert("Format accepté : PDF, DOC ou DOCX.");
  if (file.size > 20 * 1024 * 1024) return alert("Le CV doit faire moins de 20 Mo.");
  const safe = file.name.replace(/[^a-zA-Z0-9._-]/g,"_");
  const path = `${user.id}/${crypto.randomUUID()}-${safe}`;
  const {data:previousProfile,error:loadError} = await supabase.from("profiles").select("cv_path").eq("id",user.id).maybeSingle();
  if (loadError) return alert("Impossible de vérifier votre CV actuel : " + loadError.message);
  if (!await checkStorageCapacity(file, previousProfile?.cv_path || null)) return;
  const {error:uploadError} = await supabase.storage.from("cvs").upload(path,file,{upsert:false,contentType:file.type});
  if (uploadError) return alert("Échec du téléchargement : " + uploadError.message);
  const {data:profileUpdated,error:profileError} = await supabase.rpc("update_own_cv_path",{p_cv_path:path});
  if (profileError || profileUpdated !== true) {
    await supabase.storage.from("cvs").remove([path]);
    return alert("CV envoyé mais profil non mis à jour : " + (profileError?.message || "aucun profil associé à ce compte n’a été modifié."));
  }
  if (previousProfile?.cv_path && previousProfile.cv_path !== path) {
    await supabase.storage.from("cvs").remove([previousProfile.cv_path]);
  }
  $("cvStatus").innerHTML = `CV enregistré : ${esc(file.name)} <button type="button" class="cv-link" onclick="openCV()">📄 Ouvrir mon CV</button> <button type="button" class="cv-link" onclick="deleteCV()">🗑️ Supprimer</button>`;
  await renderStorageQuota();
  showNotification("CV enregistré avec succès.","success");
}


async function renderUserDocuments() {
  const user = await currentUser();
  const host = document.getElementById("userDocumentsList");
  if (!user || !host) return;
  const lang = getLanguage();
  const copy = {
    ar:{empty:"لا توجد وثائق إضافية بعد.",error:"تعذر تحميل الوثائق.",open:"فتح",remove:"حذف",confirm:"هل تريد حذف هذه الوثيقة؟",loading:"جارٍ تحميل الوثائق…"},
    en:{empty:"No additional documents yet.",error:"Could not load documents.",open:"Open",remove:"Delete",confirm:"Delete this document?",loading:"Loading documents…"},
    fr:{empty:"Aucun document complémentaire pour le moment.",error:"Impossible de charger les documents.",open:"Ouvrir",remove:"Supprimer",confirm:"Supprimer ce document ?",loading:"Chargement des documents…"}
  }[lang] || {empty:"Aucun document complémentaire pour le moment.",error:"Impossible de charger les documents.",open:"Ouvrir",remove:"Supprimer",confirm:"Supprimer ce document ?",loading:"Chargement des documents…"};
  host.textContent = copy.loading;
  const {data,error} = await supabase.storage.from("user-documents").list(user.id,{limit:100,sortBy:{column:"created_at",order:"desc"}});
  if (error) { host.textContent = copy.error + " " + error.message; return; }
  const files = (data || []).filter(item => item.id && item.name && !item.name.startsWith("."));
  if (!files.length) { host.textContent = copy.empty; return; }
  host.innerHTML = files.map(file => {
    const path = user.id + "/" + file.name;
    return '<div class="user-document-row"><span>📎 ' + esc(file.name) + '</span><div><button type="button" class="cv-link" data-user-doc-open="' + esc(path) + '">' + copy.open + '</button> <button type="button" class="cv-delete" data-user-doc-delete="' + esc(path) + '">' + copy.remove + '</button></div></div>';
  }).join("");
  host.querySelectorAll("[data-user-doc-open]").forEach(button => button.addEventListener("click", async () => {
    const path = button.dataset.userDocOpen || "";
    if (!path.startsWith(user.id + "/")) return;
    const {data,error} = await supabase.storage.from("user-documents").createSignedUrl(path,60);
    if (error) return alert(copy.error + " " + error.message);
    window.open(data.signedUrl,"_blank","noopener,noreferrer");
  }));
  host.querySelectorAll("[data-user-doc-delete]").forEach(button => button.addEventListener("click", async () => {
    const path = button.dataset.userDocDelete || "";
    if (!path.startsWith(user.id + "/") || !confirm(copy.confirm)) return;
    button.disabled = true;
    const {error} = await supabase.storage.from("user-documents").remove([path]);
    if (error) { button.disabled = false; return alert(copy.error + " " + error.message); }
    await renderUserDocuments();
    await renderStorageQuota();
  }));
}
async function saveUserDocument(event) {
  const input = event?.target;
  const file = input?.files?.[0];
  if (!file) return;
  const user = await currentUser();
  if (!user) { input.value = ""; return renderAuth("login"); }
  const lang = getLanguage();
  const message = {
    ar:{type:"نوع الملف غير مسموح. استخدم PDF أو Word أو JPG أو PNG أو WebP.",size:"يجب ألا يتجاوز حجم الوثيقة 10 MB.",failed:"تعذر رفع الوثيقة: "},
    en:{type:"Unsupported file type. Use PDF, Word, JPG, PNG or WebP.",size:"The document must be 10 MB or smaller.",failed:"Document upload failed: "},
    fr:{type:"Format non autorisé. Utilisez PDF, Word, JPG, PNG ou WebP.",size:"Le document doit faire 10 Mo maximum.",failed:"Échec du téléversement : "}
  }[lang] || {type:"Format non autorisé.",size:"Le document doit faire 10 Mo maximum.",failed:"Échec du téléversement : "};
  const allowed = ["application/pdf","application/msword","application/vnd.openxmlformats-officedocument.wordprocessingml.document","image/jpeg","image/png","image/webp"];
  if (!allowed.includes(file.type) && !/\.(pdf|doc|docx|jpe?g|png|webp)$/i.test(file.name)) { input.value=""; return alert(message.type); }
  if (file.size > 10 * 1024 * 1024) { input.value=""; return alert(message.size); }
  if (!await checkStorageCapacity(file)) { input.value = ""; return; }
  const safe = file.name.replace(/[^a-zA-Z0-9._-]/g,"_");
  const path = user.id + "/" + crypto.randomUUID() + "-" + safe;
  const {error} = await supabase.storage.from("user-documents").upload(path,file,{upsert:false,contentType:file.type});
  input.value = "";
  if (error) return alert(message.failed + error.message);
  await renderUserDocuments();
  await renderStorageQuota();
  showNotification(lang === "ar" ? "تم حفظ الوثيقة بأمان." : lang === "en" ? "Document saved securely." : "Document enregistré en toute sécurité.","success");
}

async function logout() {
  await supabase.auth.signOut();
  renderAuth("login", "Vous êtes déconnecté.");
}

async function requestAccountDeletion() {
  const lang = getLanguage();
  const copy = {
    ar: {
      warning: "تحذير نهائي: سيؤدي ذلك إلى حذف حسابك وملفك الشخصي وطلبات التوظيف والرسائل وملفات CV المرتبطة بك. عروض شركتك ستتوقف عن الظهور. لا يمكن التراجع عن هذا الإجراء.\n\nاكتب DELETE للتأكيد:",
      mismatch: "لم تكتب كلمة التأكيد الصحيحة. لم يتم إرسال طلب الحذف.",
      failed: "تعذر حذف الحساب: ",
      success: "تم حذف حسابك وبياناته. يمكنك إغلاق التطبيق الآن."
    },
    fr: {
      warning: "Confirmation finale : votre compte, profil, candidatures, messages et fichiers CV associés seront supprimés. Les offres de votre entreprise seront désactivées. Cette action est irréversible.\n\nTapez DELETE pour confirmer :",
      mismatch: "Le texte de confirmation est incorrect. Aucune demande de suppression n'a été envoyée.",
      failed: "Impossible de supprimer le compte : ",
      success: "Votre compte et ses données ont été supprimés. Vous pouvez fermer l’application."
    },
    en: {
      warning: "Final confirmation: your account, profile, applications, messages and related CV files will be deleted. Your company job listings will be deactivated. This action cannot be undone.\n\nType DELETE to confirm:",
      mismatch: "The confirmation text did not match. No deletion request was sent.",
      failed: "Could not delete account: ",
      success: "Your account and its data have been deleted. You can now close the app."
    }
  };
  const c = copy[lang] || copy.fr;
  const typed = window.prompt(c.warning);
  if (typed === null) return;
  if (typed.trim() !== "DELETE") return alert(c.mismatch);
  if (!window.confirm(lang === "ar" ? "هل أنت متأكد تماماً؟ سيتم تنفيذ الحذف الآن." : lang === "en" ? "Are you absolutely sure? Deletion will start now." : "Confirmez-vous définitivement ? La suppression va commencer.")) return;

  const button = document.querySelector(".danger-button");
  if (button) { button.disabled = true; button.textContent = lang === "ar" ? "جارٍ الحذف…" : lang === "en" ? "Deleting…" : "Suppression…"; }
  try {
    const { data, error } = await supabase.functions.invoke("workway-delete-account", {
      body: { confirmation: "DELETE_MY_ACCOUNT" }
    });
    if (error || data?.success !== true) {
      if (button) { button.disabled = false; button.textContent = lang === "ar" ? "🗑️ حذف الحساب" : lang === "en" ? "🗑️ Delete account" : "🗑️ Supprimer le compte"; }
      return alert(c.failed + (data?.error || error?.message || "Erreur inconnue."));
    }
    await supabase.auth.signOut({ scope: "local" });
    alert(c.success);
    renderAuth("login", lang === "ar" ? "تم حذف الحساب." : lang === "en" ? "Account deleted." : "Compte supprimé.");
  } catch (error) {
    if (button) button.disabled = false;
    alert(c.failed + (error?.message || "Erreur inconnue."));
  }
}

async function searchJobs(saveHistory = false) {
  const raw = $("search").value.trim();
  const t = normalizeSmartText(raw), c = $("countryFilter").value, ty = $("typeFilter").value;
  const remote = $("remoteFilter")?.value || "", currency = $("currencyFilter")?.value || "";
  const words = t.split(/\s+/).filter(Boolean);
  const prefs = getPreferences();
  const preferredCountries = Array.isArray(prefs.countries) ? prefs.countries : [];
  const preferredTypes = Array.isArray(prefs.types) ? prefs.types : [];
  const list = jobs.filter(j => {
    const haystack = normalizeSmartText([j.title,j.country,j.city,j.type,j.contract,j.description,j.requirements].join(" "));
    const matchesText = !words.length || words.every(word => haystack.includes(word));
    const matchesPreferredCountry = !preferredCountries.length || preferredCountries.includes(j.country);
    const matchesPreferredType = !preferredTypes.length || preferredTypes.includes(j.type);
    return matchesText && matchesPreferredCountry && matchesPreferredType && (!c || j.country === c) && (!ty || j.type === ty) && (!remote || j.remote_type === remote) && (!currency || j.salary_currency === currency) && (!favoritesOnly || isFavorite(j.id));
  });
  displayJobs(list);
  if (saveHistory && raw) saveSearchHistory(raw);
  // On explicit search, query the public multi-provider feed as well as local listings.
  // This keeps global opportunities visible even when the database has local matches.
  // Do not fetch externally on every keystroke from the input's oninput handler.
  if (saveHistory && raw) await searchJobicyJobs(raw);
}


async function fetchJsonWithTimeout(url, options = {}, timeoutMs = 15000) {
  const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  let timer = null;
  if (controller) timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { ...options, ...(controller ? { signal: controller.signal } : {}) });
    if (!response.ok) throw new Error("HTTP " + response.status);
    return await response.json();
  } catch (error) {
    if (error?.name === "AbortError") throw new Error("انتهت مهلة البحث الخارجي. حاول مرة أخرى.");
    throw error;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

function normalizeSmartText(value) {
  return String(value || "").toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{N}\s-]/gu, " ").replace(/\s+/g, " ").trim();
}

let jobicySearchSequence = 0;

function dedupeJobicyItems(items) {
  const seen = new Set();
  return (Array.isArray(items) ? items : []).filter(job => {
    if (!job || typeof job !== "object") return false;
    const keys = [];
    const rawUrl = String(job.url || "").trim();
    if (rawUrl) {
      try {
        const parsed = new URL(rawUrl);
        parsed.hash = "";
        parsed.search = "";
        parsed.pathname = parsed.pathname.replace(/\/+$/, "") || "/";
        keys.push("url:" + parsed.toString().toLocaleLowerCase());
      } catch {
        keys.push("url:" + rawUrl.split(/[?#]/)[0].replace(/\/+$/, "").toLocaleLowerCase());
      }
    }
    if (job.id !== undefined && job.id !== null && String(job.id).trim()) {
      keys.push("id:" + String(job.id).trim().toLocaleLowerCase());
    }
    const identity = normalizeSmartText([
      job.jobTitle, job.companyName, job.jobGeo
    ].filter(Boolean).join("|"));
    if (identity) keys.push("job:" + identity);
    if (!keys.length || keys.some(key => seen.has(key))) return false;
    keys.forEach(key => seen.add(key));
    return true;
  });
}

async function searchJobicyJobs(query) {
  const jobsBox = $("jobs");
  const feedback = $("smartSearchFeedback");
  if (!jobsBox) return;
  let feedBox = $("externalJobsFeed");
  if (!feedBox) {
    feedBox = document.createElement("section");
    feedBox.id = "externalJobsFeed";
    feedBox.className = "external-jobs-feed";
    feedBox.setAttribute("aria-label", workwayCopy("وظائف خارجية عن بُعد","Offres d’emploi externes à distance","External remote jobs"));
    feedBox.innerHTML = '<div class="panel-heading"><div><span class="eyebrow" data-i18n="external_feed_eyebrow"></span><h3 data-i18n="external_feed_title"></h3></div><span id="externalJobCount" class="match-score" data-i18n="external_feed_loading"></span></div><div id="externalJobResults" aria-live="polite"></div>';
    jobsBox.insertAdjacentElement("afterend", feedBox);
    applyLanguage(getLanguage());
  }
  const resultsBox = $("externalJobResults");
  if (!resultsBox) return;
  const requestId = ++jobicySearchSequence;
  const keyword = String(query || "").trim();
  const selectedCountry = $("countryFilter")?.value?.trim() || "";
  const selectedCity = $("externalSearchLocation")?.value?.trim() || "";
  // Jobicy generally publishes geographic labels in English. Keep country
  // selection separate from keyword matching and normalize common FR/AR names.
  const countryAliases = {
    france:["france"], "فرنسا":["france"], allemagne:["germany","deutschland"], "المانيا":["germany","deutschland"], germany:["germany","deutschland"],
    espagne:["spain","espana"], spain:["spain"], belgique:["belgium"], belgium:["belgium"],
    italie:["italy"], italy:["italy"], portugal:["portugal"], suisse:["switzerland"],
    switzerland:["switzerland"], "royaume-uni":["united kingdom","uk","england"], "united kingdom":["united kingdom","uk"],
    canada:["canada"], "etats-unis":["united states","usa"], "united states":["united states","usa"],
    australie:["australia"], maroc:["morocco"], algerie:["algeria"], الجزائر:["algeria"],
    "pays-bas":["netherlands","holland"], "emirats arabes unis":["united arab emirates","uae"],
    "arabie saoudite":["saudi arabia"], "afrique du sud":["south africa"], japon:["japan"],
    inde:["india"], irlande:["ireland"], suede:["sweden"], norvege:["norway"]
  };
  const normalizedCountryKey = value => normalizeSmartText(value).replace(/\\s+/g," ").trim();
  const countryFor = value => countryAliases[normalizedCountryKey(value)] || [];
  const queryCountry = Object.keys(countryAliases).find(name => {
    const normalized = normalizedCountryKey(name);
    return normalized && normalizeSmartText(keyword).includes(normalized);
  });
  const locationCountry = Object.keys(countryAliases).find(name => {
    const normalized = normalizedCountryKey(name);
    return normalized && normalizedCountryKey(selectedCity).includes(normalized);
  });
  const countryTerms = [...new Set([
    ...countryFor(selectedCountry),
    ...(queryCountry ? countryFor(queryCountry) : []),
    ...(locationCountry ? countryFor(locationCountry) : [])
  ])];
  const keywordWithoutCountry = queryCountry
    ? keyword.replace(new RegExp(queryCountry,"ig")," ")
    : keyword;
  // A country/city is a location constraint, not a job keyword. Keeping it out
  // of the title/description search prevents "remote worldwide" jobs vanishing.
  const searchPhrase = keywordWithoutCountry.trim();
  const locationWords = normalizedCountryKey(selectedCity).split(/\s+/).filter(word => word.length > 2);
  resultsBox.innerHTML = '<div class="empty-state"><h3>' + workwayCopy("جارٍ البحث عن الوظائف…","Recherche d’offres…","Searching for jobs…") + '</h3><p>' + workwayCopy("جارٍ الاتصال بمصادر التوظيف العالمية.","Connexion aux sources mondiales de recrutement.","Connecting to global job sources.") + '</p></div>';
  if (feedback) feedback.textContent = selectedCountry || selectedCity ? workwayCopy("بحث في مصادر متعددة حسب المهنة والموقع…","Recherche multi-sources par métier et localisation…","Searching multiple sources by job and location…") : workwayCopy("بحث في مصادر متعددة عن أحدث الوظائف…","Recherche multi-sources des offres récentes…","Searching multiple sources for recent jobs…");
  try {
    // One secure server-side aggregator queries several permitted job feeds.
    // The browser receives normalized listings and never exposes provider secrets.
    if (!supabase) await loadSupabaseClient();
    if (!supabase?.functions?.invoke) throw new Error(workwayCopy("خدمة البحث العالمي غير متاحة.","Service de recherche global indisponible.","Global search service is unavailable."));
    const { data: aggregate, error: aggregateError } = await withUiTimeout(
      supabase.functions.invoke("global-jobs", {
        body: { q: searchPhrase, country: selectedCountry || (countryTerms[0] || ""), limit: 250 }
      }),
      20000,
      workwayCopy("تأخر محرك البحث العالمي. أعد المحاولة بعد التحقق من الاتصال.","Le moteur de recherche mondial tarde à répondre. Vérifiez la connexion puis réessayez.","The global job search is taking too long. Check your connection and try again.")
    );
    if (requestId !== jobicySearchSequence) return;
    if (aggregateError) throw aggregateError;
    if (!aggregate || !Array.isArray(aggregate.jobs)) throw new Error(workwayCopy("استجابة محرك البحث غير صالحة.","Réponse invalide du moteur global.","The global search engine returned an invalid response."));
    const providerSummary = Object.entries(aggregate.providers || {}).map(([name, status]) =>
      name + " " + (status?.ok ? (Math.max(0, Number(status.count) || 0) + "✓") : (status?.skipped ? "—" : "!"))
    ).join(" · ");
    let items = aggregate.jobs.map(job => ({
      id: job.id, jobTitle: job.title, companyName: job.company,
      jobGeo: job.location, jobExcerpt: job.description, url: job.url,
      pubDate: job.postedAt, jobType: job.employmentType,
      jobIndustry: job.category, sourceLabel: job.sourceLabel,
      sourceKey: job.source, remote: job.remote, annualSalary: job.salary
    }));
    const normalizedQuery = normalizeSmartText(searchPhrase);
    const queryTerms = [...new Set(normalizedQuery.split(/\s+/).filter(term => term && !["a","au","aux","de","des","du","en","la","le","les","pour","the","in","at","to","and","or"].includes(term)))];
    const haystackFor = job => normalizeSmartText([job.jobTitle,job.companyName,job.jobIndustry,job.jobType,job.jobGeo,job.jobExcerpt].flat().join(" "));
    const termAliases = {
      agriculture:["agriculture","agricultural","farm","farmer","farming","farmworker","harvest","crop","orchard","greenhouse","livestock","poultry"],
      "عامل":["farm worker","agricultural worker","farmhand","seasonal farm worker"],
      "زراعي":["agricultural","agriculture","farm worker","farming"],
      "فلاح":["farmer","farm worker","agricultural worker"],
      "فلاحة":["farming","agriculture","farm work"],
      "زراعة":["agriculture","farming","farm work"],
      "حصاد":["harvest","crop worker","farm worker","fruit picker"],
      "قطف":["fruit picker","fruit picking","harvest","orchard worker"],
      "الفواكه":["fruit","fruit picker","fruit harvesting"],
      "مزارع":["farmer","farm worker","farmhand"],
      "المواشي":["livestock","livestock farm worker","cattle farm worker"],
      "مواشي":["livestock","livestock farm worker","cattle farm worker"],
      "تربية":["livestock farming","poultry farming","animal husbandry"],
      "دواجن":["poultry","poultry farm worker","poultry worker"],
      "جرار":["tractor driver","agricultural machinery operator"],
      "سائق":["tractor driver","farm driver","agricultural vehicle driver"],
      "بيوت":["greenhouse","greenhouse worker","glasshouse worker"],
      "محميات":["greenhouse","greenhouse worker"],
      "الري":["irrigation","irrigation worker","farm irrigation"],
      "سقي":["irrigation","irrigation worker","farm irrigation"],
      "فرز":["produce sorter","farm sorting","crop sorting"],
      "تعبئة":["farm packing","produce packing","packer"],
      "بستان":["orchard worker","orchard","fruit farm worker"],
      "ouvrier":["farm worker","agricultural worker","farmhand"],
      "agricole":["agricultural","farm worker","farmhand"],
      "saisonnier":["seasonal farm worker","harvest worker","fruit picker"],
      "cueillette":["fruit picking","fruit picker","harvest"],
      "recolte":["harvest","crop worker","fruit picker"],
      "elevage":["livestock farming","animal husbandry","livestock worker"],
      "maraichage":["market gardening","vegetable farm worker","greenhouse worker"],
      "serre":["greenhouse worker","greenhouse"],
      "irrigation":["irrigation worker","farm irrigation"],
      "tracteur":["tractor driver","agricultural machinery operator"],
      "arboriculture":["orchard worker","fruit farm worker","tree nursery worker"],
      nettoyage:["cleaning","cleaner","housekeeping","janitor","custodian","entretien","proprete"],
      chauffeur:["driver","driving","truck","lorry","delivery","chauffeur"],
      restauration:["restaurant","waiter","waitress","server","hospitality","food service","catering"],
      hotellerie:["hotel","hospitality","housekeeping","front desk","guest service"],
      cuisine:["cook","chef","head chef","kitchen","culinary","cuisinier"],
      chef:["chef","cook","head chef","kitchen manager"],
      rang:["waiter","head waiter","restaurant server","food server","maitre d"],
      serveur:["waiter","waitress","server","food server"],
      construction:["construction","builder","laborer","carpenter","mason","electrician","plumber"],
      informatique:["it","software","developer","programmer","technology","tech support","computer"],
      infirmier:["nurse","nursing","registered nurse","caregiver","healthcare"],
      securite:["security","guard","safety","surveillance"],
      comptable:["accountant","accounting","bookkeeper","finance"],
      soudeur:["welder","welding","fabricator"],
      vendeur:["sales","retail","cashier","shop assistant"],
      logistique:["logistics","warehouse","picker","packer","supply chain"],
      education:["teacher","teaching","educator","tutor","school"],
      marketing:["marketing","digital marketing","social media","seo","communications"],
      ressources:["human resources","recruiter","recruitment","talent acquisition","hr"],
      maintenance:["maintenance","technician","repair","mechanic","facilities"],
      mecanicien:["mechanic","automotive technician","vehicle technician"],
      administration:["administrative","administrator","office assistant","data entry"],
      finance:["finance","financial analyst","banking","accountant"],
      design:["designer","graphic design","ux","ui","creative"],
      juridique:["legal","lawyer","paralegal","compliance"],
      production:["manufacturing","production","factory","assembly","quality control"],
      service:["customer service","customer support","call center","helpdesk"]
    };
    const expandedTerms = queryTerms.flatMap(term => termAliases[term] || [term]);
    const relevanceScore = job => {
      const hay = haystackFor(job);
      const title = normalizeSmartText(job.jobTitle || "");
      const phraseScore = normalizedQuery && hay.includes(normalizedQuery) ? 30 : 0;
      const titleScore = normalizedQuery && title.includes(normalizedQuery) ? 50 : 0;
      const termHits = expandedTerms.filter(term => hay.includes(normalizeSmartText(term))).length;
      const locationHits = locationWords.filter(term => hay.includes(term)).length;
      return phraseScore + titleScore + (expandedTerms.length ? termHits / expandedTerms.length * 30 : 0) + locationHits * 8;
    };
    // Search synonyms across French, Arabic-normalized, and English job metadata.
    const matchesKeyword = job => !expandedTerms.length || expandedTerms.some(term => haystackFor(job).includes(normalizeSmartText(term)));
    const matchesCountry = job => {
      const geo = normalizeSmartText(job.jobGeo || "");
      if (geo.includes("anywhere") || geo.includes("worldwide") || geo.includes("remote")) return true;
      if (countryTerms.length) return countryTerms.some(country => geo.includes(normalizeSmartText(country)));
      if (locationWords.length) return locationWords.every(word => geo.includes(word));
      return true;
    };
    const matchesSearch = job => matchesKeyword(job) && matchesCountry(job);
    let filtered = items.filter(matchesSearch).sort((a,b) => relevanceScore(b) - relevanceScore(a));
    // The server aggregator already queries and combines all configured providers.
    // Do not run the legacy Jobicy cursor pagination here: its old variables are not in scope.
    const partialMatches = queryTerms.length > 1 && filtered.some(job =>
      queryTerms.some(term => !haystackFor(job).includes(term))
    );
    if (!filtered.length) {
      resultsBox.innerHTML = '<div class="empty-state"><h3>' + workwayCopy("لم نعثر على وظائف مطابقة في المصادر المتصلة","Aucune offre trouvée dans les sources connectées","No matching jobs found in connected sources") + '</h3><p>' + workwayCopy("لا توجد نتائج مطابقة حالياً. جرّب مهنة أخرى أو افتح مواقع الشركاء.","Les sources connectées ne contiennent pas de résultat correspondant. Essayez un autre métier ou ouvrez les sites partenaires.","No matching results are available. Try another job title or visit partner sites.") + '</p><div class="empty-search-actions"><button type="button" class="secondary" onclick="openExternalJobSearch(\'Indeed\')">🔎 Indeed</button> <button type="button" class="secondary" onclick="openExternalJobSearch(\'LinkedIn\')">💼 LinkedIn</button></div><p>' + workwayCopy("المصادر المتاحة حسب التوفر: Jobicy وRemotive وArbeitnow وRemote OK وHimalayas وAdzuna وJooble.","Sources disponibles selon leur état : Jobicy, Remotive, Arbeitnow, Remote OK, Himalayas, Adzuna et Jooble.","Sources when available: Jobicy, Remotive, Arbeitnow, Remote OK, Himalayas, Adzuna and Jooble.") + '</p></div>';
      if (feedback) feedback.textContent = workwayCopy("لم نعثر على وظيفة مطابقة. جرّب مهنة أو موقعاً أو كلمة بحث أخرى.","Aucune offre correspondante dans les sources connectées. Essayez un autre métier, une autre localisation ou un autre mot-clé.","No matching jobs found. Try another job title, location, or keyword.") + (providerSummary ? " "+workwayCopy("المصادر:","Sources :","Sources:")+" " + providerSummary : "");
      return;
    }
    resultsBox.innerHTML = filtered.map((job, index) => {
      const title = esc(job.jobTitle || workwayCopy("وظيفة عن بُعد","Offre à distance","Remote job"));
      const company = esc(job.companyName || workwayCopy("صاحب العمل غير محدد","Employeur non précisé","Employer not specified"));
      const location = esc(job.jobGeo || workwayCopy("الموقع غير محدد","Localisation non précisée","Location not specified"));
      const types = esc(Array.isArray(job.jobType) ? job.jobType.join(", ") : (job.jobType || workwayCopy("غير محدد","Non précisé","Not specified")));
      const industries = esc(Array.isArray(job.jobIndustry) ? job.jobIndustry.join(", ") : (job.jobIndustry || ""));
      const fullDescription = String(job.jobExcerpt || "").replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim().slice(0,8000);
      const excerpt = fullDescription.slice(0,350);
      const date = job.pubDate ? new Date(job.pubDate).toLocaleDateString() : "";
      const href = safeExternalUrl(job.url);
      const sourceHome = ({jobicy:"https://jobicy.com/",remotive:"https://remotive.com/",arbeitnow:"https://www.arbeitnow.com/",remoteok:"https://remoteok.com/",himalayas:"https://himalayas.app/",adzuna:"https://www.adzuna.com/",jooble:"https://jooble.org/"})[job.sourceKey] || "https://www.google.com/";
      const sourceName = esc(job.sourceLabel || "Source externe");
      const openDetailsLabel = workwayCopy("تفاصيل الوظيفة","Détails de l’offre","Job details");
      const closeDetailsLabel = workwayCopy("إخفاء التفاصيل","Masquer les détails","Hide details");
      const detailCopy = esc(fullDescription || workwayCopy("لم يوفّر المصدر وصفاً إضافياً. افتح الإعلان الأصلي لمعرفة الشروط الكاملة.","La source ne fournit pas de description supplémentaire. Ouvrez l’annonce d’origine pour connaître les conditions complètes.","The source did not provide more description. Open the original listing for full requirements."));
      const applyLink = href
        ? '<a class="primary-button" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">'+workwayCopy("التقديم عبر","Postuler sur","Apply on")+' ' + sourceName + ' ↗</a>'
        : '<a class="primary-button" href="https://www.google.com/search?q=' + encodeURIComponent(keyword + " " + location + " " + selectedCountry + " job") + '" target="_blank" rel="noopener noreferrer">'+workwayCopy("البحث عن وظيفة مشابهة","Trouver une annonce similaire","Find a similar job")+' ↗</a>';
      return '<article class="job-card external-job-card"><div class="job-card-title"><h3>' + title + '</h3><span class="match-score">' + sourceName + (job.remote ? " · "+workwayCopy("عن بُعد","À distance","Remote") : "") + '</span></div>' +
        '<div class="job-meta"><span>🏢 ' + company + '</span><span>📍 ' + location + '</span><span>💼 ' + esc(types) + '</span>' +
        (industries ? '<span>🏷️ ' + esc(industries) + '</span>' : '') + (date ? '<span>🗓️ ' + esc(date) + '</span>' : '') + '</div>' +
        '<p>' + esc(excerpt || workwayCopy("راجع تفاصيل الإعلان قبل التقديم.","Consultez les détails avant de postuler.","Review the listing details before applying.")) + '</p>' +
        '<div class="external-job-actions"><button type="button" class="secondary external-job-details-toggle" data-external-detail-toggle aria-expanded="false" aria-controls="externalJobDetails-' + index + '" data-open-label="' + esc(openDetailsLabel) + '" data-close-label="' + esc(closeDetailsLabel) + '">' + esc(openDetailsLabel) + '</button>' + applyLink + '</div>' +
        '<div class="external-job-details" id="externalJobDetails-' + index + '" hidden><h4>' + workwayCopy("تفاصيل الإعلان","Détails de l’annonce","Listing details") + '</h4><p class="external-job-full-description">' + detailCopy + '</p><p class="job-source">' + workwayCopy("هذا إعلان من مصدر خارجي. يتم إكمال التقديم على موقع صاحب الإعلان، وليس داخل WorkWay.","Cette annonce provient d’une source externe. La candidature se termine sur le site d’origine, pas dans WorkWay.","This is an external listing. Complete the application on the source website, not inside WorkWay.") + '</p></div>' +
        '<p class="job-source">'+workwayCopy("المصدر:","Source :","Source:")+' <a href="' + sourceHome + '" target="_blank" rel="noopener noreferrer">' + sourceName + '</a></p></article>';
    }).join("");
    if (resultsBox.dataset.detailsBound !== "true") {
      resultsBox.dataset.detailsBound = "true";
      resultsBox.addEventListener("click", event => {
        const button = event.target.closest?.("[data-external-detail-toggle]");
        if (!button || !resultsBox.contains(button)) return;
        const details = document.getElementById(button.getAttribute("aria-controls"));
        if (!details) return;
        const opening = details.hidden;
        details.hidden = !opening;
        button.setAttribute("aria-expanded", String(opening));
        button.textContent = opening ? button.dataset.closeLabel : button.dataset.openLabel;
      });
    }
    const externalCount = $("externalJobCount");
    if (externalCount) externalCount.textContent = filtered.length + " "+workwayCopy("وظيفة · حتى 7 مصادر","offres · 7 sources max.","jobs · up to 7 sources");
    if (feedback) feedback.textContent = (partialMatches ? workwayCopy("نتائج جزئية تطابق بعض كلمات البحث. ","Résultats partiels correspondant à certains mots de votre recherche. ","Partial results matching some search terms. ") : "") + workwayCopy("تم العثور على ","","Found ") + filtered.length + " " + workwayCopy("وظيفة من مصادر متعددة. التقديم يتم عبر الموقع الأصلي.","offre(s) récupérée(s) depuis plusieurs sources. Les annonces restent externes et la candidature se fait sur le site d’origine.","jobs from multiple sources. Apply on the original website.") + (providerSummary ? " "+workwayCopy("المصادر:","Sources :","Sources:")+" " + providerSummary : "");
  } catch (error) {
    if (requestId !== jobicySearchSequence) return;
    resultsBox.innerHTML = '<div class="empty-state"><h3>' + workwayCopy("البحث الخارجي غير متاح مؤقتاً","La recherche externe est momentanément indisponible","External search is temporarily unavailable") + '</h3><p>' + workwayCopy("تحقق من الاتصال ثم أعد المحاولة أو افتح مواقع الشركاء.","Vérifiez la connexion, puis réessayez ou consultez les sites partenaires.","Check your connection, retry, or visit a partner job site.") + '</p><button type="button" class="secondary" onclick="openExternalJobSearch(\'Indeed\')">Indeed</button> <button type="button" class="secondary" onclick="openExternalJobSearch(\'LinkedIn\')">LinkedIn</button></div>';
    if (feedback) feedback.textContent = workwayCopy("تعذر الاتصال بمصادر الوظائف الخارجية حالياً.","Impossible de contacter le flux externe pour le moment.","Could not contact external job feeds right now.");
  }
}
window.searchJobicyJobs = searchJobicyJobs;

function runSmartSearch(input) {
  const prompt = String(input || "").trim();
  const feedback = $("smartSearchFeedback");
  if (!prompt) {
    if (feedback) feedback.textContent = "Saisissez un métier, un pays ou un mode de travail.";
    $("smartSearchInput")?.focus();
    return;
  }
  let cleaned = normalizeSmartText(prompt);
  const countrySelect = $("countryFilter");
  const countryOptions = countrySelect ? [...countrySelect.options].filter(option => option.value) : [];
  const countryAliases = {
    "France": ["فرنسا", "فرنسي", "فرنسية"],
    "Belgique": ["بلجيكا", "بلجيكي", "بلجيكية"],
    "Allemagne": ["ألمانيا", "المانيا", "ألماني", "الماني"],
    "Espagne": ["إسبانيا", "اسبانيا", "إسباني", "اسباني"],
    "Italie": ["إيطاليا", "ايطاليا"],
    "Portugal": ["البرتغال"],
    "Pays-Bas": ["هولندا"],
    "Suisse": ["سويسرا"],
    "Royaume-Uni": ["بريطانيا", "المملكة المتحدة", "انجلترا", "إنجلترا"],
    "Canada": ["كندا"],
    "États-Unis": ["أمريكا", "الولايات المتحدة"],
    "Irlande": ["إيرلندا", "ايرلندا"],
    "Suède": ["السويد"],
    "Norvège": ["النرويج"],
    "Danemark": ["الدنمارك"],
    "Autriche": ["النمسا"],
    "Pologne": ["بولندا"],
    "Turquie": ["تركيا"],
    "Algérie": ["الجزائر", "الجزاير", "الجزائري", "الجزائرية"],
    "Maroc": ["المغرب", "مغربي", "مغربية"],
    "Tunisie": ["تونس", "تونسي", "تونسية"],
    "Égypte": ["مصر", "مصري", "مصرية"],
    "Arabie saoudite": ["السعودية", "السعوديه", "سعودي", "سعودية"],
    "Émirats arabes unis": ["الإمارات", "الامارات", "الإمارات العربية المتحدة"],
    "Qatar": ["قطر", "قطري", "قطرية"],
    "Koweït": ["الكويت", "كويتي", "كويتية"],
    "Bahreïn": ["البحرين", "بحريني", "بحرينية"],
    "Oman": ["عمان", "عُمان", "عماني", "عمانية"],
    "Jordanie": ["الأردن", "الاردن", "أردني", "اردني"],
    "Liban": ["لبنان", "لبناني", "لبنانية"],
    "Irak": ["العراق", "عراقي", "عراقية"],
    "Libye": ["ليبيا", "ليبي", "ليبية"],
    "Mauritanie": ["موريتانيا", "موريتاني", "موريتانية"],
    "Soudan": ["السودان", "سوداني", "سودانية"],
    "Somalie": ["الصومال", "صومالي", "صومالية"],
    "Syrie": ["سوريا", "سوري", "سورية"],
    "Yémen": ["اليمن", "يمني", "يمنية"],
    "Palestine": ["فلسطين", "فلسطيني", "فلسطينية"],
    "Djibouti": ["جيبوتي"],
    "Comores": ["جزر القمر", "القمر"]
  };
  const sortedCountryOptions = countryOptions.sort((a,b) => b.value.length - a.value.length);
  let countryMatch = sortedCountryOptions.find(option => cleaned.includes(normalizeSmartText(option.value)));
  let matchedCountryTerm = countryMatch ? normalizeSmartText(countryMatch.value) : "";
  if (!countryMatch) {
    outerCountry: for (const option of sortedCountryOptions) {
      for (const alias of (countryAliases[option.value] || [])) {
        const normalizedAlias = normalizeSmartText(alias);
        if (normalizedAlias && cleaned.includes(normalizedAlias)) {
          countryMatch = option;
          matchedCountryTerm = normalizedAlias;
          break outerCountry;
        }
      }
    }
  }
  // Do not depend on the database-populated country dropdown: it can be empty
  // for a new deployment, but external job search must still understand countries.
  if (!countryMatch) {
    const knownCountries = Object.entries(countryAliases)
      .flatMap(([value, aliases]) => [value, ...aliases].map(term => ({ value, term })))
      .sort((a, b) => normalizeSmartText(b.term).length - normalizeSmartText(a.term).length);
    const knownMatch = knownCountries.find(item => {
      const term = normalizeSmartText(item.term);
      return term && cleaned.includes(term);
    });
    if (knownMatch) {
      countryMatch = { value: knownMatch.value };
      matchedCountryTerm = normalizeSmartText(knownMatch.term);
    }
  }
  if (countryMatch) {
    if (countrySelect && [...countrySelect.options].some(option => option.value === countryMatch.value)) {
      countrySelect.value = countryMatch.value;
    }
    cleaned = cleaned.replace(matchedCountryTerm, " ");
  }

  const remoteSelect = $("remoteFilter");
  const remotePatterns = [
    {value:"remote", patterns:["a distance","teletravail","travail a domicile","remote","depuis chez soi"]},
    {value:"hybrid", patterns:["hybride","hybrid"]},
    {value:"onsite", patterns:["presentiel","sur site","sur place"]}
  ];
  for (const mode of remotePatterns) {
    const pattern = mode.patterns.find(term => cleaned.includes(term));
    if (pattern) {
      if (remoteSelect) remoteSelect.value = mode.value;
      cleaned = cleaned.replace(pattern, " ");
      break;
    }
  }

  const ArabicJobAliases = [
    [/سائق(?:ة|ين)?/g, "chauffeur"],
    [/ممرض(?:ة|ين)?/g, "infirmier"],
    [/طباخ(?:ة|ين)?/g, "cuisine"],
    [/فنادق?|فندقة/g, "hôtellerie"],
    [/مطاعم?/g, "restauration"],
    [/عامل(?:ة|ين)?/g, "ouvrier"],
    [/بناء/g, "construction"],
    [/كهربائي(?:ة|ين)?/g, "électricien"],
    [/لحام(?:ة|ين)?/g, "soudeur"],
    [/مبرمج(?:ة|ين)?/g, "informatique"],
    [/محاسب(?:ة|ين)?/g, "comptable"],
    [/تنظيف|نظافة/g, "nettoyage"],
    [/زراعة|فلاحة|مزارع(?:ة|ون|ين)?|عامل(?:ة|ون|ين)?\s+(?:زراع(?:ي|ة)|فلاح(?:ي|ة))/g, "agriculture"],
    [/حصاد|حصاد(?:ة|ون|ين)|قطاف|جني\s+(?:المحاصيل|الثمار)|محاصيل|مواشي|أبقار|غنم|دواجن|بيوت\s+محمي(?:ة|ات)|زراعة\s+عضوي(?:ة|ة)|بستان|بساتين/g, "agriculture"],
    [/عن بُعد|عن بعد/g, "a distance"]
  ];
  for (const [pattern, replacement] of ArabicJobAliases) cleaned = cleaned.replace(pattern, replacement);
  cleaned = cleaned.replace(/\b(je cherche|je veux|recherche|trouver|trouve|emploi|emplois|travail|offre|offres|job|jobs|poste|postes|en|au|aux|dans|pour|avec|de|du|des|la|le|les|un|une|a|et|mon|ma|mes)\b/g, " ")
    .replace(/\s+/g, " ").trim();
  $("search").value = cleaned;
  searchJobs();
  const terms = cleaned.split(/\s+/).filter(Boolean);
  const count = jobs.filter(job => {
    const hay = normalizeSmartText([job.title,job.country,job.city,job.type,job.contract,job.description,job.requirements].join(" "));
    return terms.every(term => hay.includes(term)) &&
      (!countrySelect?.value || job.country === countrySelect.value) &&
      (!remoteSelect?.value || job.remote_type === remoteSelect.value) &&
      (!favoritesOnly || isFavorite(job.id));
  }).length;
  if (!count) {
    // Always try the external feed when internal results are empty, even if
    // internal listings exist for other keywords.
    const queryField = $("externalSearchQuery");
    if (queryField) queryField.value = cleaned || prompt;
    const locationField = $("externalSearchLocation");
    if (locationField && countryMatch && !locationField.value.trim()) locationField.value = countryMatch.value;
    searchJobicyJobs(cleaned || prompt);
    return;
  }
  if (feedback) {
    feedback.replaceChildren();
    if (count) {
      feedback.textContent = "Recherche appliquée : " + count + " offre(s) correspondent à vos critères. Les scores affichés sont des estimations basées sur vos filtres et préférences.";
    } else {
      feedback.append(document.createTextNode("Aucune offre locale ne correspond exactement. Vous pouvez chercher cette requête sur des sites d’emploi externes : "));
      const queryField = $("externalSearchQuery");
      if (queryField) queryField.value = cleaned || prompt;
      const locationField = $("externalSearchLocation");
      if (locationField && countryMatch && !locationField.value.trim()) locationField.value = countryMatch.value;
      const indeedButton = document.createElement("button");
      indeedButton.type = "button";
      indeedButton.className = "secondary";
      indeedButton.textContent = "🔎 Chercher sur Indeed";
      indeedButton.addEventListener("click", () => openExternalJobSearch(countryMatch ? countryMatch.value : "Indeed"));
      const linkedInButton = document.createElement("button");
      linkedInButton.type = "button";
      linkedInButton.className = "secondary";
      linkedInButton.textContent = "💼 Chercher sur LinkedIn";
      linkedInButton.addEventListener("click", () => openExternalJobSearch(countryMatch ? "LinkedInCountry:" + countryMatch.value : "LinkedIn"));
      const jobicyButton = document.createElement("button");
      jobicyButton.type = "button";
      jobicyButton.className = "secondary";
      jobicyButton.textContent = "🌍 Afficher les offres à distance";
      jobicyButton.addEventListener("click", () => searchJobicyJobs(cleaned || prompt));
      feedback.append(document.createElement("br"), indeedButton, document.createTextNode(" "), linkedInButton, document.createTextNode(" "), jobicyButton);
      // Automatically try the remote-jobs feed when the internal catalogue has no match.
      // The external listings remain clearly marked and applications stay on the source site.
      searchJobicyJobs(cleaned || prompt);
    }
  }
  $("offres")?.scrollIntoView({behavior:"smooth",block:"start"});
}
window.runSmartSearch = runSmartSearch;

function bindSmartSearch() {
  const form = $("smartSearchForm");
  if (form && !form.dataset.bound) {
    form.dataset.bound = "1";
    form.addEventListener("submit", event => {
      event.preventDefault();
      runSmartSearch($("smartSearchInput")?.value);
    });
  }
  document.querySelectorAll("[data-smart-query]").forEach(button => {
    if (button.dataset.bound) return;
    button.dataset.bound = "1";
    button.addEventListener("click", () => {
      const prompt = button.dataset.smartQuery || "";
      if ($("smartSearchInput")) $("smartSearchInput").value = prompt;
      runSmartSearch(prompt);
    });
  });
}

const travelItems = {
  fr:["Passeport valide","Visa et autorisation de travail selon les règles officielles","Contrat ou promesse d'embauche","Documents exigés à l'entrée et au travail","Justificatifs de logement","Assurance voyage / santé","Billets et transport vers la destination","Moyens de paiement et budget de départ","Copies numériques et papier des documents","Adresse du logement et itinéraire d'arrivée","Numéros d'urgence et contacts utiles","Vérifier les règles auprès du consulat ou de l'immigration"],
  en:["Valid passport","Visa and work authorization, as required by official rules","Employment contract or job offer","Required entry and work documents","Proof of accommodation","Travel / health insurance","Tickets and onward transport","Payment methods and arrival budget","Digital and paper copies of documents","Accommodation address and arrival route","Emergency numbers and useful contacts","Check requirements with the consulate or immigration authority"],
  ar:["جواز سفر ساري المفعول","التأشيرة وتصريح العمل حسب القوانين الرسمية","عقد العمل أو عرض التوظيف","وثائق الدخول والعمل المطلوبة","إثبات السكن","تأمين السفر أو الصحة","تذاكر السفر ووسائل النقل","وسائل الدفع وميزانية الوصول","نسخ ورقية ورقمية من الوثائق","عنوان السكن وخطة الوصول","أرقام الطوارئ وجهات الاتصال المهمة","تحقق من الشروط لدى القنصلية أو مصلحة الهجرة"]
};

function updateTravelGuide() {
  const country = $("travelCountry")?.value;
  const box = $("travelGuide");
  if (!box) return;
  const lang = getLanguage();
  const labels = {
    fr:{emptyTitle:"Choisissez votre destination",emptyText:"Vous obtiendrez une checklist adaptée à votre départ.",heading:"Checklist avant le départ",reset:"Réinitialiser",tipTitle:"Conseil",tip:"Conservez une copie numérique de vos documents importants dans un espace sécurisé avant votre départ."},
    en:{emptyTitle:"Choose your destination",emptyText:"You'll get a checklist tailored to your trip.",heading:"Pre-departure checklist",reset:"Reset checklist",tipTitle:"Tip",tip:"Keep secure digital copies of your important documents before you travel."},
    ar:{emptyTitle:"اختر وجهتك",emptyText:"ستحصل على قائمة تجهيز مناسبة لرحلتك.",heading:"قائمة التجهيز قبل السفر",reset:"إعادة ضبط القائمة",tipTitle:"نصيحة",tip:"احتفظ بنسخ رقمية آمنة من وثائقك المهمة قبل السفر."}
  }[lang] || {
    emptyTitle:"Choisissez votre destination",emptyText:"Vous obtiendrez une checklist adaptée à votre départ.",heading:"Checklist avant le départ",reset:"Réinitialiser",tipTitle:"Conseil",tip:"Conservez une copie numérique de vos documents importants dans un espace sécurisé avant votre départ."
  };
  if (!country) {
    box.innerHTML = '<div class="travel-empty"><span>🗺️</span><h3>'+labels.emptyTitle+'</h3><p>'+labels.emptyText+'</p></div>';
    updateTravelProgress();
    return;
  }
  const key = "workTravelChecklist_" + country;
  let checked = [];
  try { checked = JSON.parse(localStorage.getItem(key) || "[]"); } catch {}
  const items = travelItems[lang] || travelItems.fr;
  box.innerHTML = `
    <div class="travel-guide-head"><div><span class="eyebrow">GUIDE ${esc(country).toUpperCase()}</span><h3>📋 ${labels.heading}</h3></div><button class="clear-checklist" onclick="clearTravelChecklist()">${labels.reset}</button></div>
    <div class="travel-checklist">${items.map((item,i) => `<label class="check-item"><input type="checkbox" ${checked.includes(i) ? "checked" : ""} onchange="toggleTravelItem(${i})"><span>${esc(item)}</span></label>`).join("")}</div>
    <div class="travel-tips"><strong>💡 ${labels.tipTitle}</strong><p>${labels.tip}</p></div>`;
  updateTravelProgress();
}

function toggleTravelItem(index) {
  const country = $("travelCountry")?.value;
  if (!country) return;
  const key = "workTravelChecklist_" + country;
  let checked = [];
  try { checked = JSON.parse(localStorage.getItem(key) || "[]"); } catch {}
  checked = checked.includes(index) ? checked.filter(x => x !== index) : [...checked, index];
  localStorage.setItem(key, JSON.stringify(checked));
  updateTravelProgress();
}

function clearTravelChecklist() {
  const country = $("travelCountry")?.value;
  if (!country || !confirm(workwayCopy("هل تريد إعادة ضبط قائمة التجهيز؟","Réinitialiser votre checklist ?","Reset your checklist?"))) return;
  localStorage.removeItem("workTravelChecklist_" + country);
  updateTravelGuide();
}

function updateTravelProgress() {
  const country = $("travelCountry")?.value;
  const lang = getLanguage();
  const items = travelItems[lang] || travelItems.fr;
  const total = items.length;
  let count = 0;
  if (country) {
    try {
      const checked = JSON.parse(localStorage.getItem("workTravelChecklist_" + country) || "[]");
      count = Array.isArray(checked) ? new Set(checked.filter(i => Number.isInteger(i) && i >= 0 && i < total)).size : 0;
    } catch {}
  }
  const percent = total ? Math.max(0, Math.min(100, Math.round((count / total) * 100))) : 0;
  if ($("travelProgress")) $("travelProgress").textContent = percent + "%";
  if ($("travelProgressBar")) $("travelProgressBar").style.width = percent + "%";
}

function resetView() {
  $("jobDetailsPanel")?.remove();
  $("search").value = ""; $("countryFilter").value = ""; $("typeFilter").value = ""; if ($("remoteFilter")) $("remoteFilter").value = ""; if ($("currencyFilter")) $("currencyFilter").value = ""; favoritesOnly = false; if ($("favoritesFilter")) $("favoritesFilter").classList.remove("active"); displayJobs(jobs);
  $("offres").scrollIntoView({behavior:"smooth"});
}

async function loadJobs() {
  let result;
  try {
    // A slow or temporarily unreachable database must never hold the entire
    // public app hostage. The global jobs feed remains available as fallback.
    result = await withUiTimeout(
      supabase.from("jobs").select("*").order("id"),
      9000,
      "انتهت مهلة تحميل الوظائف الداخلية."
    );
  } catch (error) {
    result = {data: null, error};
  }
  const {data,error} = result;
  if (error) {
    console.warn("WorkWay: internal job database unavailable; using the public jobs feed.", error);
    jobs = [];
    displayJobs([]);
    await searchJobicyJobs("");
    return;
  }
  const rawJobs = (data || []).filter(job => job.is_active !== false);
  const employerIds = [...new Set(rawJobs.map(job => job.employer_id).filter(Boolean))];

  // Public company details must be loaded for visitors too. Bound each lookup
  // so one slow RPC cannot prevent the job list and dashboard from appearing.
  const companyProfiles = await Promise.all(employerIds.map(async employerId => {
    try {
      const {data: result, error: profileError} = await withUiTimeout(
        supabase.rpc("get_company_public_profile", {company_user_id: employerId}),
        5000,
        "انتهت مهلة تحميل بيانات الشركة."
      );
      if (profileError) throw profileError;
      const company = Array.isArray(result) ? result[0] : result;
      return [employerId, company?.company_name ? company : null];
    } catch (profileError) {
      console.warn("WorkWay: public company profile could not be loaded:", employerId, profileError);
      return [employerId, null];
    }
  }));
  const companyMap = new Map(companyProfiles);
  jobs = rawJobs.map(job => ({...job, profiles: companyMap.get(job.employer_id) || null}));
  populateFilters();
  renderPreferences();
  displayJobs();
  // Global jobs are requested once. Employer status is secondary and must not
  // delay job discovery or the candidate dashboard.
  await searchJobicyJobs("");
  void renderEmployerRequestPanel().catch(error =>
    console.warn("WorkWay: employer request panel could not be loaded.", error)
  );
  renderSearchHistory();
}

window.forgotPassword=forgotPassword; window.renderPasswordRecovery=renderPasswordRecovery; window.exportEmployerApplicationsCSV=exportEmployerApplicationsCSV; window.resetEmployerApplicationFilters=resetEmployerApplicationFilters; window.focusEmployerApplications=focusEmployerApplications; window.toggleEmployerJob=toggleEmployerJob; window.filterEmployerApplications=filterEmployerApplications; window.sortEmployerApplications=sortEmployerApplications; window.renderDashboard=renderDashboard; window.markNotificationRead=markNotificationRead; window.showJob=showJob; window.savePreferences=savePreferences; window.saveEmployerJob=saveEmployerJob; window.editEmployerJob=editEmployerJob; window.resetEmployerJobForm=resetEmployerJobForm; window.deleteEmployerJob=deleteEmployerJob; window.jobMatchScore=jobMatchScore; window.saveSearchHistory=saveSearchHistory; window.useSearchHistory=useSearchHistory; window.clearSearchHistory=clearSearchHistory; window.showNotification=showNotification; window.openApplicationForm=openApplicationForm; window.applyJob=applyJob; window.updateTravelGuide=updateTravelGuide; window.toggleTravelItem=toggleTravelItem; window.clearTravelChecklist=clearTravelChecklist; window.openAccount=openAccount; window.renderAuth=renderAuth; window.logout=logout; window.resetView=resetView; window.runSmartSearch=runSmartSearch; window.openApplicationForm=openApplicationForm; window.showJob=showJob; window.searchJobs=searchJobs; window.openCV=openCV; window.deleteCV=deleteCV; window.toggleFavorite=toggleFavorite; window.toggleFavoritesOnly=toggleFavoritesOnly; window.clearFavorites=clearFavorites; window.updateProfileName=updateProfileName; window.saveCandidateProfile=saveCandidateProfile; window.openApplicationCV=openApplicationCV; window.renderEmployerDashboard=renderEmployerDashboard; window.saveCompanyProfile=saveCompanyProfile; window.renderAdminPanel=renderAdminPanel; window.reviewEmployerRequest=reviewEmployerRequest; window.renderEmployerRequestPanel=renderEmployerRequestPanel; window.showEmployerRequestForm=showEmployerRequestForm; window.showCompanyProfile=showCompanyProfile; window.submitEmployerRequest=submitEmployerRequest; window.renderEmployerRequestPanel=renderEmployerRequestPanel; window.showEmployerRequestForm=showEmployerRequestForm; window.submitEmployerRequest=submitEmployerRequest; window.updateApplicationStatus=updateApplicationStatus; window.markAllNotificationsRead=markAllNotificationsRead; window.withdrawApplication=withdrawApplication;

async function directSignup() {
  const name = document.getElementById("staticAuthName")?.value.trim() || "";
  const email = document.getElementById("staticAuthEmail")?.value.trim().toLowerCase() || "";
  const password = document.getElementById("staticAuthPassword")?.value || "";
  const message = document.getElementById("staticAuthMessage");
  const button = document.getElementById("directSignupButton");
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (message) { message.hidden = true; message.textContent = ""; }
  const validationMessage = !name
    ? workwayCopy("أدخل اسمك الكامل.","Veuillez saisir votre nom complet.","Enter your full name.")
    : !email
      ? workwayCopy("أدخل بريدك الإلكتروني.","Veuillez saisir votre adresse e-mail.","Enter your email address.")
      : !validEmail
        ? workwayCopy("صيغة البريد الإلكتروني غير صحيحة. تحقق منه.","L’adresse e-mail semble incorrecte. Vérifiez-la.","The email address looks invalid. Please check it.")
        : password.length < 6
          ? workwayCopy("يجب أن تتكون كلمة المرور من 6 أحرف على الأقل.","Le mot de passe doit contenir au moins 6 caractères.","Password must contain at least 6 characters.")
          : "";
  if (validationMessage) {
    if (message) { message.textContent = validationMessage; message.hidden = false; }
    return false;
  }
  if (button) {
    button.disabled = true;
    button.textContent = workwayCopy("جارٍ إنشاء الحساب…","Création du compte…","Creating account…");
  }
  try {
    if (!supabase) await loadSupabaseClient();
    if (!supabase) throw new Error(workwayCopy("خدمة الحساب غير متاحة. تحقق من الاتصال ثم أعد المحاولة.","Service de compte indisponible. Vérifiez la connexion puis réessayez.","Account service is unavailable. Check your connection and try again."));
    const { data, error } = await supabase.auth.signUp({
      email, password,
      options: { data: { full_name: name }, emailRedirectTo: window.location.origin + window.location.pathname }
    });
    if (error) throw error;
    if (data?.session) {
      await renderDashboard();
    } else {
      const existingAccount = data?.user && Array.isArray(data.user.identities) && data.user.identities.length === 0;
      const notice = existingAccount
        ? workwayCopy("قد يكون هذا البريد مرتبطًا بحساب موجود. جرّب تسجيل الدخول أو أعد إرسال رسالة التأكيد.","Cette adresse est peut-être déjà associée à un compte. Essayez de vous connecter ou renvoyez l’e-mail de confirmation.","This email may already belong to an account. Try signing in or resend the confirmation email.")
        : workwayCopy("تم إنشاء الحساب. افحص بريدك الوارد ومجلد الرسائل غير المرغوب فيها لتأكيده.","Compte créé. Vérifiez votre boîte de réception et vos courriers indésirables pour confirmer votre adresse.","Account created. Check your inbox and spam folder to confirm your email.");
      renderAuth("login", notice);
      const emailField = $("authEmail");
      if (emailField) emailField.value = email;
      showResendConfirmation(email);
    }
  } catch (error) {
    if (message) { message.textContent = friendlyAuthError(error); message.hidden = false; }
  } finally {
    if (button) {
      button.disabled = false;
      button.textContent = workwayCopy("إنشاء حساب","Créer mon compte","Create account");
    }
  }
  return false;
}
window.directSignup = directSignup;

function bindStaticAuth() {
  const form = $("staticAuthForm");
  const button = $("directSignupButton");
  const loginButton = $("staticLoginButton");
  if (form && !form.dataset.bound) {
    form.dataset.bound = "1";
    form.addEventListener("submit", async event => {
      event.preventDefault();
      await directSignup();
    });
  }
  // Fallback for mobile browsers where the form submit interaction can be swallowed.
  if (button && !button.dataset.clickBound) {
    button.dataset.clickBound = "1";
    button.addEventListener("click", async event => {
      event.preventDefault();
      await directSignup();
    });
  }
  if (loginButton && !loginButton.dataset.bound) {
    loginButton.dataset.bound = "1";
    loginButton.addEventListener("click", () => renderAuth("login"));
  }
}

let appInitialized = false;
async function initializeApp() {
  if (appInitialized) return;
  appInitialized = true;
  try {
    checkLocalPythonBridge();
    // Apply language, document direction and translations through one guarded path.
    // The page remains visible if an individual legacy label cannot be translated.
    setLanguage(getLanguage());
    bindStaticAuth();
    bindSmartSearch();
    handleAuthRedirectError();
    // Remove the temporary startup banner once the page UI and handlers are ready.
    // Leaving a fixed diagnostic banner visible would cover the mobile navigation.
    const startupStatus = $("workway-startup-status");
    if (startupStatus) startupStatus.remove();
    await loadSupabaseClient();
    if (!supabase) {
      const message = $("staticAuthMessage");
      if (message) {
        message.textContent = "تعذر الاتصال بخدمة الحسابات. سيتم محاولة عرض الوظائف العامة من مصدر خارجي.";
        message.hidden = false;
      }
      jobs = [];
      displayJobs([]);
      await searchJobicyJobs("");
      return;
    }
    // Keep auth callbacks synchronous: do not call Supabase APIs from inside
    // onAuthStateChange, because doing so can re-enter the auth lock and stall
    // dashboard loading on mobile browsers.
    supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY") {
        setTimeout(() => renderPasswordRecovery(), 0);
        return;
      }
      if (session && (event === "SIGNED_IN" || event === "INITIAL_SESSION")) {
        setTimeout(() => { void renderDashboard(); }, 0);
        return;
      }
      if (!session && event === "SIGNED_OUT") renderAuth("login");
    });
    await loadJobs();
    // loadJobs already starts the public global feed for both populated and
    // empty internal databases. Do not issue a second identical request here.
    const user = await currentUser();
    if (user) await renderDashboard();
  } catch (error) {
    console.error("WorkWay initialization failed:", error);
    const message = $("staticAuthMessage");
    if (message) {
      message.textContent = "Le formulaire a rencontré un problème technique. Actualisez la page et réessayez. Si le problème continue, ouvrez le site dans Chrome.";
      message.hidden = false;
    }
  }
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeApp, { once: true });
} else {
  initializeApp();
}

function openExternalJobSearch(country) {
  const query = (document.getElementById("externalSearchQuery")?.value || document.getElementById("search")?.value || "").trim();
  const location = (document.getElementById("externalSearchLocation")?.value || "").trim();
  const selectedCountry = document.getElementById("countryFilter")?.value || "";
  const countryMap = {Belgique:"Belgium",France:"France",Espagne:"Spain",Allemagne:"Germany",Italie:"Italy","Pays-Bas":"Netherlands",Suisse:"Switzerland","Royaume-Uni":"United Kingdom",Irlande:"Ireland",Canada:"Canada",Australie:"Australia","Nouvelle-Zélande":"New Zealand",Portugal:"Portugal","États-Unis":"United States","Émirats arabes unis":"United Arab Emirates","Arabie saoudite":"Saudi Arabia",Qatar:"Qatar",Maroc:"Morocco",Tunisie:"Tunisia",Égypte:"Egypt","Afrique du Sud":"South Africa",Japon:"Japan","Corée du Sud":"South Korea",Chine:"China",Inde:"India",Singapour:"Singapore",Brésil:"Brazil",Mexique:"Mexico",Argentine:"Argentina",Turquie:"Turkey",Suède:"Sweden",Norvège:"Norway",Danemark:"Denmark",Finlande:"Finland",Autriche:"Austria",Pologne:"Poland",Tchéquie:"Czechia",Grèce:"Greece",Roumanie:"Romania",Hongrie:"Hungary",Algérie:"Algeria",الجزائر:"Algeria",البحرين:"Bahrain",جزر_القمر:"Comoros",جيبوتي:"Djibouti",مصر:"Egypt",العراق:"Iraq",الأردن:"Jordan",الكويت:"Kuwait",لبنان:"Lebanon",ليبيا:"Libya",موريتانيا:"Mauritania",المغرب:"Morocco",عُمان:"Oman",فلسطين:"Palestine",قطر:"Qatar",السعودية:"Saudi Arabia",الصومال:"Somalia",السودان:"Sudan",سوريا:"Syria",تونس:"Tunisia",الإمارات:"United Arab Emirates",اليمن:"Yemen",Chili:"Chile",Colombie:"Colombia",Pérou:"Peru",إندونيسيا:"Indonesia",Indonésie:"Indonesia",Thaïlande:"Thailand",Malaisie:"Malaysia",Vietnam:"Vietnam",Philippines:"Philippines",Pakistan:"Pakistan",Bangladesh:"Bangladesh",Nigéria:"Nigeria",Kenya:"Kenya",Ghana:"Ghana",Sénégal:"Senegal","Côte d’Ivoire":"Ivory Coast",Éthiopie:"Ethiopia",Oman:"Oman",Bahreïn:"Bahrain",Koweït:"Kuwait",Islande:"Iceland",Croatie:"Croatia",Slovaquie:"Slovakia",Bulgarie:"Bulgaria",Serbie:"Serbia",Ukraine:"Ukraine"};
  const requestedCountry = country.startsWith("LinkedInCountry:") ? country.slice("LinkedInCountry:".length) : country;
  const chosenCountry = countryMap[requestedCountry] || countryMap[selectedCountry] || "";
  let url = "";
  if (country === "EURES") {
    const params = new URLSearchParams();
    if (query) params.set("keywords", query);
    if (location || chosenCountry) params.set("location", location || chosenCountry);
    url = "https://eures.europa.eu/search-for-jobs_en" + (params.size ? "?" + params.toString() : "");
  } else if (country === "LinkedIn" || country.startsWith("LinkedInCountry:")) {
    const params = new URLSearchParams({keywords: query || "jobs abroad"});
    if (location || chosenCountry) params.set("location", location || chosenCountry);
    url = "https://www.linkedin.com/jobs/search/?" + params.toString();
  } else if (country === "UN") {
    url = "https://careers.un.org/";
  } else {
    // Use the standard Indeed search endpoint; it is more robust than country-specific legacy URL paths.
    const hostMap = {France:"fr.indeed.com",Belgique:"be.indeed.com",Espagne:"es.indeed.com",Allemagne:"de.indeed.com",Italie:"it.indeed.com","Pays-Bas":"nl.indeed.com",Suisse:"ch.indeed.com","Royaume-Uni":"uk.indeed.com",Irlande:"ie.indeed.com",Canada:"ca.indeed.com",Australie:"au.indeed.com",Portugal:"pt.indeed.com","États-Unis":"www.indeed.com"};
    const host = hostMap[country] || hostMap[selectedCountry] || "www.indeed.com";
    url = "https://" + host + "/jobs";
    const params = [];
    if (query) params.push("q=" + encodeURIComponent(query));
    if (location || chosenCountry) params.push("l=" + encodeURIComponent(location || chosenCountry));
    if (params.length) url += "?" + params.join("&");
  }
  if (!url) {
    alert("Choisissez un pays ou utilisez EURES, LinkedIn ou Indeed.");
    return;
  }
  // Same-tab navigation is more reliable on mobile browsers and avoids blocked popups.
  try {
    window.location.assign(url);
  } catch (error) {
    window.location.href = url;
  }
}
function setWorldCountryForSearch(country) {
  const locationInput = document.getElementById("externalSearchLocation");
  if (locationInput) locationInput.value = country || "";
}
function searchSelectedWorldCountry() {
  const country = document.getElementById("worldCountrySelect")?.value || "";
  const queryInput = document.getElementById("externalSearchQuery");
  if (!country) {
    alert("اختر الدولة أولاً.");
    return;
  }
  setWorldCountryForSearch(country);
  // Search a broad job portal using the selected country as the location filter.
  openExternalJobSearch("IndeedPays");
}
function openWorldJobSource(source) {
  const role = (document.getElementById("externalSearchQuery")?.value || document.getElementById("search")?.value || "").trim();
  const city = (document.getElementById("externalSearchLocation")?.value || "").trim();
  const country = (document.getElementById("worldCountrySelect")?.value || document.getElementById("countryFilter")?.value || "").trim();
  const preference = (document.getElementById("jobSearchPreference")?.value || "").trim();
  const terms = [role, preference, city, country].filter(Boolean).join(" ");
  if (!role && !country && !city) {
    alert("اكتب مهنة أو اختر دولة أو أدخل مدينة/منطقة أولاً.");
    return;
  }
  let url = "";
  if (source === "Google") url = "https://www.google.com/search?q=" + encodeURIComponent("jobs " + terms);
  else if (source === "Jooble") url = "https://jooble.org/SearchResult?" + new URLSearchParams({keywords:role || "jobs",location:city || country}).toString();
  else if (source === "LinkedIn") url = "https://www.linkedin.com/jobs/search/?" + new URLSearchParams({keywords:role || "jobs",location:city || country}).toString();
  else if (source === "Glassdoor") url = "https://www.glassdoor.com/Job/jobs.htm?" + new URLSearchParams({"sc.keyword":role || "jobs",locT:"C",locId:"",locName:city || country}).toString();
  else if (source === "Visa") url = "https://www.google.com/search?q=" + encodeURIComponent("jobs " + (role || "") + " in " + (city || country) + " work visa sponsorship official");
  else if (source === "Indeed") url = "https://www.indeed.com/jobs?" + new URLSearchParams({q:role || "jobs",l:city || country}).toString();
  else if (source === "EURES") url = "https://eures.europa.eu/search-for-jobs_en?" + new URLSearchParams({keywords:role || "jobs",location:city || country}).toString();
  if (url) window.location.assign(url);
}
window.openWorldJobSource = openWorldJobSource;

window.setWorldCountryForSearch = setWorldCountryForSearch;
window.searchSelectedWorldCountry = searchSelectedWorldCountry;


// Search the user's role, location and work-condition preference on additional
// international job portals. These links open external searches, not direct job feeds.
function openGlobalJobPortal(source) {
  const role = (document.getElementById("externalSearchQuery")?.value || document.getElementById("search")?.value || "").trim();
  const city = (document.getElementById("externalSearchLocation")?.value || "").trim();
  const country = (document.getElementById("worldCountrySelect")?.value || document.getElementById("countryFilter")?.value || "").trim();
  const preference = (document.getElementById("jobSearchPreference")?.value || "").trim();
  const urls = {
    Google:"https://www.google.com/search?q="+encodeURIComponent("jobs "+[role,preference,city,country].filter(Boolean).join(" ")),
    Jooble:"https://jooble.org/SearchResult?"+new URLSearchParams({keywords:role||"jobs",location:city||country}),
    Glassdoor:"https://www.glassdoor.com/Job/jobs.htm?"+new URLSearchParams({"sc.keyword":role||"jobs",locName:city||country}),
    RemoteOK:"https://remoteok.com/?"+new URLSearchParams({search:role||preference}),
    WeWorkRemotely:"https://weworkremotely.com/remote-jobs/search?"+new URLSearchParams({term:role||preference}),
    Wellfound:"https://wellfound.com/jobs?"+new URLSearchParams({role:role,location:city||country}),
    Jobicy:"https://jobicy.com/jobs?"+new URLSearchParams({search:role||preference}),
    UNJobs:"https://unjobs.org/search/"+encodeURIComponent(role||preference||"jobs"),
    ReliefWeb:"https://reliefweb.int/jobs?"+new URLSearchParams({search:role||preference,location:country||city}),
    Devex:"https://www.devex.com/jobs/search?"+new URLSearchParams({query:role||preference,location:city||country}),
    JobBankCanada:"https://www.jobbank.gc.ca/jobsearch/jobsearch?"+new URLSearchParams({searchstring:role,locationstring:city||country}),
    FranceTravail:"https://candidat.francetravail.fr/offres/recherche?"+new URLSearchParams({motsCles:role,lieu:city||country}),
    Bayt:"https://www.google.com/search?q="+encodeURIComponent("site:bayt.com jobs "+[role,city,country].filter(Boolean).join(" ")),
    GulfTalent:"https://www.google.com/search?q="+encodeURIComponent("site:gulftalent.com jobs "+[role,city,country].filter(Boolean).join(" ")),
    Naukri:"https://www.google.com/search?q="+encodeURIComponent("site:naukri.com jobs "+[role,city,country].filter(Boolean).join(" ")),
    Reed:"https://www.google.com/search?q="+encodeURIComponent("site:reed.co.uk jobs "+[role,city,country].filter(Boolean).join(" ")),
    Careerjet:"https://www.google.com/search?q="+encodeURIComponent("site:careerjet.com jobs "+[role,city,country].filter(Boolean).join(" ")),
    Adzuna:"https://www.google.com/search?q="+encodeURIComponent("site:adzuna.com jobs "+[role,city,country].filter(Boolean).join(" ")),
    USAJobs:"https://www.usajobs.gov/Search/Results?"+new URLSearchParams({k:role||"jobs",l:city||country}),
    Bundesagentur:"https://www.arbeitsagentur.de/jobsuche/suche?"+new URLSearchParams({was:role||"jobs",wo:city||country})
  };
  const url=urls[source];
  if(!url){alert("مصدر البحث غير معروف.");return;}
  // Keep the WorkWay session open while the user compares external job sources.
  // This function is called from a direct user click, so opening a new tab is permitted.
  window.open(url, "_blank", "noopener,noreferrer");
}
window.openGlobalJobPortal = openGlobalJobPortal;

window.openExternalJobSearch = openExternalJobSearch;

// Publish the module-ready signal only after the complete module has evaluated.
window.__WORKWAY_MODULE_LOADED__ = true;
window.optimizeCandidateProfile = optimizeCandidateProfile;

// Let the HTML startup watchdog know that this ES module parsed successfully.
window.__WORKWAY_MODULE_LOADED__ = true;

/* WorkWay specialty-focused sector cards */
(function(){const sectors={
 agriculture:{portals:['Google','Jooble','JobBankCanada','FranceTravail'],label:"🌾 الفلاحة والزراعة",terms:["عامل زراعي","حصاد","قطف الفواكه","مزارع","تربية المواشي","دواجن","سائق جرار","بيوت محمية","الري والسقي","فرز وتعبئة","بستان","مساعد زراعي"]},
 hotel:{portals:['Google','Jooble','Glassdoor','FranceTravail'],label:"🏨 الفنادق والضيافة",terms:["استقبال فندق","Housekeeping","عامل غرف","مدير فندق","حارس فندق","Concierge","صيانة فندق"]},
 restaurant:{portals:['Google','Jooble','Glassdoor','FranceTravail'],label:"🍽️ المطاعم والمطبخ",terms:["Chef de rang","نادل","طباخ","Chef","مساعد مطبخ","غسيل الصحون","خباز","Barista"]},
 construction:{portals:['Google','Jooble','Glassdoor','JobBankCanada'],label:"🏗️ البناء والأشغال",terms:["عامل بناء","كهربائي","لحام","سباك","دهان","نجار","عامل خرسانة","صيانة"]},
 transport:{portals:['Google','Jooble','Glassdoor','JobBankCanada'],label:"🚚 النقل واللوجستيك",terms:["سائق شاحنة","سائق حافلة","سائق توصيل","سائق خاص","عامل مخازن","لوجستيك"]},
 it:{portals:['Google','Jooble','RemoteOK','WeWorkRemotely','Wellfound','Jobicy'],label:"💻 التقنية",terms:["مبرمج","دعم فني","شبكات","تطوير ويب","اختبار برمجيات","ذكاء اصطناعي"]},
 health:{portals:['Google','Jooble','Glassdoor','UNJobs','ReliefWeb'],label:"🩺 الصحة والرعاية",terms:["ممرض","مساعد طبي","رعاية كبار السن","مساعد رعاية","مخبري"]},
 cleaning:{portals:['Google','Jooble','Glassdoor','FranceTravail'],label:"🧹 التنظيف والخدمات",terms:["عامل تنظيف","تنظيف فنادق","تنظيف مكاتب","عامل مرافق","غسيل وكي"]},
 factory:{portals:['Google','Jooble','Glassdoor','JobBankCanada'],label:"🏭 المصانع والإنتاج",terms:["عامل إنتاج","عامل مخزن","تعبئة","مراقبة جودة","مشغل آلة"]},
 admin:{portals:['Google','Jooble','Glassdoor','JobBankCanada'],label:"📊 الإدارة والمالية",terms:["محاسب","مساعد إداري","سكرتير","موارد بشرية","خدمة زبائن"]},
 retail:{portals:['Google','Jooble','Glassdoor','JobBankCanada'],label:"🛍️ التجارة والمبيعات",terms:["بائع","موظف متجر","كاشير","مندوب مبيعات","خدمة زبائن"]},
 education:{portals:['Google','Jooble','Glassdoor','UNJobs'],label:"📚 التعليم والتدريب",terms:["معلم","مدرس لغة","مدرب","مساعد تربوي"]},
 security:{portals:['Google','Jooble','Glassdoor','JobBankCanada'],label:"🛡️ الأمن والحراسة",terms:["حارس أمن","مراقب","أمن مواقع","استقبال أمني"]},
 beauty:{portals:['Google','Jooble','Glassdoor','FranceTravail'],label:"💇 التجميل والعناية",terms:["حلاق","تجميل","مصفف شعر","عناية شخصية"]},
 fishing:{portals:['Google','Jooble','Glassdoor','JobBankCanada'],label:"🐟 الصيد البحري",terms:["عامل صيد","بحار","معالجة الأسماك","عامل ميناء"]},
 maintenance:{portals:['Google','Jooble','Glassdoor','JobBankCanada'],label:"🔧 الصيانة والحرف",terms:["ميكانيكي","فني صيانة","نجار","إصلاح أجهزة","عامل ورشة"]}
};
const sectorTermTranslations={
"عامل زراعي":{ar:"عامل زراعي",fr:"ouvrier agricole",en:"farm worker"},
"حصاد":{ar:"حصاد",fr:"récolte agricole",en:"harvest worker"},
"قطف الفواكه":{ar:"قطف الفواكه",fr:"cueilleur de fruits",en:"fruit picker"},
"مزارع":{ar:"مزارع",fr:"agriculteur",en:"farmer"},
"تربية المواشي":{ar:"تربية المواشي",fr:"élevage",en:"livestock worker"},
"دواجن":{ar:"دواجن",fr:"élevage de volailles",en:"poultry worker"},
"سائق جرار":{ar:"سائق جرار",fr:"conducteur de tracteur",en:"tractor driver"},
"بيوت محمية":{ar:"بيوت محمية",fr:"serres agricoles",en:"greenhouse worker"},
"الري والسقي":{ar:"الري والسقي",fr:"irrigation agricole",en:"irrigation worker"},
"فرز وتعبئة":{ar:"فرز وتعبئة",fr:"tri et conditionnement",en:"sorting and packing"},
"بستان":{ar:"بستان",fr:"jardinier",en:"orchard worker"},
"مساعد زراعي":{ar:"مساعد زراعي",fr:"assistant agricole",en:"farm assistant"},
"استقبال فندق":{ar:"استقبال فندق",fr:"réceptionniste d’hôtel",en:"hotel receptionist"},
"Housekeeping":{ar:"Housekeeping",fr:"femme/valet de chambre",en:"housekeeper"},
"عامل غرف":{ar:"عامل غرف",fr:"employé d’étage",en:"room attendant"},
"مدير فندق":{ar:"مدير فندق",fr:"directeur d’hôtel",en:"hotel manager"},
"حارس فندق":{ar:"حارس فندق",fr:"veilleur de nuit",en:"hotel night auditor"},
"Concierge":{ar:"Concierge",fr:"concierge d’hôtel",en:"hotel concierge"},
"صيانة فندق":{ar:"صيانة فندق",fr:"maintenance hôtelière",en:"hotel maintenance"},
"Chef de rang":{ar:"Chef de rang",fr:"chef de rang",en:"head waiter"},
"نادل":{ar:"نادل",fr:"serveur",en:"waiter"},
"طباخ":{ar:"طباخ",fr:"cuisinier",en:"cook"},
"Chef":{ar:"Chef",fr:"chef cuisinier",en:"head chef"},
"مساعد مطبخ":{ar:"مساعد مطبخ",fr:"commis de cuisine",en:"kitchen assistant"},
"غسيل الصحون":{ar:"غسيل الصحون",fr:"plongeur",en:"dishwasher"},
"خباز":{ar:"خباز",fr:"boulanger",en:"baker"},
"Barista":{ar:"Barista",fr:"barista",en:"barista"},
"عامل بناء":{ar:"عامل بناء",fr:"ouvrier du bâtiment",en:"construction worker"},
"كهربائي":{ar:"كهربائي",fr:"électricien",en:"electrician"},
"لحام":{ar:"لحام",fr:"soudeur",en:"welder"},
"سباك":{ar:"سباك",fr:"plombier",en:"plumber"},
"دهان":{ar:"دهان",fr:"peintre en bâtiment",en:"painter"},
"نجار":{ar:"نجار",fr:"menuisier",en:"carpenter"},
"عامل خرسانة":{ar:"عامل خرسانة",fr:"coffreur",en:"concrete worker"},
"صيانة":{ar:"صيانة",fr:"technicien de maintenance",en:"maintenance worker"},
"سائق شاحنة":{ar:"سائق شاحنة",fr:"chauffeur poids lourd",en:"truck driver"},
"سائق حافلة":{ar:"سائق حافلة",fr:"chauffeur de bus",en:"bus driver"},
"سائق توصيل":{ar:"سائق توصيل",fr:"livreur",en:"delivery driver"},
"سائق خاص":{ar:"سائق خاص",fr:"chauffeur privé",en:"private driver"},
"عامل مخازن":{ar:"عامل مخازن",fr:"agent de magasin",en:"warehouse worker"},
"لوجستيك":{ar:"لوجستيك",fr:"logistique",en:"logistics"},
"مبرمج":{ar:"مبرمج",fr:"développeur",en:"software developer"},
"دعم فني":{ar:"دعم فني",fr:"support technique",en:"IT support"},
"شبكات":{ar:"شبكات",fr:"administrateur réseau",en:"network technician"},
"تطوير ويب":{ar:"تطوير ويب",fr:"développeur web",en:"web developer"},
"اختبار برمجيات":{ar:"اختبار برمجيات",fr:"testeur logiciel",en:"software tester"},
"ذكاء اصطناعي":{ar:"ذكاء اصطناعي",fr:"intelligence artificielle",en:"AI specialist"},
"ممرض":{ar:"ممرض",fr:"infirmier",en:"nurse"},
"مساعد طبي":{ar:"مساعد طبي",fr:"assistant médical",en:"medical assistant"},
"رعاية كبار السن":{ar:"رعاية كبار السن",fr:"aide aux personnes âgées",en:"elderly care worker"},
"مساعد رعاية":{ar:"مساعد رعاية",fr:"aide-soignant",en:"care assistant"},
"مخبري":{ar:"مخبري",fr:"technicien de laboratoire",en:"lab technician"},
"عامل تنظيف":{ar:"عامل تنظيف",fr:"agent de nettoyage",en:"cleaner"},
"تنظيف فنادق":{ar:"تنظيف فنادق",fr:"nettoyage hôtelier",en:"hotel cleaner"},
"تنظيف مكاتب":{ar:"تنظيف مكاتب",fr:"nettoyage de bureaux",en:"office cleaner"},
"عامل مرافق":{ar:"عامل مرافق",fr:"agent de services généraux",en:"facilities worker"},
"غسيل وكي":{ar:"غسيل وكي",fr:"blanchisserie et repassage",en:"laundry attendant"},
"عامل إنتاج":{ar:"عامل إنتاج",fr:"agent de production",en:"production worker"},
"عامل مخزن":{ar:"عامل مخزن",fr:"magasinier",en:"stockroom worker"},
"تعبئة":{ar:"تعبئة",fr:"conditionnement",en:"packing operative"},
"مراقبة جودة":{ar:"مراقبة جودة",fr:"contrôle qualité",en:"quality control"},
"مشغل آلة":{ar:"مشغل آلة",fr:"conducteur de machine",en:"machine operator"},
"محاسب":{ar:"محاسب",fr:"comptable",en:"accountant"},
"مساعد إداري":{ar:"مساعد إداري",fr:"assistant administratif",en:"administrative assistant"},
"سكرتير":{ar:"سكرتير",fr:"secrétaire",en:"secretary"},
"موارد بشرية":{ar:"موارد بشرية",fr:"ressources humaines",en:"human resources"},
"خدمة زبائن":{ar:"خدمة زبائن",fr:"service client",en:"customer service"},
"بائع":{ar:"بائع",fr:"vendeur",en:"sales assistant"},
"موظف متجر":{ar:"موظف متجر",fr:"employé de magasin",en:"store associate"},
"كاشير":{ar:"كاشير",fr:"caissier",en:"cashier"},
"مندوب مبيعات":{ar:"مندوب مبيعات",fr:"commercial",en:"sales representative"},
"معلم":{ar:"معلم",fr:"enseignant",en:"teacher"},
"مدرس لغة":{ar:"مدرس لغة",fr:"professeur de langues",en:"language teacher"},
"مدرب":{ar:"مدرب",fr:"formateur",en:"trainer"},
"مساعد تربوي":{ar:"مساعد تربوي",fr:"assistant éducatif",en:"teaching assistant"},
"حارس أمن":{ar:"حارس أمن",fr:"agent de sécurité",en:"security guard"},
"مراقب":{ar:"مراقب",fr:"agent de surveillance",en:"security monitor"},
"أمن مواقع":{ar:"أمن مواقع",fr:"sécurité de chantier",en:"site security"},
"استقبال أمني":{ar:"استقبال أمني",fr:"accueil et sécurité",en:"security receptionist"},
"حلاق":{ar:"حلاق",fr:"coiffeur",en:"barber"},
"تجميل":{ar:"تجميل",fr:"esthétique",en:"beautician"},
"مصفف شعر":{ar:"مصفف شعر",fr:"coiffeur styliste",en:"hair stylist"},
"عناية شخصية":{ar:"عناية شخصية",fr:"soins personnels",en:"personal care assistant"},
"عامل صيد":{ar:"عامل صيد",fr:"ouvrier de pêche",en:"fishing worker"},
"بحار":{ar:"بحار",fr:"marin",en:"seafarer"},
"معالجة الأسماك":{ar:"معالجة الأسماك",fr:"transformation du poisson",en:"fish processor"},
"عامل ميناء":{ar:"عامل ميناء",fr:"docker",en:"port worker"},
"ميكانيكي":{ar:"ميكانيكي",fr:"mécanicien",en:"mechanic"},
"فني صيانة":{ar:"فني صيانة",fr:"technicien de maintenance",en:"maintenance technician"},
"إصلاح أجهزة":{ar:"إصلاح أجهزة",fr:"réparateur d’appareils",en:"appliance repair technician"},
"عامل ورشة":{ar:"عامل ورشة",fr:"ouvrier d’atelier",en:"workshop operative"}
};
// Publish the translation dictionary for the global helper used by all UI modules.
window.__WORKWAY_SECTOR_TRANSLATIONS__ = sectorTermTranslations;
let activeSectorTerm="",activeSectorBaseTerm="";const hub=document.getElementById("workSectorHub");if(!hub)return;hub.addEventListener("click",function(e){const card=e.target.closest("[data-work-sector]");if(card){const data=sectors[card.dataset.workSector];if(!data)return;const panel=document.getElementById("sectorSpecialties");panel.hidden=false;panel.dataset.sectorKey=card.dataset.workSector;document.getElementById("sectorSpecialtyTitle").textContent=data.label+" — اختر التخصص";translateSectorHub(getLanguage());const list=document.getElementById("sectorSpecialtyChips");list.replaceChildren();data.terms.forEach(function(term){const b=document.createElement("button");b.type="button";b.className="sector-chip";b.dataset.baseTerm=term;b.dataset.searchTerm=window.localizeSectorTerm(term,getLanguage());b.textContent=window.localizeSectorTerm(term,getLanguage());b.addEventListener("click",function(){activeSectorBaseTerm=b.dataset.baseTerm;activeSectorTerm=window.localizeSectorTerm(activeSectorBaseTerm,getLanguage());const input=document.getElementById("search");if(input)input.value=activeSectorTerm;const smart=document.getElementById("smartSearchInput");if(smart)smart.value=activeSectorTerm;const ext=document.getElementById("externalSearchQuery");if(ext)ext.value=activeSectorTerm;if(typeof window.runSmartSearch==="function")window.runSmartSearch(activeSectorTerm);else if(typeof window.searchJobs==="function")window.searchJobs(true);document.getElementById("offres")?.scrollIntoView({behavior:"smooth",block:"start"});});list.appendChild(b);});const portalWrap=document.createElement("div");portalWrap.className="sector-portals";const portalCopy={ar:["🌐 مواقع البحث حسب المجال","روابط مباشرة للبحث عن هذا التخصص"],fr:["🌐 Sites d’emploi par secteur","Liens de recherche pour cette spécialité"],en:["🌐 Job sites for this sector","Direct search links for this specialty"]};const portalText=portalCopy[getLanguage()]||portalCopy.fr;portalWrap.innerHTML='<h4>'+portalText[0]+'</h4><p>'+portalText[1]+'</p>';const portalList=document.createElement("div");portalList.className="sector-chip-list";data.portals.forEach(function(source){const pb=document.createElement("button");pb.type="button";pb.className="sector-chip sector-portal-button";pb.textContent=source;pb.addEventListener("click",function(){const selected=activeSectorBaseTerm?window.localizeSectorTerm(activeSectorBaseTerm,getLanguage()):window.localizeSectorTerm(data.terms[0],getLanguage());const q=document.getElementById("externalSearchQuery");if(q)q.value=selected;const basic=document.getElementById("search");if(basic)basic.value=selected;const smart=document.getElementById("smartSearchInput");if(smart)smart.value=selected;if(typeof window.openGlobalJobPortal==="function")window.openGlobalJobPortal(source);else alert("روابط البحث ستتوفر بعد تحميل التطبيق.");});portalList.appendChild(pb);});portalWrap.appendChild(portalList);const oldPortals=panel.querySelector(".sector-portals");if(oldPortals)oldPortals.remove();panel.appendChild(portalWrap);panel.scrollIntoView({behavior:"smooth",block:"nearest"});return;}if(e.target.closest("#sectorClose"))document.getElementById("sectorSpecialties").hidden=true;});})();

// Localize sector labels and specialty search terms for Arabic, French and English.
function translateSectorHub(lang){
  const copy={
    ar:{title:"اختر مجال عملك",intro:"كل مجال له واجهة وتخصصات خاصة لتسهيل البحث عن الوظائف.",eyebrow:"العمل حسب التخصص",cardNotes:["حصاد · مزارع · مواشي · جرارات","استقبال · غرف · حجوزات · إدارة","طباخ · نادل · Chef de rang","بناء · كهرباء · لحام · صيانة","سائق · شاحنات · توصيل · مخازن","برمجة · دعم · شبكات · AI","تمريض · رعاية · مساعد طبي","تنظيف · مرافق · غسيل","إنتاج · تعبئة · جودة · مخازن","مكاتب · محاسبة · موارد بشرية","متاجر · بيع · خدمة الزبائن","تعليم · تدريب · تدريس لغات","حراسة · مراقبة · أمن مواقع","حلاقة · تجميل · عناية شخصية","صيد · موانئ · معالجة السمك","ميكانيك · إصلاح · نجارة"],labels:["الفلاحة والزراعة","الفنادق والضيافة","المطاعم والمطبخ","البناء والأشغال","النقل والسياقة","التقنية والإعلام الآلي","الصحة والرعاية","التنظيف والخدمات","المصانع والإنتاج","الإدارة والمالية","التجارة والمبيعات","التعليم والتدريب","الأمن والحراسة","التجميل والعناية","الصيد البحري","الصيانة والحرف"],specialty:"اختر التخصص",choose:"اختر تخصصًا لبدء البحث.",close:"إغلاق"},
    fr:{title:"Choisissez votre domaine",intro:"Chaque domaine propose des spécialités pour faciliter votre recherche d’emploi.",eyebrow:"EMPLOI PAR SPÉCIALITÉ",cardNotes:["Récolte · ferme · élevage · tracteurs","Réception · chambres · réservations · gestion","Cuisine · service · chef de rang","Bâtiment · électricité · soudure · maintenance","Conducteur · livraison · transport · stocks","Programmation · support · réseaux · IA","Soins · infirmier · aide médicale","Nettoyage · entretien · blanchisserie","Production · emballage · qualité · stocks","Bureaux · comptabilité · RH","Magasins · vente · clientèle","Enseignement · formation · langues","Gardiennage · surveillance · sites","Coiffure · beauté · soins","Pêche · ports · produits de la mer","Mécanique · réparation · menuiserie"],labels:["Agriculture","Hôtellerie","Restaurant & cuisine","Construction","Transport & conduite","IT & informatique","Santé & soins","Nettoyage & services","Usines & production","Administration & finance","Commerce & ventes","Éducation & formation","Sécurité & gardiennage","Beauté & bien-être","Pêche & produits de la mer","Maintenance & métiers"],specialty:"Choisissez une spécialité",choose:"Choisissez une spécialité pour lancer la recherche.",close:"Fermer"},
    en:{title:"Choose your work sector",intro:"Each sector includes specialties to make your job search easier.",eyebrow:"JOBS BY SPECIALTY",cardNotes:["Harvest · farms · livestock · tractors","Reception · rooms · bookings · management","Kitchen · service · chef de rang","Building · electrical · welding · repairs","Drivers · delivery · transport · warehouse","Programming · support · networks · AI","Nursing · care · medical assistant","Cleaning · facilities · laundry","Production · packing · quality · warehouse","Office · accounting · HR","Retail · sales · customer service","Teaching · training · languages","Guarding · monitoring · site security","Hair · beauty · personal care","Fishing · ports · seafood","Mechanics · repair · carpentry"],labels:["Agriculture & farming","Hotels & hospitality","Restaurant & kitchen","Construction & trades","Transport & driving","IT & technology","Health & care","Cleaning & services","Factory & production","Administration & finance","Retail & sales","Education & training","Security","Beauty & wellness","Fishing & seafood","Maintenance & crafts"],specialty:"Choose a specialty",choose:"Choose a specialty to start searching.",close:"Close"}
  };
  const d=copy[lang]||copy.fr, hub=document.getElementById("workSectorHub"); if(!hub)return;
  const title=hub.querySelector("#sectorHubTitle"), intro=hub.querySelector(".sector-hub-head p"), eyebrow=hub.querySelector(".sector-hub-head .eyebrow");
  if(title)title.textContent=d.title; if(intro)intro.textContent=d.intro; if(eyebrow)eyebrow.textContent=d.eyebrow;
  hub.querySelectorAll("[data-work-sector]").forEach((card,i)=>{const label=card.querySelector("strong"),note=card.querySelector(".sector-card-note");if(label&&d.labels[i])label.textContent=d.labels[i];if(note&&d.cardNotes[i])note.textContent=d.cardNotes[i];});
  const panel=hub.querySelector("#sectorSpecialties"),heading=hub.querySelector("#sectorSpecialtyTitle"),prompt=panel?.querySelector("p"),close=hub.querySelector("#sectorClose");
  panel?.querySelectorAll("#sectorSpecialtyChips .sector-chip:not(.sector-portal-button)").forEach(chip=>{const base=chip.dataset.baseTerm;if(base){chip.textContent=window.localizeSectorTerm(base,lang);chip.dataset.searchTerm=window.localizeSectorTerm(base,lang);}});
if(heading&&panel.dataset.sectorKey){const keys=["agriculture","hotel","restaurant","construction","transport","it","health","cleaning","factory","admin","retail","education","security","beauty","fishing","maintenance"];const idx=keys.indexOf(panel.dataset.sectorKey);heading.textContent=(idx>=0?d.labels[idx]:panel.dataset.sectorKey)+" — "+d.specialty;}if(prompt)prompt.textContent=d.choose;if(close)close.setAttribute("aria-label",d.close);
}
