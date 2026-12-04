'use client';

import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Facebook,
  Headphones,
  Heart,
  Instagram,
  Laptop,
  Mail,
  MapPin,
  Menu,
  Monitor,
  PackageCheck,
  Phone,
  Search,
  ShoppingCart,
  Star,
  Truck,
  UserRound,
  X,
  Youtube,
} from 'lucide-react';
import { BrandLogo } from '@/components/brand-logo';

const imageUrls = {
  laptop: 'https://images.pexels.com/photos/331684/pexels-photo-331684.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  silverLaptop: 'https://images.pexels.com/photos/5351725/pexels-photo-5351725.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  deskLaptop: 'https://images.pexels.com/photos/16645416/pexels-photo-16645416.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  goldLaptop: 'https://images.pexels.com/photos/249542/pexels-photo-249542.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  gamingSetup: 'https://images.pexels.com/photos/17789647/pexels-photo-17789647.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  homeOffice: 'https://images.pexels.com/photos/15919233/pexels-photo-15919233.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  keyboard: 'https://images.pexels.com/photos/5380584/pexels-photo-5380584.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  cleanLaptop: 'https://images.pexels.com/photos/4884105/pexels-photo-4884105.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
};

const navItems = ['Laptops', 'Desktops', 'Gaming Gear', 'Monitors', 'Games Consoles', 'Phones & Tablets', 'Brands', 'Clearance'];
const brands = ['DELL', 'lenovo', 'msi', 'GIGABYTE', 'acer', 'ASUS'];

const categories = [
  { name: 'Home Laptops', image: imageUrls.silverLaptop, count: '146 items' },
  { name: 'Gaming Laptops', image: imageUrls.gamingSetup, count: '89 items' },
  { name: 'Business Laptops', image: imageUrls.deskLaptop, count: '74 items' },
  { name: 'Chromebooks', image: imageUrls.cleanLaptop, count: '38 items' },
  { name: 'Desk Laptops', image: imageUrls.laptop, count: '112 items' },
  { name: 'Home Desktops', image: imageUrls.homeOffice, count: '61 items' },
  { name: 'Gaming Desktops', image: imageUrls.gamingSetup, count: '53 items' },
  { name: 'Phones & Tablets', image: imageUrls.goldLaptop, count: '205 items' },
];

const products = [
  { name: 'Lenovo IdeaPad 1i 15.6” Laptop', spec: 'Intel Core i5 · 8GB RAM · 512GB SSD', price: '£429.99', oldPrice: '£499.99', image: imageUrls.silverLaptop, badge: 'Best seller' },
  { name: 'ASUS Vivobook Go 15 OLED', spec: 'Ryzen 5 · 16GB RAM · 512GB SSD', price: '£549.99', oldPrice: '£629.99', image: imageUrls.laptop, badge: 'Excellent value' },
  { name: 'Acer Aspire 3 Everyday Laptop', spec: 'Intel Core i3 · 8GB RAM · 256GB SSD', price: '£329.99', oldPrice: '£379.99', image: imageUrls.cleanLaptop, badge: 'New' },
  { name: 'MSI Katana 15 Gaming Laptop', spec: 'Intel i7 · RTX 4060 · 16GB RAM', price: '£899.99', oldPrice: '£999.99', image: imageUrls.gamingSetup, badge: 'Gaming pick' },
  { name: 'Lenovo LOQ 15 Gaming Laptop', spec: 'Ryzen 7 · RTX 4060 · 16GB RAM', price: '£849.99', oldPrice: '£949.99', image: imageUrls.homeOffice, badge: 'Top rated' },
];

const comparisonRows = [
  { image: imageUrls.laptop, name: 'HP 14s-dq Laptop', detail: 'Intel i3 · 8GB · 256GB SSD', price: '£299.99' },
  { image: imageUrls.silverLaptop, name: 'Lenovo IdeaPad 1i', detail: 'Intel i5 · 8GB · 512GB SSD', price: '£429.99' },
  { image: imageUrls.cleanLaptop, name: 'Acer Aspire 3', detail: 'Intel i3 · 8GB · 256GB SSD', price: '£329.99' },
  { image: imageUrls.goldLaptop, name: 'ASUS Vivobook Go', detail: 'Ryzen 5 · 16GB · 512GB SSD', price: '£549.99' },
  { image: imageUrls.deskLaptop, name: 'Dell Inspiron 15', detail: 'Intel i5 · 16GB · 512GB SSD', price: '£599.99' },
];

