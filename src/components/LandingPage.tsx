import {useEffect, useState, type ReactNode, type SubmitEvent} from 'react'
import {safeExternalUrl, urlFor} from '../lib/sanity'

type ImageValue = {_key?: string; _type?: string; asset?: {_ref?: string}; alt?: string}
type SectionItem = {_key?: string; judul?: string; deskripsi?: string; ikon?: ImageValue}
type FormFieldConfig = {key?: string; label?: string; placeholder?: string; required?: boolean}
type ServiceConfig = {templatePesanWa?: string; whatsappTemplate?: string; formFields?: FormFieldConfig[]; vehicleOptions?: string[]}
export type RatingItem = {_key?: string; namaCustomer: string; namaDriver?: string; labelMitra?: string; bintang: number; layananDigunakan?: string; ulasan: string; fotoCustomer?: ImageValue}
export type LandingPageProps = {sanityData?: {profil?: {nama?: string; tagline?: string; judulHeroBesar?: string; judulHeroSedang?: string; judulHeroProfil?: string; deskripsi?: string; deskripsiProfil?: string; visi?: string; jamOperasional?: string; areaJangkauan?: string; teksOperasionalProfil?: string; teksAreaProfil?: string; alamatKantor?: string; logo?: ImageValue; logoHeader?: ImageValue; logoFooter?: ImageValue; gambarHero?: ImageValue; imageNoteTitle?: string; imageNoteSubtitle?: string; profileImageCaptionTitle?: string; profileImageCaptionSubtitle?: string; welcomeCardTitle?: string; welcomeCardDescription?: string; welcomeCardImage?: ImageValue; gambarProfil?: ImageValue}; layanan?: Array<{nama?: string; deskripsi?: string; subjudul?: string; metadata?: string; harga?: string; ikon?: ImageValue; logos?: ImageValue[]; kategori?: 'jujug' | 'rumah' | string; urutan?: number; status?: string; appText?: string; templatePesanWa?: string; whatsappTemplate?: string; formFields?: FormFieldConfig[]}>; ratings?: RatingItem[]; pengaturan?: {teksCta?: string; nomorWa?: string; whatsappLink?: string; whatsappMessage?: string; linkPlayStore?: string; phoneDisplay?: string; phoneHref?: string; alamatKantor?: string; operatingHours?: string; copyright?: string; labelMitra?: string; taglineFooter?: string[]; keunggulan?: SectionItem[]; caraPesan?: SectionItem[]}; siteIdentity?: {tutorialVideoUrl?: string}; footer?: {email?: string; mapsLink?: string}}}

