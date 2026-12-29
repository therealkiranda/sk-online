import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Search, ShoppingCart, Menu, X, Zap, ShieldCheck, Headset, Handshake, ArrowRight, CheckCircle2, Clock3, Copy, LockKeyhole, CircleHelp, PackageCheck } from 'lucide-react';
import './style.css';

const PRICE = 20;
const PRODUCT = 'Meta Facebook Ads Credit';
const STORE_KEY = 'sk_online_demo_orders_v1';
const money = n => `$${Number(n).toFixed(2)}`;
const readOrders = () => { try { return JSON.parse(localStorage.getItem(STORE_KEY) || '[]'); } catch { return []; } };
const saveOrders = orders => localStorage.setItem(STORE_KEY, JSON.stringify(orders));
const makeId = () => `SK-${new Date().getFullYear()}-${Math.random().toString(36).slice(2,8).toUpperCase()}`;

function App() {
  const [route, setRoute] = useState(window.location.hash || '#/');
  const [cart, setCart] = useState(0);
  const [modal, setModal] = useState('');
  const [menu, setMenu] = useState(false);
  const [orders, setOrders] = useState(readOrders());
  const [latest, setLatest] = useState(null);
  const [trackingId, setTrackingId] = useState('');
  const [trackingOrder, setTrackingOrder] = useState(null);
  const [form, setForm] = useState({name:'',email:'',country:'United Kingdom'});
  const [notice, setNotice] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => { const fn = () => setRoute(window.location.hash || '#/'); window.addEventListener('hashchange', fn); return () => window.removeEventListener('hashchange', fn); }, []);
  useEffect(() => { saveOrders(orders); }, [orders]);
  useEffect(() => { if (notice) { const t = setTimeout(() => setNotice(''), 3200); return () => clearTimeout(t); } }, [notice]);
  const isTrack = route.startsWith('#/track');
  const isSuccess = route.startsWith('#/success');
  const subtotal = PRICE * cart;

  const addToCart = () => { setCart(v => Math.max(1, v + 1)); setNotice('Meta Ads Credit added to your cart'); };
  const beginCheckout = () => { if (!cart) setCart(1); setModal('checkout'); };
  const placeDemoOrder = e => {
    e.preventDefault();
    if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) { setNotice('Please enter your name and a valid email address.'); return; }
    const order = { id: makeId(), name: form.name.trim(), email: form.email.trim(), country: form.country, product: PRODUCT, amount: PRICE * Math.max(1,cart), status: 'Pending', paymentStatus: 'Demo payment successful', createdAt: new Date().toISOString() };
    const next = [order, ...orders]; setOrders(next); setLatest(order); setCart(0); setModal(''); setRoute('#/success'); window.location.hash = '#/success'; setNotice('Demo payment successful · Order pending');
  };
  const findOrder = e => { e.preventDefault(); const found = orders.find(o => o.id.toLowerCase() === trackingId.trim().toLowerCase() || o.email.toLowerCase() === trackingId.trim().toLowerCase()); setTrackingOrder(found || null); if (!found) setNotice('No matching demo order found.'); };
  const updateStatus = (id,status) => setOrders(prev => prev.map(o => o.id === id ? {...o,status} : o));
  const copy = async value => { try { await navigator.clipboard.writeText(value); setNotice('Copied to clipboard'); } catch { setNotice(value); } };
  const resetDemo = () => { if (confirm('Delete all demo orders from this browser?')) { setOrders([]); setLatest(null); setTrackingOrder(null); setNotice('Demo orders cleared'); } };

  return <div className="app-shell">
    <div className="demo-strip"><span><span className="demo-dot"/> DEMO STORE</span><span>Payments are simulated · No money is charged</span></div>
    <header className="header">
      <a className="brand" href="#/" aria-label="SK Online home"><span className="brand-mark">SK</span><span className="brand-copy"><b>Online</b><small>Your Digital Growth Partner</small></span></a>
      <nav className="desktop-nav"><a href="#/">Home</a><a href="#product">Products</a><a href="#why">Why SK Online</a><a href="#/track">Track order</a></nav>
      <div className="head-actions"><button className="icon-btn" aria-label="Search" onClick={()=>setSearchOpen(v=>!v)}><Search size={23}/></button><button className="cart-btn" onClick={beginCheckout} aria-label="Shopping cart"><ShoppingCart size={24}/><span>{cart}</span></button><button className="icon-btn menu-btn" onClick={()=>setMenu(v=>!v)} aria-label="Menu">{menu?<X/>:<Menu/>}</button></div>
    </header>
    {searchOpen && <div className="search-panel"><input autoFocus placeholder="Search products..." onKeyDown={e=>e.key==='Enter'&&(document.getElementById('product')?.scrollIntoView({behavior:'smooth'}),setSearchOpen(false))}/><button onClick={()=>{document.getElementById('product')?.scrollIntoView({behavior:'smooth'});setSearchOpen(false)}}>Search</button></div>}
    {menu && <div className="mobile-menu"><a href="#/" onClick={()=>setMenu(false)}>Home</a><a href="#product" onClick={()=>setMenu(false)}>Products</a><a href="#why" onClick={()=>setMenu(false)}>Why SK Online</a><a href="#/track" onClick={()=>setMenu(false)}>Track order</a></div>}

    {isSuccess ? <main className="success-page"><div className="success-card"><div className="success-check"><CheckCircle2 size={42}/></div><div className="eyebrow">ORDER CONFIRMATION</div><h1>Payment successful!</h1><p className="success-lead">Thank you for shopping with SK Online. Your demo payment has been approved.</p>{latest && <><div className="success-order-number"><small>YOUR ORDER NUMBER</small><b>{latest.id}</b><button className="copy-btn" onClick={()=>copy(latest.id)}><Copy size={15}/> Copy</button></div><div className="success-details"><div><span>Product</span><b>{latest.product}</b></div><div><span>Amount paid</span><b>{money(latest.amount)} USD</b></div><div><span>Payment</span><b className="paid-demo">Successful · Demo</b></div></div><div className="status-block"><div className="status-icon"><Clock3/></div><div><b>Order pending</b><p>Your order has been received and is awaiting fulfillment.</p></div><span className="status-chip">Pending</span></div></>}<div className="demo-disclaimer">Demo transaction only. No PayPal account was contacted and no money was charged.</div><div className="success-actions"><a className="primary-btn" href="#/track" onClick={()=>latest&&setTrackingId(latest.id)}>Track my order <ArrowRight size={18}/></a><a className="outline-btn" href="#/">Continue shopping</a></div></div></main> : isTrack ? <main className="inner-page"><div className="eyebrow">ORDER SUPPORT</div><h1>Track your order</h1><p className="muted">Enter your order number or checkout email to view the latest demo status.</p><form className="track-form" onSubmit={findOrder}><input value={trackingId} onChange={e=>setTrackingId(e.target.value)} placeholder="Order number or email address" required/><button className="primary-btn">Find order <ArrowRight size={18}/></button></form>{trackingOrder && <OrderCard order={trackingOrder}/>}<div className="help-note"><CircleHelp size={20}/> Demo orders are stored in this browser only. Use the same browser to track them.</div></main> : <>
      {latest && <div className="success-banner"><CheckCircle2 size={18}/> Your demo order <b>{latest.id}</b> was created. <a href="#/track" onClick={()=>{setTrackingId(latest.id);setTrackingOrder(latest)}}>Track order <ArrowRight size={15}/></a></div>}
      <section className="hero">
        <div className="hero-glow glow-one"/><div className="hero-glow glow-two"/>
        <div className="hero-inner">
          <div className="hero-copy"><div className="meta-word"><span className="meta-loop">∞</span> Meta</div><h1>Facebook Ads<br/>Credit</h1><p>Grow your business with<br className="desktop-only"/> Meta Ads Credit</p><div className="price-ticket"><strong>$20</strong><i/><span>Facebook<br/>Ads Credit</span></div></div>
          <div className="hero-art" aria-label="Meta advertising illustration"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="float-bubble like">♥</div><div className="float-bubble love">♥</div><div className="meta-tile"><span>∞</span></div><div className="megaphone">📣</div><div className="spark spark-a">✦</div><div className="spark spark-b">✧</div></div>
          <div className="hero-benefits"><div><Zap/><span>Instant<br/>Delivery</span></div><i/><div><ShieldCheck/><span>100% Secure<br/>&amp; Reliable</span></div><i/><div><Headset/><span>Dedicated<br/>Support</span></div></div>
          <button className="hero-cta" onClick={beginCheckout}><ShoppingCart size={22}/> Buy Now <ArrowRight size={21}/></button>
        </div>
      </section>

      <section className="why-section" id="why"><div className="section-heading"><div className="eyebrow">THE SK ONLINE DIFFERENCE</div><h2>Why Choose SK Online?</h2><p>Trusted. Fast. Reliable.</p></div><div className="feature-grid"><Feature icon={<Zap/>} title="Instant Delivery" text="Quick order processing"/><Feature icon={<ShieldCheck/>} title="Secure Checkout" text="Protected checkout experience"/><Feature icon={<Handshake/>} title="Trusted Partner" text="Here to support your growth"/><Feature icon={<Headset/>} title="Dedicated Support" text="We're here when you need us"/></div></section>

      <section className="product-section" id="product"><div className="product-left"><div className="eyebrow">FEATURED DIGITAL PRODUCT</div><h2>Product Details</h2><div className="detail-box"><p><CheckCircle2/> Facebook Ads Credit value: <b>$20 USD</b></p><p><CheckCircle2/> Designed for Meta advertising</p><p><CheckCircle2/> Digital product demonstration</p><p><CheckCircle2/> Order status tracking included</p></div><div className="product-note"><LockKeyhole size={18}/><span>This preview demonstrates a digital-product checkout flow. Credit delivery is not included in demo mode.</span></div></div><div className="product-card"><div className="product-card-image"><div className="mini-meta">∞</div><span className="product-pill">DIGITAL PRODUCT</span></div><div className="product-card-body"><div className="rating">★★★★★ <small>SK Online featured product</small></div><h3>Meta Facebook Ads Credit</h3><p className="muted">Digital advertising credit · Demo listing</p><div className="product-price">$20.00 <del>$30.00</del></div><div className="stock"><span/> Available for demo order</div><button className="primary-btn full" onClick={beginCheckout}>Buy this product <ArrowRight size={18}/></button></div></div></section>
      <section className="bottom-cta"><div><h2>Ready to grow your business?</h2><p>Explore a simpler way to get started with digital advertising.</p></div><button onClick={beginCheckout}>Shop now <ArrowRight size={18}/></button></section>
      <footer className="footer"><div className="footer-brand"><span className="brand-mark">SK</span><b>Online</b></div><p>Your Digital Growth Partner</p><div className="footer-links"><a href="#product">Products</a><a href="#/track">Track order</a></div><small>© {new Date().getFullYear()} SK Online. Demonstration storefront.</small></footer>
    </>}

    {!isTrack && !isSuccess && <div className="sticky-buy"><div><b>$20.00</b><span><i/> Demo listing</span></div><button onClick={beginCheckout}><ShoppingCart size={20}/> Add to Cart</button></div>}
    <a className="whatsapp" href="https://wa.me/" target="_blank" rel="noreferrer" aria-label="WhatsApp support">◉</a>
    {modal==='checkout' && <div className="modal-backdrop" onMouseDown={e=>e.target===e.currentTarget&&setModal('')}><div className="modal"><button className="modal-close" onClick={()=>setModal('')}><X/></button><div className="eyebrow">SECURE CHECKOUT PREVIEW</div><h2>Complete your order</h2><div className="checkout-product"><div className="checkout-thumb">∞</div><div><b>{PRODUCT}</b><small>Digital product · Demo mode</small></div><strong>{money(subtotal || PRICE)}</strong></div><form onSubmit={placeDemoOrder}><label>Full name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your full name" required/></label><label>Email address<input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com" required/></label><label>Country<select value={form.country} onChange={e=>setForm({...form,country:e.target.value})}><option>United Kingdom</option><option>Nepal</option><option>United States</option><option>Other</option></select></label><div className="checkout-total"><span>Total</span><b>{money(subtotal || PRICE)} USD</b></div><div className="paypal-demo"><span className="paypal-word"><b>Pay</b><i>Pal</i></span><div><b>PayPal checkout preview</b><small>Demo only · No PayPal connection or charge</small></div><span className="demo-label">DEMO</span></div><button className="paypal-btn" type="submit">Continue with PayPal <ArrowRight size={18}/></button><p className="fine-print"><LockKeyhole size={13}/> Demonstration only. Clicking the button creates a pending demo order; no payment is processed.</p></form></div></div>}
    {notice && <div className="toast"><CheckCircle2 size={17}/>{notice}</div>}
  </div>;
}
function Feature({icon,title,text}) { return <div className="feature-card"><div className="feature-icon">{icon}</div><div><h3>{title}</h3><p>{text}</p></div></div>; }
function OrderCard({order}) { return <div className="order-card"><div className="order-top"><div><small>ORDER NUMBER</small><h3>{order.id}</h3></div><button className="copy-btn" onClick={()=>navigator.clipboard?.writeText(order.id)}><Copy size={16}/> Copy</button></div><div className="order-line"><span>Product</span><b>{order.product}</b></div><div className="order-line"><span>Total</span><b>{money(order.amount)} USD</b></div><div className="order-line"><span>Payment</span><b className="paid-demo">Successful · Demo</b></div><div className="status-block"><div className="status-icon"><Clock3/></div><div><b>Order {order.status}</b><p>Your order has been received and is awaiting fulfillment.</p></div><span className="status-chip">{order.status}</span></div><small className="order-date">Placed {new Date(order.createdAt).toLocaleString()}</small></div>; }
createRoot(document.getElementById('root')).render(<App/>);