const reviews = [
  { author: 'Sarah J.', date: '2 days ago', title: 'Excellent service and fast delivery', text: 'My new laptop arrived the next morning, perfectly packed and exactly as described. The team were friendly and helpful from start to finish.' },
  { author: 'Mark T.', date: '5 days ago', title: 'Great value for money', text: 'Found the best price for the gaming laptop I wanted and checkout was refreshingly simple. Would definitely shop here again.' },
  { author: 'Kieran W.', date: '1 week ago', title: 'A brilliant online shop', text: 'Good range of products, clear specifications and quick delivery updates. The laptop is fantastic and the price was unbeatable.' },
  { author: 'Linda P.', date: '2 weeks ago', title: 'Helpful and trustworthy', text: 'I called for advice before ordering and got honest, useful guidance. The machine arrived quickly and works beautifully.' },
];

function Rating({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? 'rating rating-compact' : 'rating'} aria-label="5 out of 5 stars">
      {[1, 2, 3, 4, 5].map((star) => <Star key={star} size={compact ? 11 : 14} fill="currentColor" strokeWidth={1.5} />)}
    </div>
  );
}

export default function Home() {
  const [cartCount, setCartCount] = useState(0);
  const [search, setSearch] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [categoryStart, setCategoryStart] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSent, setNewsletterSent] = useState(false);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return products;
    return products.filter((product) => `${product.name} ${product.spec}`.toLowerCase().includes(query));
  }, [search]);

  const addToCart = () => setCartCount((count) => count + 1);

  const submitNewsletter = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSent(true);
    setNewsletterEmail('');
  };

  return (
    <main className="site-shell">
      <div className="top-strip"><span>New &amp; refurbished tech</span><span>Free next-day delivery</span><span>Up to 40% off home laptops</span></div>
      <header className="header">
        <div className="header-main container">
          <button className="mobile-menu-button" onClick={() => setMenuOpen((open) => !open)} aria-label="Open menu"><Menu size={21} /></button>
          <BrandLogo />
          <div className="search-wrap">
            <Search size={17} />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="What are you looking for?" aria-label="Search products" />
            {search && <button onClick={() => setSearch('')} aria-label="Clear search"><X size={15} /></button>}
          </div>
          <div className="header-actions">
            <button className="header-action"><UserRound size={20} /><span>My account<small>Sign in / Register</small></span></button>
            <button className="header-action heart-action"><Heart size={20} /><span>Wishlist<small>0 items</small></span></button>
            <button className="cart-button"><ShoppingCart size={20} /><span>Basket<small>{cartCount} items</small></span>{cartCount > 0 && <b>{cartCount}</b>}</button>
          </div>
        </div>
        <nav className={`main-nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
          <div className="container nav-inner">
            {navItems.map((item, index) => <a key={item} href={`#${index === 0 ? 'recommendations' : index === 7 ? 'offers' : 'categories'}`} className={item === 'Clearance' ? 'clearance-link' : ''}>{item}{index < 7 && <ChevronDown size={12} />}</a>)}
          </div>
        </nav>
        <div className="service-strip"><div className="container service-inner"><span><Truck size={16} /> Free next-day delivery</span><span><PackageCheck size={16} /> 30-day returns</span><span><Headphones size={16} /> Expert advice</span><span><BadgeCheck size={16} /> New &amp; refurbished deals</span></div></div>
      </header>

      <section className="hero container" id="top">
        <div className="hero-copy"><p className="eyebrow">THE NEXT GENERATION IS HERE</p><h1>GTA 6 IS HERE!</h1><p>The wait for the biggest game in the world is nearly over. Get ready to play it the way it was meant to be played with Foliotech gaming tech.</p><button className="hero-button">Shop gaming <ArrowRight size={16} /></button></div>
        <div className="hero-console console-left"><div className="console-light" /><div className="console-body" /><div className="controller controller-left" /></div>
        <div className="hero-console console-right"><div className="console-top" /><div className="console-body" /><div className="controller controller-right" /></div>
        <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
      </section>

      <section className="brand-row container" aria-label="Popular brands">{brands.map((brand, index) => <span key={brand} className={`brand brand-${index}`}>{brand}</span>)}</section>

      <section className="section container" id="recommendations">
        <div className="section-heading centered"><span>Popular right now</span><h2>See Our Refurbished Tech Recommendations</h2><p>Save money without sacrificing performance with quality checked computers from trusted brands. Shop new and refurbished deals across home, gaming and business tech.</p></div>
        <div className="recommendation-card">
          <div className="recommendation-tabs"><span className="active">Best laptops</span><span>Most popular</span><span>Great value</span><span>Gaming favourites</span></div>
          <div className="comparison-grid">{comparisonRows.map((item) => <article className="comparison-item" key={item.name}><div className="comparison-image"><img src={item.image} alt={item.name} /></div><h3>{item.name}</h3><p>{item.detail}</p><ul><li>Windows 11 ready</li><li>Free next-day delivery</li><li>12-month warranty</li></ul><strong>{item.price}</strong><button onClick={addToCart}>Add to basket</button></article>)}</div>
          <div className="recommendation-footer"><span>Prices checked daily for the best possible deal</span><a href="#offers">View all laptops <ArrowRight size={14} /></a></div>
        </div>
      </section>

      <section className="section container" id="categories">
        <div className="section-heading category-heading"><div><span>Browse by product type</span><h2>Top Categories</h2></div><div className="carousel-controls"><button onClick={() => setCategoryStart(Math.max(0, categoryStart - 1))} aria-label="Previous categories"><ChevronLeft size={18} /></button><button onClick={() => setCategoryStart(Math.min(categories.length - 5, categoryStart + 1))} aria-label="Next categories"><ChevronRight size={18} /></button></div></div>
        <div className="category-window"><div className="category-grid" style={{ transform: `translateX(-${categoryStart * 12.5}%)` }}>{categories.map((category) => <a href="#recommendations" className="category-card" key={category.name}><div className="category-image"><img src={category.image} alt="" /></div><h3>{category.name}</h3><p>{category.count}</p></a>)}</div></div>
      </section>

      <section className="promo-row container" id="offers"><article className="promo-card promo-laptop"><div><span>Weekly deal</span><h2>Save up to <b>40%</b> off<br />Home Laptops</h2><button onClick={() => setSearch('laptop')}>Shop now <ArrowRight size={14} /></button></div><img src={imageUrls.silverLaptop} alt="Silver laptop" /></article><article className="promo-card promo-chromebook"><div><span>Perfect for study</span><h2>From just <b>£219</b><br />Chromebook Laptops</h2><button onClick={() => setSearch('laptop')}>Shop now <ArrowRight size={14} /></button></div><img src={imageUrls.cleanLaptop} alt="Chromebook laptop" /></article></section>

      <section className="gaming-section container"><div className="gaming-copy"><span className="eyebrow blue">POWER UP YOUR SETUP</span><h2>Experience ultimate<br /><strong>gaming performance</strong></h2><p>Outrageous power, incredible graphics and the perfect screen. Build the setup you have always wanted with our expert gaming range.</p><button className="dark-button">Explore gaming <ArrowRight size={15} /></button></div><div className="gaming-image"><img src={imageUrls.gamingSetup} alt="RGB gaming setup" /><div className="image-glow" /></div></section>

      <section className="lenovo-banner container"><div className="lenovo-image"><img src={imageUrls.homeOffice} alt="Lenovo laptop on a desk" /></div><div className="lenovo-copy"><p className="eyebrow">BUILT FOR WHAT'S NEXT</p><h2>Lenovo IdeaPad Laptops</h2><p>Reliable, versatile and made for everyday life. Discover laptops with the performance to work, study and play without slowing down.</p><div className="lenovo-pills"><span>Windows 11 ready</span><span>Fast & reliable</span><span>Refurbished value</span><span>Ideal for students</span></div><button className="red-button" onClick={() => setSearch('Lenovo')}>Shop Lenovo <ArrowRight size={15} /></button></div></section>

      <section className="section container product-section"><div className="section-heading category-heading"><div><span>Hand-picked for you</span><h2>Laptop & Desktop Computers for Home & Gaming</h2></div><a className="text-link" href="#recommendations">View all products <ArrowRight size={15} /></a></div><div className="product-grid">{filteredProducts.map((product) => <article className="product-card" key={product.name}><div className="product-top"><span>{product.badge}</span><button aria-label={`Add ${product.name} to wishlist`}><Heart size={16} /></button></div><div className="product-image"><img src={product.image} alt={product.name} /></div><Rating compact /><h3>{product.name}</h3><p>{product.spec}</p><div className="price-row"><strong>{product.price}</strong><del>{product.oldPrice}</del></div><button className="product-button" onClick={addToCart}>Add to basket</button></article>)}</div>{filteredProducts.length === 0 && <p className="empty-products">No products matched that search. Try “laptop” or “Lenovo”.</p>}</section>

      <section className="benefits-section"><div className="container"><div className="section-heading centered"><span>We make buying tech easy</span><h2>Why shop with Foliotech?</h2><p>Friendly service, fair prices and dependable tech from a team that knows computers.</p></div><div className="benefit-grid"><article><div className="benefit-icon"><ShieldCheckIcon /></div><h3>Greener electricity</h3><p>Our refurbished tech helps reduce waste and gives great devices a second life.</p></article><article><div className="benefit-icon"><CircleHelp size={22} /></div><h3>Expert customer support</h3><p>Real people are on hand to help you find the right machine for your needs.</p></article><article><div className="benefit-icon"><Heart size={22} /></div><h3>Support a family business</h3><p>We are proud to be independent, honest and focused on making customers happy.</p></article></div></div></section>

      <section className="featured-review container"><div className="review-card"><div className="review-card-top"><Rating /><span>Verified customer</span></div><p className="quote">“Absolutely fantastic service. The laptop arrived in perfect condition, was incredibly well packaged and the price was better than anywhere else. I will definitely be using Foliotech again.”</p><strong>One of our favourite reviews!</strong><small>Trusted by thousands of happy customers</small></div></section>

      <section className="review-section"><div className="container"><div className="section-heading centered"><span>Real words from real customers</span><h2>What our customers say</h2><div className="review-score"><Rating /><strong>Excellent</strong><span>4.8 out of 5 from 2,100+ reviews</span></div></div><div className="reviews-grid">{reviews.map((review) => <article className="customer-review" key={review.author}><div className="review-top"><Rating compact /><span>{review.date}</span></div><h3>{review.title}</h3><p>{review.text}</p><footer><div className="review-avatar">{review.author.charAt(0)}</div><span>{review.author}</span><BadgeCheck size={13} /></footer></article>)}</div></div></section>

      <footer className="footer"><div className="newsletter container"><div><span>Stay in the loop</span><h2>Join our newsletter</h2><p>New products, exclusive offers and helpful tech tips — straight to your inbox.</p></div>{newsletterSent ? <div className="newsletter-success"><BadgeCheck size={19} /> You&apos;re on the list. Thanks!</div> : <form onSubmit={submitNewsletter}><label className="sr-only" htmlFor="email">Email address</label><input id="email" type="email" placeholder="Your email address" value={newsletterEmail} onChange={(event) => setNewsletterEmail(event.target.value)} required /><button type="submit">Sign me up <ArrowRight size={15} /></button></form>}</div><div className="footer-main container"><div className="footer-about"><BrandLogo variant="footer" /><p>Demo storefront for accessible technology, clear pricing and friendly online service.</p><div className="socials"><a href="#facebook-dummy" aria-label="Facebook (Dummy)" title="Dummy Facebook"><Facebook size={16} /></a><a href="#instagram-dummy" aria-label="Instagram (Dummy)" title="Dummy Instagram"><Instagram size={16} /></a><a href="#youtube-dummy" aria-label="YouTube (Dummy)" title="Dummy YouTube"><Youtube size={16} /></a></div></div><div><h3>Contact us</h3><a href="tel:+000000000000"><Phone size={14} /> +00 0000 000000</a><a href="mailto:contact@example.com"><Mail size={14} /> contact@example.com</a><a href="#dummy-address"><MapPin size={14} /> 123 Dummy Street, Sample City</a></div><div><h3>Delivery & returns</h3><a href="#top">Delivery information</a><a href="#top">Returns and refunds</a><a href="#top">Terms and conditions</a><a href="#top">Privacy policy</a></div><div><h3>Help and info</h3><a href="#top">About Foliotech</a><a href="#top">Contact us</a><a href="#top">FAQs</a><a href="#top">Buying guides</a></div><div><h3>Quick links</h3><a href="#categories">Laptops</a><a href="#categories">Desktops</a><a href="#categories">Gaming</a><a href="#offers">Clearance</a></div></div><div className="footer-bottom container"><span>© 2026 Foliotech. All rights reserved.</span><span>Secure payment <b>VISA</b> <b>mastercard</b> <b>PayPal</b></span></div></footer>
      <a className="help-bubble" href="#top" aria-label="Need help"><Headphones size={19} /></a>
    </main>
  );
}

function ShieldCheckIcon() {
  return <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 3 5 6v5c0 4.8 2.9 8.4 7 10 4.1-1.6 7-5.2 7-10V6l-7-3Z" /><path d="m8.6 12 2.2 2.2 4.5-4.5" /></svg>;
}