function imageUrl(image: ImageValue | undefined, width = 900) { try { return image?.asset ? urlFor(image).width(width).auto('format').url() : undefined } catch { return undefined } }
const MAX_FORM_TEXT = 500
const DEFAULT_WHATSAPP_MESSAGE = `Halo Admin Harles Jujug,

Saya mengunjungi website Harles Jujug dan ingin mendapatkan informasi lebih lanjut mengenai layanan yang tersedia.

Mohon bantuannya untuk memberikan informasi lebih lanjut.

Terima kasih. 🙏`
function cleanFormText(value: string, maxLength = MAX_FORM_TEXT) { return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').slice(0, maxLength) }
function addWhatsAppMessage(link: string, message = DEFAULT_WHATSAPP_MESSAGE) {
  try {
    const url = new URL(link)
    url.searchParams.set('text', message)
    return url.toString()
  } catch {
    return `${link}${link.includes('?') ? '&' : '?'}text=${encodeURIComponent(message)}`
  }
}
function buildWhatsAppUrl(link: string | undefined, number: string | undefined, message?: string) {
  const configured = safeExternalUrl(link, ['wa.me', 'api.whatsapp.com', 'web.whatsapp.com'])
  const whatsappMessage = message?.trim() || DEFAULT_WHATSAPP_MESSAGE
  if (configured) return addWhatsAppMessage(configured, whatsappMessage)
  const digits = number?.replace(/\D/g, '').slice(0, 15)
  return digits ? addWhatsAppMessage(`https://wa.me/${digits}`, whatsappMessage) : ''
}
function WhatsAppIcon() { return <svg className="whatsapp-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.66 15L2 22l5.17-1.31A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.13l-.3-.18-3.07.78.82-2.98-.2-.31A8 8 0 1 1 12 20Zm4.38-5.94c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.03-.38-1.96-1.21-.72-.64-1.21-1.43-1.35-1.67-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.15 1.52.09.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" /></svg> }
function Logo({image}: {image?: ImageValue}) { const src = imageUrl(image, 240); return <img className="brand-image" src={src || '/assets/harles-jujug-logo.png'} alt="Harles Jujug" /> }
function Button({children, href, light = false}: {children: ReactNode; href: string; light?: boolean}) { return <a href={href} className={`pill-button ${light ? 'pill-button--light' : ''}`} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}>{children}</a> }
function Stars({count}: {count: number}) { return <span className="stars" aria-label={`${count} dari 5 bintang`}>{'*****'.slice(0, Math.min(5, Math.max(1, count)))}</span> }
function youtubeEmbedUrl(value: string | undefined) {
  if (!value) return undefined
  try {
    const url = new URL(value)
    let videoId = ''
    if (url.hostname === 'youtu.be') videoId = url.pathname.slice(1)
    if (['www.youtube.com', 'youtube.com', 'm.youtube.com'].includes(url.hostname)) {
      videoId = url.pathname === '/watch' ? url.searchParams.get('v') || '' : url.pathname.startsWith('/embed/') || url.pathname.startsWith('/shorts/') ? url.pathname.split('/')[2] || '' : ''
    }
    return /^[A-Za-z0-9_-]{11}$/.test(videoId) ? `https://www.youtube.com/embed/${videoId}` : undefined
  } catch {
    return undefined
  }
}
function TutorialVideo({url}: {url?: string}) {
  const embedUrl = youtubeEmbedUrl(url)
  if (!embedUrl) return null
  return <div className="tutorial-video"><div className="tutorial-video-heading"><span className="eyebrow">Tutorial</span><h3>Video cara pesan</h3><p>Simak panduan singkat cara melakukan pemesanan di Harles Jujug.</p></div><div className="tutorial-video-frame"><iframe src={embedUrl} title="Tutorial cara pesan Harles Jujug" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div></div>
}
function applyMessageTemplate(template: string | undefined, fallback: string, values: Record<string, string>) {
  const message = template?.trim() ? template.replace(/\{([^}]+)\}/g, (_, key: string) => values[key] ?? '') : fallback
  return message
    .replace(/\r\n?/g, '\n')
    .replace(/(^|\n)\s*(?:\d+)?#/gm, '$1#')
    .replace(/[ \t]+$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/(^_[^\n]*_)\n(?!\n)/m, '$1\n\n')
    .replace(/(#Maps:[^\n]*)\n(?!\n)/g, '$1\n\n')
    .replace(/([^\n])\n(?=#Catatan:)/g, '$1\n\n')
    .replace(/(#Catatan:[^\n]*)\n(?!\n)/g, '$1\n\n')
    .replace(/(#Pembayaran:[^\n]*)\n(?!\n)/g, '$1\n\n')
    .trim()
}
function fieldConfig(fields: FormFieldConfig[] | undefined, key: string, label: string, placeholder: string, required = false) { const field = fields?.find((item) => item.key === key); return {label: field?.label || label, placeholder: field?.placeholder || placeholder, required: field?.required ?? required} }
type OrderFormKind = 'passenger' | 'jujug' | 'paketan' | 'resiki' | 'umbaih' | 'jaga'
type ActiveOrderForm = {kind: OrderFormKind; config: ServiceConfig}
function JujugOrderModal({whatsappUrl, onClose, config}: {whatsappUrl: string; onClose: () => void; config?: ServiceConfig}) {
  const [recipient, setRecipient] = useState('')
  const [address, setAddress] = useState('')
  const [maps, setMaps] = useState('')
  const [outlet, setOutlet] = useState('')
  const [outletAddress, setOutletAddress] = useState('')
  const [outletMaps, setOutletMaps] = useState('')
  const [orders, setOrders] = useState('')
  const [notes, setNotes] = useState('')
  const [payment, setPayment] = useState('Cash')

  const submitOrder = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const orderLines = orders.split('\n').map((item) => item.trim()).filter(Boolean).map((item) => `- ${item}`).join('\n') || '-'
    const fallbackMessage = `*JUJUG PESANAN*\n_{Layanan Belanja Makanan, Minuman & Barang}_\n\n#Penerima: ${recipient || '-'}\n#Alamat: ${address || '-'}\n#Maps: ${maps || '-'}\n\n#Outlet: ${outlet || '-'}\n#Alamat: ${outletAddress || '-'}\n#Maps: ${outletMaps || '-'}\n\n#Daftar Pesanan:\n${orderLines}\n\n#Catatan: ${notes || '-'}\n\n#Pembayaran: ${payment}\n\nBy *HARLES JUJUG*`
    const message = cleanFormText(applyMessageTemplate(config?.whatsappTemplate || config?.templatePesanWa, fallbackMessage, {nama: recipient || '-', penerima: recipient || '-', alamat: address || '-', maps: maps || '-', outlet: outlet || '-', alamatOutlet: outletAddress || '-', mapsOutlet: outletMaps || '-', daftar: orderLines, catatan: notes || '-', pembayaran: payment, namaLayanan: 'Jujug Pesanan'}), 4000)
    const baseUrl = whatsappUrl.split('?')[0]
    if (baseUrl) window.open(`${baseUrl}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  return <div className="order-form-backdrop" role="presentation" onClick={onClose}><form className="order-form-card" onSubmit={submitOrder} onClick={(event) => event.stopPropagation()}><div className="order-form-header"><div><span className="eyebrow">Jujug Pesanan</span><h2>Isi pesanan Anda</h2></div></div><p className="order-form-intro">Lengkapi formulir berikut. Setelah dikirim, format pesanan akan otomatis masuk ke chat WhatsApp.</p><div className="order-form-grid"><label>Penerima<input value={recipient} onChange={(event) => setRecipient(cleanFormText(event.target.value))} placeholder="Nama penerima" required maxLength={MAX_FORM_TEXT} /></label><label>Alamat penerima<textarea value={address} onChange={(event) => setAddress(cleanFormText(event.target.value))} placeholder="Alamat lengkap" rows={2} maxLength={MAX_FORM_TEXT} /></label><MapCoordinateField label="Maps penerima" value={maps} onChange={setMaps} address={address} /><label>Outlet<input value={outlet} onChange={(event) => setOutlet(cleanFormText(event.target.value))} placeholder="Nama outlet" maxLength={MAX_FORM_TEXT} /></label><label>Alamat outlet<textarea value={outletAddress} onChange={(event) => setOutletAddress(cleanFormText(event.target.value))} placeholder="Alamat outlet" rows={2} maxLength={MAX_FORM_TEXT} /></label><MapCoordinateField label="Maps outlet" value={outletMaps} onChange={setOutletMaps} address={outletAddress} /></div><label>Daftar pesanan <small>(satu item per baris)</small><textarea value={orders} onChange={(event) => setOrders(cleanFormText(event.target.value, 2000))} placeholder={'Nasi goreng\nEs teh'} rows={4} required maxLength={2000} /></label><label>Catatan<textarea value={notes} onChange={(event) => setNotes(cleanFormText(event.target.value))} placeholder="-" rows={2} maxLength={MAX_FORM_TEXT} /></label><fieldset><legend>Pembayaran</legend><label className="payment-option"><input type="radio" name="payment" value="Cash" checked={payment === 'Cash'} onChange={(event) => setPayment(event.target.value)} />Cash</label><label className="payment-option"><input type="radio" name="payment" value="Transfer" checked={payment === 'Transfer'} onChange={(event) => setPayment(event.target.value)} />Transfer</label></fieldset><div className="order-form-actions"><button className="order-form-submit" type="submit"><WhatsAppIcon />Kirim ke WhatsApp</button><button className="order-form-cancel" type="button" onClick={onClose}>Batal</button></div></form></div>
}

function ServiceCard({item, whatsappUrl, appUrl, index, number, onOrderForm}: {item: {nama?: string; deskripsi?: string; subjudul?: string; metadata?: string; ikon?: ImageValue; logos?: ImageValue[]; appText?: string; templatePesanWa?: string; whatsappTemplate?: string; formFields?: FormFieldConfig[]}; whatsappUrl: string; appUrl: string; index: number; number: number; onOrderForm?: (kind: OrderFormKind, config: ServiceConfig) => void}) {
  const logos = (item.logos?.length ? item.logos : item.ikon ? [item.ikon] : []).slice(0, 3)
  const name = item.nama || ''
  const normalizedName = name.toLowerCase()
  const formKind: OrderFormKind | undefined = normalizedName.includes('jujug penumpang') ? 'passenger' : normalizedName.includes('jujug pesanan') || normalizedName.includes('jujug pesenan') ? 'jujug' : normalizedName.includes('jujug paketan') ? 'paketan' : normalizedName.includes('resiki') ? 'resiki' : normalizedName.includes('umbaih') ? 'umbaih' : normalizedName.includes('jaga') ? 'jaga' : undefined
  const opensForm = Boolean(formKind)
  const config = {templatePesanWa: item.templatePesanWa, whatsappTemplate: item.whatsappTemplate, formFields: item.formFields}
  return <article className="service-card" id={name.toLowerCase().replace(/\s+/g, '-')} key={name + '-' + index}><div className="service-top"><div className="service-logos">{logos.length ? logos.map((logo, logoIndex) => { const src = imageUrl(logo, 140); return src ? <img className="service-image" src={src} alt={name + ' logo ' + (logoIndex + 1)} key={logo._key || logoIndex} /> : null }) : <span className="service-image-placeholder">Logo<br />layanan</span>}</div><span className="service-number">0{number}</span></div><h3>{name}</h3><strong className="service-subtitle">{item.subjudul || ''}</strong><p>{item.deskripsi || ''}</p><small className="service-meta">{item.metadata || ''}</small><div className="service-actions"><a className="service-whatsapp" href={opensForm ? '#order-form' : whatsappUrl} onClick={opensForm ? (event) => { event.preventDefault(); if (formKind) onOrderForm?.(formKind, config) } : undefined}>Pesan via WhatsApp</a><a className="service-app-link" href={appUrl}>{item.appText || 'Dapatkan Aplikasi'}</a></div></article>
}

export function LandingPage({sanityData}: LandingPageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [welcomeCardOpen, setWelcomeCardOpen] = useState(false)
  const [activeOrderForm, setActiveOrderForm] = useState<ActiveOrderForm | null>(null)
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12)
    handleScroll()
    window.addEventListener('scroll', handleScroll, {passive: true})
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  const profil = sanityData?.profil
  const settings = sanityData?.pengaturan
  const layanan = sanityData?.layanan || []
  const isHomeService = (item: {kategori?: string}) => item.kategori === 'rumah'
  const jujugServices = layanan.filter((item) => !isHomeService(item)).slice(0, 3)
  const homeServices = layanan.filter(isHomeService).slice(0, 3)
  const benefits = settings?.keunggulan || []
  const steps = settings?.caraPesan || []
  const ratings = sanityData?.ratings || []
  const wa = settings?.nomorWa?.replace(/\D/g, '').slice(0, 15)
  const whatsappUrl = buildWhatsAppUrl(settings?.whatsappLink, wa, settings?.whatsappMessage)
  const heroImage = imageUrl(profil?.gambarHero, 1100)
  const profileImage = imageUrl(profil?.gambarProfil, 900)
  const welcomeCardImage = imageUrl(profil?.welcomeCardImage, 1000)
  const phoneHref = safeExternalUrl(settings?.phoneHref, [], '') || (wa ? 'tel:+' + wa : '')
  const appUrl = safeExternalUrl(settings?.linkPlayStore, ['play.google.com']) || '#play-store'
  const footerTagline = settings?.taglineFooter || []
  const heroTitleMedium = profil?.judulHeroSedang ?? ''
  const tutorialVideoUrl = sanityData?.siteIdentity?.tutorialVideoUrl

  return <main className="site-shell">
    <header className={'topbar ' + (isScrolled ? 'is-scrolled' : '')}><nav className="container nav-inner"><a href="#profil" className="brand" aria-label="Harles Jujug" onClick={() => setMobileMenuOpen(false)}><Logo image={profil?.logoHeader || profil?.logo} /></a><div className="nav-links"><a href="#profil">Profil</a><a href="#layanan">Layanan</a><a href="#keunggulan">Keunggulan</a><a href="#cara-pesan">Cara Pesan</a><a href="#rating">Rating</a></div><div className="nav-actions"><a className="nav-whatsapp" href="#layanan"><span className="nav-whatsapp-icon"><WhatsAppIcon /></span><b>Pesan Sekarang</b></a><Button href={appUrl}>Dapatkan Aplikasi</Button></div><button className="mobile-menu-button" type="button" aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'} aria-expanded={mobileMenuOpen} onClick={() => setMobileMenuOpen((open) => !open)}>☰</button></nav></header>
    <div className={'mobile-menu ' + (mobileMenuOpen ? 'is-open' : '')} aria-hidden={!mobileMenuOpen}><nav className="mobile-menu-links" aria-label="Navigasi mobile"><a href="#profil" onClick={() => setMobileMenuOpen(false)}>Profil</a><a href="#layanan" onClick={() => setMobileMenuOpen(false)}>Layanan</a><a href="#keunggulan" onClick={() => setMobileMenuOpen(false)}>Keunggulan</a><a href="#cara-pesan" onClick={() => setMobileMenuOpen(false)}>Cara Pesan</a><a href="#rating" onClick={() => setMobileMenuOpen(false)}>Rating</a></nav><div className="mobile-menu-actions"><a className="nav-whatsapp" href="#layanan" onClick={() => setMobileMenuOpen(false)}><span className="nav-whatsapp-icon"><WhatsAppIcon /></span><b>Pesan via WhatsApp</b></a><Button href={appUrl}>Dapatkan Aplikasi</Button></div></div>
    <section id="profil" className="hero container"><div className="hero-copy"><span className="eyebrow">{profil?.tagline || ''}</span><h1 className="hero-title-image"><img src="/assets/hero-title.png" alt="Bisa Jujug Apa Bae!" /></h1>{heroTitleMedium ? <h2 className="hero-subtitle">{heroTitleMedium}</h2> : null}<p>{profil?.deskripsi || ''}</p><div className="hero-actions"><Button href="#layanan"><WhatsAppIcon />Pesan Sekarang</Button><a className="outline-button" href={appUrl}>Dapatkan Aplikasi</a></div><a className="hero-discovery-link" href="#welcome-card" onClick={(event) => { event.preventDefault(); setWelcomeCardOpen(true) }}><span aria-hidden="true">✦</span>Lihat Ringkasan Profil</a></div><div className="hero-visual"><div className="hero-card">{heroImage ? <img src={heroImage} alt={profil?.gambarHero?.alt || 'Layanan Harles Jujug'} /> : null}<div className="image-note"><span className="note-dot">✓</span><span><strong>{profil?.imageNoteTitle || 'Banyak urusan, satu solusi.'}</strong><small>{profil?.imageNoteSubtitle || 'Harles Jujug, siap meluncur!'}</small></span></div></div><div className="hero-sticker">Dekat di hati,<br /><strong>siap melayani.</strong></div></div></section>
    {welcomeCardOpen ? <div className="welcome-card-backdrop" role="presentation" onClick={() => setWelcomeCardOpen(false)}><article id="welcome-card" className="welcome-card" role="dialog" aria-modal="true" aria-labelledby="welcome-card-title" onClick={(event) => event.stopPropagation()}><div className="welcome-card-scroll">{welcomeCardImage || profileImage ? <img className="welcome-card-image" src={welcomeCardImage || profileImage} alt={profil?.welcomeCardImage?.alt || profil?.gambarProfil?.alt || 'Profil Harles Jujug'} /> : null}<div className="welcome-card-content"><span className="eyebrow">Profil perusahaan</span><h2 id="welcome-card-title">{profil?.welcomeCardTitle || 'Selamat datang di Harles Jujug'}</h2><h3 className="welcome-profile-title">{profil?.judulHeroProfil || 'Teman perjalanan.\nAndalan keseharian.'}</h3><p>{profil?.deskripsiProfil || profil?.welcomeCardDescription || 'Senang bisa hadir untuk membantu berbagai kebutuhan perjalanan, pengiriman, dan perawatan rumah Anda.'}</p><div className="vision-card"><b>Visi kami</b><span>{profil?.visi || ''}</span></div><div className="profile-details"><span><b>Jam operasional</b>{profil?.teksOperasionalProfil || ''}</span><span><b>Area jangkauan</b>{profil?.teksAreaProfil || ''}</span></div></div></div><button className="welcome-card-continue" type="button" onClick={() => setWelcomeCardOpen(false)}>Tutup &amp; Lanjutkan</button></article></div> : null}
    {activeOrderForm?.kind === 'passenger' ? <PassengerOrderModal config={activeOrderForm.config} whatsappUrl={whatsappUrl} onClose={() => setActiveOrderForm(null)} /> : null}
    {activeOrderForm?.kind === 'jujug' ? <JujugOrderModal config={activeOrderForm.config} whatsappUrl={whatsappUrl} onClose={() => setActiveOrderForm(null)} /> : null}
    {activeOrderForm && !['passenger', 'jujug'].includes(activeOrderForm.kind) ? <ServiceOrderModal kind={activeOrderForm.kind as Exclude<OrderFormKind, 'passenger' | 'jujug'>} config={activeOrderForm.config} whatsappUrl={whatsappUrl} onClose={() => setActiveOrderForm(null)} /> : null}
    <section id="layanan" className="services-section"><div className="container"><span className="eyebrow">Layanan kami</span><div className="section-heading"><h2>Apa pun urusannya,<br /><em>ada Harles Jujug.</em></h2><p>Pilih layanan harian untuk kebutuhan perjalanan, pengiriman, dan rumah tangga di sekitar Anda.</p></div><div className="service-category" id="layanan-jujug"><h3>Layanan Jujug</h3><div className="service-grid">{jujugServices.map((item, i) => <ServiceCard item={item} index={i} key={item.nama + '-' + i} whatsappUrl={whatsappUrl} appUrl={appUrl} number={i + 1} onOrderForm={(kind, config) => setActiveOrderForm({kind, config})} />)}</div></div><div className="service-category" id="layanan-rumah"><h3>Layanan Rumah</h3><div className="service-grid">{homeServices.map((item, i) => <ServiceCard item={item} index={i} number={i + 4} key={item.nama + '-' + i} whatsappUrl={whatsappUrl} appUrl={appUrl} onOrderForm={(kind, config) => setActiveOrderForm({kind, config})} />)}</div></div></div></section>
    <section id="keunggulan" className="benefits-section container"><span className="eyebrow">Kenapa Harles Jujug?</span><div className="benefit-layout"><div><h2>Dekat di hati.<br /><em>Siap melayani.</em></h2><p>Kami hadir membantu mengurus kebutuhan harian agar waktu Anda lebih leluasa.</p></div><div className="benefit-grid">{benefits.slice(0, 4).map((item, i) => <div className="benefit-card" key={item.judul + '-' + i}><h3>{item.judul || ''}</h3><p>{item.deskripsi || ''}</p></div>)}</div></div></section>
     <section id="cara-pesan" className="how-section"><div className="container"><span className="eyebrow">Cara pesan</span><div className="section-heading"><h2>Tinggal pesan,<br /><em>kami yang jalan.</em></h2><p>Alur pemesanan ringkas untuk berbagai layanan sesuai waktu yang Anda butuhkan.</p></div><div className="steps-grid">{steps.slice(0, 3).map((step, i) => <article className="step-card" key={step.judul + '-' + i}><span className="step-number">0{i + 1}</span><h3>{step.judul || ''}</h3><p>{step.deskripsi || ''}</p></article>)}</div><div className="how-actions"><Button href="#layanan" light><WhatsAppIcon />WhatsApp CS</Button><a className="outline-button" href={appUrl}>Dapatkan Aplikasi</a><strong className="how-slogan">Bisa Jujug Apa Bae!</strong></div><TutorialVideo url={tutorialVideoUrl} /></div></section>
    <section id="rating" className="rating-section container"><div className="section-heading"><div><span className="eyebrow">Rating pelanggan</span><h2>Dipercaya warga,<br /><em>diantar sepenuh hati.</em></h2></div></div><div className="rating-grid">{ratings.map((item, i) => <article className="rating-card" key={item.namaCustomer + '-' + i}><div className="rating-head"><div><strong>{item.namaCustomer}</strong><small>{item.layananDigunakan || 'Pelanggan Harles Jujug'}</small></div><Stars count={item.bintang || 5} /></div><p>“{item.ulasan}”</p><small className="served-by">{item.labelMitra || settings?.labelMitra || 'Mitra Driver'}: {item.namaDriver}</small></article>)}</div></section>
    <footer id="kontak" className="footer"><div className="container footer-grid"><div><a href="#profil" className="brand brand--footer"><Logo image={profil?.logoFooter || profil?.logo} /></a><h3 className="footer-company">PT. {profil?.nama || ''}</h3><p>{footerTagline.map((line) => <span key={line}>{line}</span>)}</p></div><div><h3>Layanan</h3><a href="#layanan-jujug">Layanan Jujug</a><a href="#layanan-rumah">Layanan Rumah</a></div><div><h3>Hubungi kami</h3><a href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp CS</a><a href={appUrl}>Download di Play Store ↗</a><a href={phoneHref}>{settings?.phoneDisplay || ''}</a></div><address><h3>Kantor kami</h3><p>{settings?.alamatKantor || profil?.alamatKantor || ''}</p><p className="footer-hours">{settings?.operatingHours || ''}</p><a href={phoneHref}>{settings?.phoneDisplay || ''}</a></address></div><div className="container footer-bottom"><span>{settings?.copyright || '© 2026 PT. Harles Cipta Karya. Hak cipta dilindungi.'}</span><span>Dari kebutuhan kecil, untuk hari yang lebih baik.</span></div></footer><a className="floating-chat" href={whatsappUrl} aria-label="Chat dengan customer service melalui WhatsApp" target="_blank" rel="noreferrer"><span><WhatsAppIcon /></span><b>Chat CS</b></a>
  </main>
}

function mapUrl(value: string, address: string) {
  const query = (value || address).trim()
  if (!query) return 'https://www.google.com/maps'
  const configuredMapUrl = safeExternalUrl(query, ['www.google.com', 'maps.google.com'])
  if (configuredMapUrl) return configuredMapUrl
  return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query)
}

function coordinateValue(value: string) {
  const coordinate = value.match(/(-?\d{1,3}(?:\.\d+)?)[,\s]+(-?\d{1,3}(?:\.\d+)?)/)
  return coordinate ? coordinate[1] + ', ' + coordinate[2] : value
}

function MapCoordinateField({value, onChange, address, label = 'Maps'}: {value: string; onChange: (value: string) => void; address: string; label?: string}) {
  const [showVehicle, setShowVehicle] = useState(label === 'Maps tujuan')
  useEffect(() => {
    if (label === 'Maps tujuan') return
    if (label === 'Maps penerima') setShowVehicle(document.querySelector('.order-form-card .eyebrow')?.textContent === 'Jujug Paketan')
  }, [label])
  const useCurrentLocation = () => {
    if (!navigator.geolocation) return
    navigator.geolocation.getCurrentPosition(
      ({coords}) => onChange(coords.latitude + ', ' + coords.longitude),
      undefined,
      {enableHighAccuracy: true, maximumAge: 0, timeout: 10000},
    )
  }
  return <label>{label}<input value={value} onChange={(event) => onChange(cleanFormText(event.target.value))} placeholder="Tempel link Maps atau koordinat" maxLength={MAX_FORM_TEXT} /><span className="order-map-actions"><button type="button" onClick={useCurrentLocation}>Ambil Titik Lokasi</button><MapLink value={value} address={address} /></span>{showVehicle ? <VehicleField value="Motor" onChange={() => undefined} /> : null}</label>
}

function MapLink({value, address}: {value: string; address: string}) {
  const location = (value || address).trim()
  const copyAndOpenMaps = () => {
    if (location && navigator.clipboard) void navigator.clipboard.writeText(location).catch(() => undefined)
  }
  return <a className="order-map-link" href={mapUrl(value, address)} target="_blank" rel="noreferrer" onClick={copyAndOpenMaps}>Buka Maps dan Salin Lokasi</a>
}

let selectedVehicle = 'Motor'
function VehicleField({value, onChange}: {value: string; onChange: (value: string) => void}) { return <label>Kendaraan<select data-vehicle-selector defaultValue={value} onChange={(event) => { selectedVehicle = event.target.value; onChange(event.target.value) }}><option>Motor</option><option>Mobil</option></select></label> }
function PassengerOrderModal({whatsappUrl, onClose, config}: {whatsappUrl: string; onClose: () => void; config?: ServiceConfig}) {
  const [name, setName] = useState('')
  const [pickupAddress, setPickupAddress] = useState('')
  const [pickupMaps, setPickupMaps] = useState('')
  const [destinationAddress, setDestinationAddress] = useState('')
  const [destinationMaps, setDestinationMaps] = useState('')
  const [notes, setNotes] = useState('')
  const vehicle = selectedVehicle
  const [payment, setPayment] = useState('Cash')
  const nameField = fieldConfig(config?.formFields, 'nama', 'Nama', 'Nama lengkap', true)
  const pickupField = fieldConfig(config?.formFields, 'alamatJemput', 'Alamat jemput', 'Jl. ...', true)
  const destinationField = fieldConfig(config?.formFields, 'alamatTujuan', 'Alamat tujuan', 'Jl. ...', true)

  const submitOrder = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const fallbackMessage = ['*JUJUG PENUMPANG*', '_{Layanan Transportasi Penumpang}_', '', '#Nama: ' + (name || '-'), '', '#Alamat Jemput: ' + (pickupAddress || '-'), '#Maps: ' + (pickupMaps || '-'), '', '#Alamat Tujuan: ' + (destinationAddress || '-'), '#Maps: ' + (destinationMaps || '-'), '', '#Catatan: ' + (notes || '-'), '#Kendaraan: ' + vehicle, '', '#Pembayaran: ' + payment, '', 'By *HARLES JUJUG*'].join('\n')
    const pickupCoordinate = coordinateValue(pickupMaps)
    const destinationCoordinate = coordinateValue(destinationMaps)
    const message = cleanFormText(applyMessageTemplate(config?.whatsappTemplate || config?.templatePesanWa, fallbackMessage.replace(pickupMaps || '-', pickupCoordinate).replace(destinationMaps || '-', destinationCoordinate), {nama: name || '-', alamatJemput: pickupAddress || '-', mapsJemput: pickupCoordinate || '-', alamatTujuan: destinationAddress || '-', mapsTujuan: destinationCoordinate || '-', catatan: notes || '-', kendaraan: vehicle, pembayaran: payment, namaLayanan: 'Jujug Penumpang'}), 4000)
    const baseUrl = whatsappUrl.split('?')[0]
    if (baseUrl) window.open(baseUrl + '?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer')
  }

  return <div className="order-form-backdrop" role="presentation" onClick={onClose}><form className="order-form-card" onSubmit={submitOrder} onClick={(event) => event.stopPropagation()}><div className="order-form-header"><div><span className="eyebrow">Jujug Penumpang</span><h2>Isi pesanan perjalanan</h2></div></div><p className="order-form-intro">Ambil titik lokasi atau tempel link Maps. Koordinatnya akan otomatis dikirim ke WhatsApp.</p><label>{nameField.label}<input value={name} onChange={(event) => setName(event.target.value)} placeholder={nameField.placeholder} required={nameField.required} /></label><div className="order-form-grid"><label>{pickupField.label}<input value={pickupAddress} onChange={(event) => setPickupAddress(event.target.value)} placeholder={pickupField.placeholder} required={pickupField.required} /></label><MapCoordinateField label="Maps jemput" value={pickupMaps} onChange={setPickupMaps} address={pickupAddress} /><label>{destinationField.label}<input value={destinationAddress} onChange={(event) => setDestinationAddress(event.target.value)} placeholder={destinationField.placeholder} required={destinationField.required} /></label><MapCoordinateField label="Maps tujuan" value={destinationMaps} onChange={setDestinationMaps} address={destinationAddress} /></div><label>Catatan<textarea value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="-" rows={2} /></label><fieldset><legend>Pembayaran</legend><label className="payment-option"><input type="radio" name="passenger-payment" value="Cash" checked={payment === 'Cash'} onChange={(event) => setPayment(event.target.value)} />Cash</label><label className="payment-option"><input type="radio" name="passenger-payment" value="Transfer" checked={payment === 'Transfer'} onChange={(event) => setPayment(event.target.value)} />Transfer</label></fieldset><div className="order-form-actions"><button className="order-form-submit" type="submit"><WhatsAppIcon />Kirim ke WhatsApp</button><button className="order-form-cancel" type="button" onClick={onClose}>Batal</button></div></form></div>
}
function ServiceOrderModal({kind, whatsappUrl, onClose, config: serviceConfig}: {kind: Exclude<OrderFormKind, 'passenger' | 'jujug'>; whatsappUrl: string; onClose: () => void; config?: ServiceConfig}) {
  const config = {
    paketan: {title: 'Jujug Paketan', subtitle: 'Layanan Kirim Dokumen, Paket, Parcel, dll'},
    resiki: {title: 'Resiki', subtitle: 'Layanan Kebersihan'},
    umbaih: {title: 'Umbaih', subtitle: 'Layanan Binatu'},
    jaga: {title: 'Jaga', subtitle: 'Layanan Pendampingan & Keamanan'},
  }[kind]
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const [maps, setMaps] = useState('')
  const [recipient, setRecipient] = useState('')
  const [recipientAddress, setRecipientAddress] = useState('')
  const [recipientMaps, setRecipientMaps] = useState('')
  const [items, setItems] = useState('')
  const [notes, setNotes] = useState('')
  const vehicle = selectedVehicle
  const [payment, setPayment] = useState('Cash')
  const [duration, setDuration] = useState('Short Time (Maks. 5 Jam)')
  const [staff, setStaff] = useState('Bebas')
  const [serviceType, setServiceType] = useState(kind === 'jaga' ? 'Pendampingan' : 'Pakaian')

  const submitOrder = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const list = items.split('\n').map((item) => item.trim()).filter(Boolean).map((item) => '- ' + item).join('\n') || '- ....'
    let message = ''
    if (kind === 'paketan') message = ['*JUJUG PAKETAN*', '_{Layanan Kirim Dokumen, Paket, Parcel, dll}_', '', '#Pengirim: ' + (name || '-'), '#Alamat: ' + (address || 'Jl.'), '#Maps: ' + (maps || '-'), '', '#Penerima: ' + (recipient || '-'), '#Alamat: ' + (recipientAddress || 'Jl.'), '#Maps: ' + (recipientMaps || '-'), '', '#Daftar:', list, '', '#Catatan: ' + (notes || '-'), '#Kendaraan: ' + vehicle, '', '#Pembayaran: ' + payment, '', 'By *HARLES JUJUG*'].join('\n')
    if (kind === 'resiki') message = ['*RESIKI*', '_{Layanan Kebersihan}_', '', '#Nama: ' + (name || '-'), '#Alamat: ' + (address || 'Jl.'), '#Maps: ' + (maps || '-'), '', '#Daftar:', list, '', '#Catatan: ' + (notes || '-'), '', '#Durasi waktu: ' + duration, '#Petugas: ' + staff, '', '#Pembayaran: ' + payment, '', 'By *HARLES JUJUG*'].join('\n')
    if (kind === 'umbaih') message = ['*UMBAIH*', '_{Layanan Binatu}_', '', '#Nama: ' + (name || '-'), '#Alamat: ' + (address || 'Jl.'), '#Maps: ' + (maps || '-'), '#Daftar:', list, '', '#Catatan: ' + (notes || '-'), '#Jenis: 🧺 (' + serviceType + ')', '#Petugas: ' + staff, '#Pembayaran: ' + payment, '', 'By *HARLES JUJUG*'].join('\n')
    if (kind === 'jaga') message = ['*JAGA*', '_{Layanan Pendampingan & Keamanan}_', '', '#Nama: ' + (name || '-'), '#Alamat: ' + (address || 'Jl.'), '#Maps: ' + (maps || '-'), '', '#Daftar:', list, '', '#Catatan: ' + (notes || '-'), '', '#Jenis: ' + serviceType, '#Petugas: ' + staff, '', '#Pembayaran: ' + payment, '', 'By *HARLES JUJUG*'].join('\n')
    const values = {nama: name || '-', alamat: address || 'Jl.', maps: maps || '-', penerima: recipient || '-', alamatPenerima: recipientAddress || 'Jl.', mapsPenerima: recipientMaps || '-', daftar: list, catatan: notes || '-', kendaraan: vehicle, jenis: serviceType, petugas: staff, durasiWaktu: duration, pembayaran: payment, namaLayanan: kind}
    message = cleanFormText(applyMessageTemplate(serviceConfig?.whatsappTemplate || serviceConfig?.templatePesanWa, message, values), 4000)
    const baseUrl = whatsappUrl.split('?')[0]
    if (baseUrl) window.open(baseUrl + '?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer')
  }

  const isPaketan = kind === 'paketan'
  return <div className="order-form-backdrop" role="presentation" onClick={onClose}><form className="order-form-card" onSubmit={submitOrder} onClick={(event) => event.stopPropagation()}><div className="order-form-header"><div><span className="eyebrow">{config.title}</span><h2>Isi detail layanan</h2></div></div><p className="order-form-intro">{config.subtitle}. Lengkapi formulir berikut agar detailnya otomatis masuk ke chat WhatsApp.</p>{isPaketan ? <div className="order-form-grid"><label>Pengirim<input value={name} onChange={(event) => setName(event.target.value)} placeholder="Nama pengirim" required /></label><label>Alamat pengirim<input value={address} onChange={(event) => setAddress(event.target.value)} placeholder="Jl. ..." required /></label><MapCoordinateField label="Maps pengirim" value={maps} onChange={setMaps} address={address} /><label>Penerima<input value={recipient} onChange={(event) => setRecipient(event.target.value)} placeholder="Nama penerima" required /></label><label>Alamat penerima<input value={recipientAddress} onChange={(event) => setRecipientAddress(event.target.value)} placeholder="Jl. ..." required /></label><MapCoordinateField label="Maps penerima" value={recipientMaps} onChange={setRecipientMaps} address={recipientAddress} /></div> : <><label>Nama<input value={name} onChange={(event) => setName(event.target.value)} placeholder="Nama lengkap" required /></label><div className="order-form-grid"><label>Alamat<input value={address} onChange={(event) => setAddress(event.target.value)} placeholder="Jl. ..." required /></label><MapCoordinateField value={maps} onChange={setMaps} address={address} /></div></>}<label>{isPaketan ? 'Daftar paket' : 'Daftar kebutuhan'} <small>(satu item per baris)</small><textarea value={items} onChange={(event) => setItems(event.target.value)} placeholder="- ...." rows={4} /></label>{kind !== 'paketan' ? <><label>Jenis layanan<select value={serviceType} onChange={(event) => setServiceType(event.target.value)}><option>{kind === 'jaga' ? 'Pendampingan' : kind === 'umbaih' ? 'Pakaian' : 'Kebersihan'}</option><option>{kind === 'jaga' ? 'Keamanan' : kind === 'umbaih' ? 'Barang lain' : 'Lainnya'}</option></select></label><label>Petugas<select value={staff} onChange={(event) => setStaff(event.target.value)}><option>Bebas</option><option>Pria</option><option>Wanita</option></select></label>{kind === 'resiki' ? <label>Durasi waktu<select value={duration} onChange={(event) => setDuration(event.target.value)}><option>Short Time (Maks. 5 Jam)</option><option>Full Time (Maks. 7 Jam)</option></select></label> : null}</> : null}<label>Catatan<textarea value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="-" rows={2} /></label><fieldset><legend>Pembayaran</legend><label className="payment-option"><input type="radio" name={kind + '-payment'} value="Cash" checked={payment === 'Cash'} onChange={(event) => setPayment(event.target.value)} />Cash</label><label className="payment-option"><input type="radio" name={kind + '-payment'} value="Transfer" checked={payment === 'Transfer'} onChange={(event) => setPayment(event.target.value)} />Transfer</label></fieldset><div className="order-form-actions"><button className="order-form-submit" type="submit"><WhatsAppIcon />Kirim ke WhatsApp</button><button className="order-form-cancel" type="button" onClick={onClose}>Batal</button></div></form></div>
}

