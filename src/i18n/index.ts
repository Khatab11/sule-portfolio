// Two-language support (English default, Turkish under /tr).
//
// - Interface text lives in the `ui` dictionary below.
// - Content entries (CV items, tracks, settings…) carry optional `…Tr` fields;
//   `loc(data, 'field', lang)` returns the Turkish value when it exists and
//   falls back to the default one otherwise.
// - The language is derived from the URL, so components need no `lang` prop.

export type Lang = 'en' | 'tr';

export const NAME = 'Şule Betül Tosuntaş Abdellah';
export const TITLED_NAME = `Doç. Dr. ${NAME}`;

export function langFromUrl(url: URL): Lang {
  return /^\/tr(\/|$)/.test(url.pathname) ? 'tr' : 'en';
}

/** Path without the language prefix, always starting with "/". */
export function basePath(pathname: string): string {
  const p = pathname.replace(/^\/tr(?=\/|$)/, '');
  return p === '' ? '/' : p;
}

/** Prefix an internal path for the given language. External URLs pass through. */
export function localePath(lang: Lang, path: string): string {
  if (!path.startsWith('/')) return path;
  if (lang === 'en') return path;
  return path === '/' ? '/tr/' : `/tr${path}`;
}

/** Localised field of a content entry, falling back to the default language. */
export function loc(data: Record<string, any>, field: string, lang: Lang): any {
  if (lang === 'tr') {
    const v = data[`${field}Tr`];
    if (typeof v === 'string' && v.trim() !== '') return v;
  }
  return data[field];
}

export function dateLocale(lang: Lang): string {
  return lang === 'tr' ? 'tr-TR' : 'en-GB';
}

const en = {
  'skip': 'Skip to main content',
  'nav.main': 'Main navigation',
  'nav.home': 'Home',
  'nav.openMenu': 'Open navigation menu',
  'nav.footer': 'Footer navigation',
  'lang.other': 'Türkçe',
  'lang.otherAria': 'Türkçe sürüme geç',
  'layout.desc': `${TITLED_NAME}: academic portfolio, publications, and research at Bursa Uludağ Üniversitesi.`,
  'layout.rss': `${NAME} | Blog`,

  // Home
  'home.title': `${TITLED_NAME} | Academic Portfolio`,
  'home.desc': 'Associate Professor of Educational Sciences at Bursa Uludağ Üniversitesi researching digital behavior, social media addiction, phubbing, sofalizing, and sharenting.',
  'stat.publications': 'Publications',
  'stat.citations': 'Citations',
  'stat.projects': 'Research projects',
  'btn.publications': 'Publications',
  'btn.collaborate': 'Collaborate',
  'home.welcome': 'Welcome',
  'home.researchKicker': 'Research focus areas',
  'home.researchTitleA': 'Investigating digital',
  'home.researchTitleB': 'behaviour.',
  'home.browseAll': 'Browse all publications',
  'home.trackAria': 'Research track: {title}',
  'track.label': 'Research Track',
  'track.view': 'View publications',
  'home.pubsKicker': 'Recent & Featured Publications',
  'home.pubsTitleA': 'Latest academic',
  'home.pubsTitleB': 'publications.',
  'home.viewAllPubs': 'View all publications',
  'type.article': 'Journal Article',
  'type.book': 'Book',
  'type.chapter': 'Book chapter',
  'home.viewPubAria': 'View publication: {title}',
  'home.blogKicker': 'From the blog',
  'home.blogTitle': 'Latest writing.',
  'home.viewAllPosts': 'View all posts',
  'blog.readPost': 'Read post',

  // CV
  'cv.title': `CV | ${TITLED_NAME}`,
  'cv.desc': `Full curriculum vitae of ${TITLED_NAME}: appointments, education, projects, awards, teaching, and publications.`,
  'cv.kicker': 'Curriculum Vitae',
  'cv.publishesAs': 'Publishes as',
  'cv.stat.h': 'h-index (Scholar)',
  'cv.stat.c': 'Citations (Scholar)',
  'cv.stat.p': 'Publications',
  'cv.navAria': 'CV sections',
  'cv.nav.contact': 'Contact',
  'cv.nav.education': 'Education',
  'cv.nav.appointments': 'Appointments',
  'cv.nav.projects': 'Projects',
  'cv.nav.admin': 'Admin Roles',
  'cv.nav.service': 'Editorial',
  'cv.nav.awards': 'Awards',
  'cv.nav.teaching': 'Teaching',
  'cv.nav.publications': 'Publications',
  'cv.contactInfo': 'Contact Information',
  'cv.email': 'Email',
  'cv.phone': 'Phone',
  'cv.office': 'Office',
  'cv.profiles': 'Academic Profiles',
  'cv.education': 'Education',
  'cv.thesis': 'Thesis:',
  'cv.appointments': 'Academic & Professional Appointments',
  'cv.current': 'Current',
  'cv.projects': 'Research Projects',
  'cv.admin': 'Administrative Roles',
  'cv.service': 'Editorial & Reviewing',
  'cv.callForPapers': 'Call for papers ↗',
  'cv.awards': 'Awards & Fellowships',
  'cv.uniAwards': 'University Recognitions',
  'cv.awardPhotoAlt': 'University award ceremony',
  'cv.tubitakAwards': 'TÜBİTAK International Scientific Publication Incentive Awards',
  'cv.fellowships': 'TÜBİTAK Fellowships',
  'cv.teaching': 'Teaching & Mentoring',
  'cv.coursesDesigned': 'Courses Designed',
  'cv.coursesTaught': 'Selected Courses Taught',
  'cv.thesisSupervision': 'Thesis Supervision',
  'cv.mastersCo': "Master's Thesis · Co-supervisor",
  'cv.selectedPubs': 'Selected Publications',
  'cv.pubsDigital': 'Social Media Addiction & Digital Psychology',
  'cv.pubsEdtech': 'Educational Technology Integration',
  'cv.books': 'Books',
  'cv.completeRecord': 'For the complete record, including conference papers, see',
  'cv.completeRecordN': 'For the complete record of {n} outputs, including conference papers, see',
  'or': 'or',

  // Publications
  'pub.title': `Publications | ${TITLED_NAME}`,
  'pub.desc': `Publications of ${TITLED_NAME} (publishing as Ş. B. Tosuntaş): journal articles and book chapters on digital behaviour and educational technology.`,
  'pub.heroAlt': `Publications, ${TITLED_NAME}`,
  'pub.kicker': 'Research',
  'pub.h1A': 'Publications &',
  'pub.h1B': 'Research Works',
  'pub.intro': 'Journal articles, books and book chapters on digital behaviour, instructional technology and educational sciences.',
  'pub.listedHtml': '<strong class="text-[#000000]">{n} works</strong> are listed below.',
  'pub.listedFullHtml': '<strong class="text-[#000000]">{n} works</strong> are listed below; the complete record of {m} outputs, including conference papers, is on AVESİS.',
  'pub.publishedAs': 'Published under the name',
  'pub.stat.publications': 'Publications',
  'pub.stat.tracks': 'Research Tracks',
  'pub.stat.years': 'Publication Years',
  'pub.navAria': 'Publication sections',
  'pub.tracks': 'Tracks:',
  'pub.years': 'Years:',
  'pub.featuredTracks': 'Featured Research Tracks',
  'pub.featuredDesc': 'Primary research areas investigating digital behavioural phenomena.',
  'pub.completeList': 'Complete Publications List',
  'pub.completeHtml': 'All <strong class="text-[#2F2F2F]">{n} publications</strong> organised by year. The DOI button opens the publisher\'s page for that work.',
  'pub.nWorks': '{n} works',
  'pub.doiAria': 'Read full publication via DOI',
  'pub.linkAria': 'Open the publication page',
  'pub.link': 'Link',
  'pub.looking': 'Looking for a specific paper?',
  'pub.lookingDesc': 'Visit my academic profiles for full-text access and citation metrics.',

  // Scales
  'scales.title': `Scales | ${TITLED_NAME}`,
  'scales.desc': `Measurement scales developed by ${TITLED_NAME} and colleagues, with source articles and how to request permission.`,
  'scales.kicker': 'Instruments',
  'scales.h1': 'Scales',
  'scales.lead': 'Measurement instruments I have developed with my colleagues. The items are not published on this page. To obtain a scale and permission to use it, please write to me.',
  'scales.source': 'Source',
  'scales.request': 'Request permission',
  'scales.mailSubject': 'Permission request: {name}',
  'scales.citeNote': 'When you use a scale, please cite its source article.',
  'nav.contactLink': 'Other questions? Contact me.',

  // Contact
  'contact.title': `Contact | ${TITLED_NAME}`,
  'contact.desc': `Contact details and academic profiles for ${TITLED_NAME} at Bursa Uludağ Üniversitesi.`,
  'contact.kicker': 'Contact',
  'contact.h1': 'Get in Touch',
  'contact.lead': 'Reach out for research collaboration, conference invitations, or academic enquiries.',
  'contact.info': 'Contact Information',
  'contact.email': 'Email',
  'contact.officePhone': 'Office Phone',
  'contact.address': 'Address',
  'contact.profiles': 'Academic Links & Profiles',
  'contact.profilesDesc': 'Find my complete publication list, citation metrics, and full-text papers on these platforms.',
  'contact.newTab': '{label}, opens in a new tab',
  'contact.formTitle': 'Send a Message',
  'contact.formDesc': 'For research collaboration, conference invitations, or academic enquiries.',
  'contact.name': 'Full Name',
  'contact.namePh': 'Your name',
  'contact.emailPh': 'your@email.com',
  'contact.subject': 'Subject',
  'contact.subjectPh': 'Research collaboration, conference invitation…',
  'contact.message': 'Message',
  'contact.messagePh': 'Write your message here…',
  'contact.success': "✓ Message sent. I'll get back to you as soon as possible.",
  'contact.error': 'Something went wrong. Please try again or email directly.',
  'contact.send': 'Send Message',
  'contact.sending': 'Sending…',
  'contact.mapAria': 'Open university location in Google Maps',
  'contact.map': 'View on map',

  // Blog
  'blog.title': `Blog | ${NAME}`,
  'blog.desc': `Essays and reflections on digital behaviour research (sofalizing, sharenting, phubbing, and social media addiction) by Associate Professor ${NAME}.`,
  'blog.kicker': 'Writing',
  'blog.h1': 'Blog',
  'blog.lead': 'Essays and reflections on digital behaviour, research findings, and the evolving relationship between people and technology.',
  'blog.none': 'No posts yet. Check back soon.',
  'blog.allPosts': 'All posts',
  'blog.back': 'Back to all posts',
  'blog.discussion': 'Discussion',
  'blog.minRead': '{n} min read',

  // Search
  'search.title': `Search | ${NAME}`,
  'search.desc': `Search publications, blog posts, and research by ${TITLED_NAME}.`,
  'search.kicker': 'Search',
  'search.h1': 'Search the Site',
  'search.lead': 'Find publications, blog posts, and research across this site instantly.',
  'search.unavailable': 'Search is unavailable right now. Please use the Publications and Blog pages.',
} as const;

export type UiKey = keyof typeof en;

const tr: Record<UiKey, string> = {
  'skip': 'Ana içeriğe geç',
  'nav.main': 'Ana menü',
  'nav.home': 'Ana sayfa',
  'nav.openMenu': 'Menüyü aç',
  'nav.footer': 'Alt menü',
  'lang.other': 'English',
  'lang.otherAria': 'Switch to the English version',
  'layout.desc': `${TITLED_NAME}: Bursa Uludağ Üniversitesi'nde akademik portfolyo, yayınlar ve araştırmalar.`,
  'layout.rss': `${NAME} | Blog`,

  'home.title': `${TITLED_NAME} | Akademik Portfolyo`,
  'home.desc': "Bursa Uludağ Üniversitesi Eğitim Bilimleri Bölümü'nde doçent. Dijital davranış, sosyal medya bağımlılığı, phubbing, sofalizing ve sharenting üzerine araştırmalar.",
  'stat.publications': 'Yayın',
  'stat.citations': 'Atıf',
  'stat.projects': 'Araştırma projesi',
  'btn.publications': 'Yayınlar',
  'btn.collaborate': 'İş birliği',
  'home.welcome': 'Hoş geldiniz',
  'home.researchKicker': 'Araştırma alanları',
  'home.researchTitleA': 'Dijital davranışı',
  'home.researchTitleB': 'araştırıyorum.',
  'home.browseAll': 'Tüm yayınlara göz atın',
  'home.trackAria': 'Araştırma alanı: {title}',
  'track.label': 'Araştırma Alanı',
  'track.view': 'Yayınları görüntüle',
  'home.pubsKicker': 'Güncel ve öne çıkan yayınlar',
  'home.pubsTitleA': 'Son akademik',
  'home.pubsTitleB': 'yayınlar.',
  'home.viewAllPubs': 'Tüm yayınlar',
  'type.article': 'Dergi Makalesi',
  'type.book': 'Kitap',
  'type.chapter': 'Kitap bölümü',
  'home.viewPubAria': 'Yayını görüntüle: {title}',
  'home.blogKicker': 'Blogdan',
  'home.blogTitle': 'Son yazılar.',
  'home.viewAllPosts': 'Tüm yazılar',
  'blog.readPost': 'Yazıyı oku',

  'cv.title': `Özgeçmiş | ${TITLED_NAME}`,
  'cv.desc': `${TITLED_NAME} özgeçmişi: görevler, eğitim, projeler, ödüller, dersler ve yayınlar.`,
  'cv.kicker': 'Özgeçmiş',
  'cv.publishesAs': 'Yayınlarda kullanılan ad:',
  'cv.stat.h': 'h-indeksi (Scholar)',
  'cv.stat.c': 'Atıf (Scholar)',
  'cv.stat.p': 'Yayın',
  'cv.navAria': 'Özgeçmiş bölümleri',
  'cv.nav.contact': 'İletişim',
  'cv.nav.education': 'Eğitim',
  'cv.nav.appointments': 'Görevler',
  'cv.nav.projects': 'Projeler',
  'cv.nav.admin': 'İdari Görevler',
  'cv.nav.service': 'Editörlük',
  'cv.nav.awards': 'Ödüller',
  'cv.nav.teaching': 'Dersler',
  'cv.nav.publications': 'Yayınlar',
  'cv.contactInfo': 'İletişim Bilgileri',
  'cv.email': 'E-posta',
  'cv.phone': 'Telefon',
  'cv.office': 'Ofis',
  'cv.profiles': 'Akademik Profiller',
  'cv.education': 'Eğitim',
  'cv.thesis': 'Tez:',
  'cv.appointments': 'Akademik ve Mesleki Görevler',
  'cv.current': 'Devam ediyor',
  'cv.projects': 'Araştırma Projeleri',
  'cv.admin': 'İdari Görevler',
  'cv.service': 'Editörlük ve Hakemlik',
  'cv.callForPapers': 'Makale çağrısı ↗',
  'cv.awards': 'Ödüller ve Burslar',
  'cv.uniAwards': 'Üniversite Ödülleri',
  'cv.awardPhotoAlt': 'Üniversite ödül töreni',
  'cv.tubitakAwards': 'TÜBİTAK Uluslararası Bilimsel Yayınları Teşvik Ödülleri',
  'cv.fellowships': 'TÜBİTAK Bursları',
  'cv.teaching': 'Dersler ve Danışmanlık',
  'cv.coursesDesigned': 'Tasarladığı Dersler',
  'cv.coursesTaught': 'Verdiği Derslerden Seçmeler',
  'cv.thesisSupervision': 'Tez Danışmanlığı',
  'cv.mastersCo': 'Yüksek Lisans Tezi · Eş danışman',
  'cv.selectedPubs': 'Seçilmiş Yayınlar',
  'cv.pubsDigital': 'Sosyal Medya Bağımlılığı ve Dijital Psikoloji',
  'cv.pubsEdtech': 'Eğitimde Teknoloji Entegrasyonu',
  'cv.books': 'Kitaplar',
  'cv.completeRecord': 'Bildiriler dahil tüm çalışmalar için:',
  'cv.completeRecordN': 'Bildiriler dahil {n} çalışmanın tamamı için:',
  'or': 'veya',

  'pub.title': `Yayınlar | ${TITLED_NAME}`,
  'pub.desc': `${TITLED_NAME} (yayınlarda Ş. B. Tosuntaş) yayınları: dijital davranış ve eğitim teknolojisi üzerine dergi makaleleri ve kitap bölümleri.`,
  'pub.heroAlt': `Yayınlar, ${TITLED_NAME}`,
  'pub.kicker': 'Araştırma',
  'pub.h1A': 'Yayınlar ve',
  'pub.h1B': 'Araştırma Çalışmaları',
  'pub.intro': 'Dijital davranış, öğretim teknolojisi ve eğitim bilimleri üzerine dergi makaleleri, kitaplar ve kitap bölümleri.',
  'pub.listedHtml': 'Aşağıda <strong class="text-[#000000]">{n} çalışma</strong> listeleniyor.',
  'pub.listedFullHtml': 'Aşağıda <strong class="text-[#000000]">{n} çalışma</strong> listeleniyor; bildiriler dahil {m} çalışmanın tamamı AVESİS\'te yer alıyor.',
  'pub.publishedAs': 'Yayınlarda kullanılan ad:',
  'pub.stat.publications': 'Yayın',
  'pub.stat.tracks': 'Araştırma Alanı',
  'pub.stat.years': 'Yayın Yılları',
  'pub.navAria': 'Yayın bölümleri',
  'pub.tracks': 'Alanlar:',
  'pub.years': 'Yıllar:',
  'pub.featuredTracks': 'Öne Çıkan Araştırma Alanları',
  'pub.featuredDesc': 'Dijital davranış olgularını inceleyen başlıca araştırma alanları.',
  'pub.completeList': 'Tüm Yayınlar',
  'pub.completeHtml': '<strong class="text-[#2F2F2F]">{n} yayının</strong> tamamı, yıllara göre sıralı. DOI düğmesi ilgili çalışmanın yayıncı sayfasını açar.',
  'pub.nWorks': '{n} çalışma',
  'pub.doiAria': 'Yayını DOI üzerinden aç',
  'pub.linkAria': 'Yayın sayfasını aç',
  'pub.link': 'Bağlantı',
  'pub.looking': 'Belirli bir makaleyi mi arıyorsunuz?',
  'pub.lookingDesc': 'Tam metin erişimi ve atıf ölçütleri için akademik profillerime bakabilirsiniz.',

  'scales.title': `Ölçekler | ${TITLED_NAME}`,
  'scales.desc': `${TITLED_NAME} ve çalışma arkadaşlarının geliştirdiği ölçekler, kaynak makaleler ve kullanım izni.`,
  'scales.kicker': 'Ölçme Araçları',
  'scales.h1': 'Ölçekler',
  'scales.lead': 'Çalışma arkadaşlarımla birlikte geliştirdiğim ölçme araçları. Maddeler bu sayfada yayımlanmıyor. Ölçeği ve kullanım iznini almak için lütfen bana yazın.',
  'scales.source': 'Kaynak',
  'scales.request': 'İzin isteyin',
  'scales.mailSubject': 'İzin talebi: {name}',
  'scales.citeNote': 'Ölçeği kullandığınızda lütfen kaynak makaleye atıf yapın.',
  'nav.contactLink': 'Başka bir sorunuz mu var? Bana yazın.',

  'contact.title': `İletişim | ${TITLED_NAME}`,
  'contact.desc': `${TITLED_NAME} iletişim bilgileri ve akademik profilleri, Bursa Uludağ Üniversitesi.`,
  'contact.kicker': 'İletişim',
  'contact.h1': 'İletişime Geçin',
  'contact.lead': 'Araştırma iş birliği, konferans davetleri veya akademik sorularınız için yazabilirsiniz.',
  'contact.info': 'İletişim Bilgileri',
  'contact.email': 'E-posta',
  'contact.officePhone': 'Ofis Telefonu',
  'contact.address': 'Adres',
  'contact.profiles': 'Akademik Bağlantılar ve Profiller',
  'contact.profilesDesc': 'Tüm yayın listeme, atıf ölçütlerine ve tam metinlere bu platformlardan ulaşabilirsiniz.',
  'contact.newTab': '{label}, yeni sekmede açılır',
  'contact.formTitle': 'Mesaj Gönderin',
  'contact.formDesc': 'Araştırma iş birliği, konferans davetleri veya akademik sorular için.',
  'contact.name': 'Ad Soyad',
  'contact.namePh': 'Adınız',
  'contact.emailPh': 'eposta@adresiniz.com',
  'contact.subject': 'Konu',
  'contact.subjectPh': 'Araştırma iş birliği, konferans daveti…',
  'contact.message': 'Mesaj',
  'contact.messagePh': 'Mesajınızı buraya yazın…',
  'contact.success': '✓ Mesajınız gönderildi. En kısa sürede dönüş yapacağım.',
  'contact.error': 'Bir sorun oluştu. Lütfen tekrar deneyin veya doğrudan e-posta gönderin.',
  'contact.send': 'Mesajı Gönder',
  'contact.sending': 'Gönderiliyor…',
  'contact.mapAria': "Üniversitenin konumunu Google Haritalar'da aç",
  'contact.map': 'Haritada göster',

  'blog.title': `Blog | ${NAME}`,
  'blog.desc': `Dijital davranış araştırmaları (sofalizing, sharenting, phubbing ve sosyal medya bağımlılığı) üzerine yazılar. Doç. Dr. ${NAME}.`,
  'blog.kicker': 'Yazılar',
  'blog.h1': 'Blog',
  'blog.lead': 'Dijital davranış, araştırma bulguları ve insan ile teknoloji arasındaki değişen ilişki üzerine yazılar.',
  'blog.none': 'Henüz yazı yok. Yakında yeniden bakın.',
  'blog.allPosts': 'Tüm yazılar',
  'blog.back': 'Tüm yazılara dön',
  'blog.discussion': 'Tartışma',
  'blog.minRead': '{n} dk okuma',

  'search.title': `Arama | ${NAME}`,
  'search.desc': `${TITLED_NAME} yayınlarında, blog yazılarında ve araştırmalarında arama.`,
  'search.kicker': 'Arama',
  'search.h1': 'Sitede Ara',
  'search.lead': 'Yayınları, blog yazılarını ve araştırmaları sitede hemen bulun.',
  'search.unavailable': 'Arama şu anda kullanılamıyor. Lütfen Yayınlar ve Blog sayfalarına bakın.',
};

const ui: Record<Lang, Record<UiKey, string>> = { en, tr };

export function useT(lang: Lang) {
  return (key: UiKey, vars?: Record<string, string | number>): string => {
    let s: string = ui[lang][key] ?? en[key] ?? key;
    if (vars) {
      for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
    }
    return s;
  };
}
