import { useState } from "react";

// ── DATA ──────────────────────────────────────────────────────────────────────
const CATEGORIES = ["All", "Electronics", "Fashion", "Home", "Food", "Sports", "Books"];

const PRODUCTS = [
  { id:1, name:"Wireless Earbuds Pro", price:12500, category:"Electronics", seller:"TechNaija Store", rating:4.5, reviews:128, stock:15, image:"🎧", desc:"True wireless, 24hr battery, noise cancelling." },
  { id:2, name:"Men's Kaftan (XL)", price:8500, category:"Fashion", seller:"Arewa Threads", rating:4.8, reviews:203, stock:30, image:"👘", desc:"Premium Hausa kaftan, hand embroidered." },
  { id:3, name:"Rice Cooker 5L", price:18000, category:"Home", seller:"HomeBase NG", rating:4.3, reviews:87, stock:8, image:"🍚", desc:"Non-stick pot, keep-warm function." },
  { id:4, name:"Zobo Drink (12 pack)", price:3600, category:"Food", seller:"Naija Drinks Co", rating:4.6, reviews:341, stock:50, image:"🥤", desc:"Natural hibiscus drink, no preservatives." },
  { id:5, name:"Football (Size 5)", price:5500, category:"Sports", seller:"SportZone Abuja", rating:4.4, reviews:65, stock:20, image:"⚽", desc:"FIFA quality, waterproof outer layer." },
  { id:6, name:"Quran with Tafsir", price:7200, category:"Books", seller:"Al-Ilm Books", rating:5.0, reviews:412, stock:40, image:"📖", desc:"Full Arabic text with English tafsir, hardcover." },
  { id:7, name:"Android Tablet 10\"", price:65000, category:"Electronics", seller:"TechNaija Store", rating:4.2, reviews:54, stock:5, image:"📱", desc:"4GB RAM, 64GB storage, 4G LTE." },
  { id:8, name:"Ladies Abaya", price:11000, category:"Fashion", seller:"Arewa Threads", rating:4.7, reviews:189, stock:22, image:"👗", desc:"Lightweight chiffon, available in all sizes." },
  { id:9, name:"Electric Kettle 1.8L", price:9800, category:"Home", seller:"HomeBase NG", rating:4.1, reviews:73, stock:12, image:"🫖", desc:"Auto shut-off, stainless interior, fast boil." },
  { id:10, name:"Suya Spice Pack", price:1500, category:"Food", seller:"Naija Drinks Co", rating:4.9, reviews:520, stock:100, image:"🌶️", desc:"Authentic Hausa suya spice, 200g." },
  { id:11, name:"Yoga Mat", price:6500, category:"Sports", seller:"SportZone Abuja", rating:4.3, reviews:48, stock:18, image:"🧘", desc:"Non-slip, 6mm thickness, carry strap included." },
  { id:12, name:"Python Programming Book", price:4500, category:"Books", seller:"Al-Ilm Books", rating:4.6, reviews:92, stock:25, image:"🐍", desc:"Complete guide for beginners to advanced." },
];

const BANK = { name: "First Bank Nigeria", account: "3012345678", accountName: "Fasaha Mall Ltd" };

// ── HELPERS ───────────────────────────────────────────────────────────────────
const fmt = (n) => "₦" + n.toLocaleString("en-NG");
const stars = (r) => "★".repeat(Math.floor(r)) + (r % 1 >= 0.5 ? "½" : "") + "☆".repeat(5 - Math.ceil(r));

// ── COMPONENTS ────────────────────────────────────────────────────────────────
function Toast({ msg, onClose }) {
  return (
    <div style={{position:"fixed",bottom:24,left:"50%",transform:"translateX(-50%)",background:"#1a1a2e",color:"#fff",padding:"12px 24px",borderRadius:8,zIndex:9999,fontSize:14,boxShadow:"0 4px 20px rgba(0,0,0,0.3)",display:"flex",alignItems:"center",gap:12}}>
      <span style={{color:"#f5a623"}}>✓</span> {msg}
      <button onClick={onClose} style={{background:"none",border:"none",color:"#aaa",cursor:"pointer",fontSize:16,lineHeight:1}}>×</button>
    </div>
  );
}

function Header({ cartCount, page, setPage, search, setSearch }) {
  return (
    <header style={{background:"#1a1a2e",color:"#fff",padding:"0 16px",position:"sticky",top:0,zIndex:100,boxShadow:"0 2px 12px rgba(0,0,0,0.4)"}}>
      <div style={{maxWidth:1100,margin:"0 auto"}}>
        <div style={{display:"flex",alignItems:"center",gap:12,padding:"12px 0"}}>
          <div onClick={()=>setPage("home")} style={{cursor:"pointer",display:"flex",alignItems:"center",gap:8,flexShrink:0}}>
            <span style={{fontSize:22}}>🏪</span>
            <div>
              <div style={{fontWeight:800,fontSize:18,letterSpacing:1,color:"#f5a623"}}>FASAHA</div>
              <div style={{fontSize:10,color:"#aaa",letterSpacing:2,marginTop:-2}}>MALL</div>
            </div>
          </div>
          <div style={{flex:1,display:"flex",background:"#fff",borderRadius:6,overflow:"hidden",border:"2px solid #f5a623"}}>
            <input
              value={search}
              onChange={e=>setSearch(e.target.value)}
              placeholder="Search products, sellers…"
              style={{flex:1,padding:"9px 14px",border:"none",outline:"none",fontSize:14,color:"#1a1a2e"}}
            />
            <button style={{background:"#f5a623",border:"none",padding:"0 16px",cursor:"pointer",fontSize:16}}>🔍</button>
          </div>
          <button onClick={()=>setPage("cart")} style={{background:"#f5a623",border:"none",borderRadius:6,padding:"9px 14px",cursor:"pointer",display:"flex",alignItems:"center",gap:6,fontWeight:700,color:"#1a1a2e",flexShrink:0}}>
            🛒 <span style={{background:"#1a1a2e",color:"#f5a623",borderRadius:"50%",width:20,height:20,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11}}>{cartCount}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

function ProductCard({ product, onAdd, onClick }) {
  return (
    <div onClick={()=>onClick(product)} style={{background:"#fff",borderRadius:10,overflow:"hidden",boxShadow:"0 2px 8px rgba(0,0,0,0.08)",cursor:"pointer",transition:"transform 0.15s,box-shadow 0.15s",display:"flex",flexDirection:"column"}}
      onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.boxShadow="0 8px 24px rgba(0,0,0,0.15)"}}
      onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="0 2px 8px rgba(0,0,0,0.08)"}}>
      <div style={{background:"#f8f8f8",display:"flex",alignItems:"center",justifyContent:"center",fontSize:56,padding:"28px 0",borderBottom:"1px solid #eee"}}>
        {product.image}
      </div>
      <div style={{padding:"14px",flex:1,display:"flex",flexDirection:"column",gap:6}}>
        <div style={{fontSize:12,color:"#888"}}>{product.seller}</div>
        <div style={{fontWeight:700,fontSize:15,color:"#1a1a2e",lineHeight:1.3}}>{product.name}</div>
        <div style={{color:"#f5a623",fontSize:12}}>{stars(product.rating)} <span style={{color:"#aaa"}}>({product.reviews})</span></div>
        <div style={{fontWeight:800,fontSize:18,color:"#e53e3e",marginTop:"auto"}}>{fmt(product.price)}</div>
        <div style={{fontSize:11,color:"#27ae60"}}>✓ Pay on delivery</div>
        <button
          onClick={e=>{e.stopPropagation();onAdd(product);}}
          style={{background:"#1a1a2e",color:"#f5a623",border:"none",borderRadius:6,padding:"9px",fontWeight:700,cursor:"pointer",fontSize:13,marginTop:4}}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

function ProductDetail({ product, onAdd, onBack }) {
  return (
    <div style={{maxWidth:700,margin:"0 auto",padding:20}}>
      <button onClick={onBack} style={{background:"none",border:"none",color:"#1a1a2e",cursor:"pointer",fontSize:14,marginBottom:16,display:"flex",alignItems:"center",gap:6}}>← Back</button>
      <div style={{background:"#fff",borderRadius:12,padding:28,boxShadow:"0 2px 12px rgba(0,0,0,0.1)"}}>
        <div style={{fontSize:90,textAlign:"center",background:"#f8f8f8",borderRadius:10,padding:"32px 0",marginBottom:24}}>{product.image}</div>
        <div style={{fontSize:12,color:"#888",marginBottom:4}}>Sold by: <b style={{color:"#1a1a2e"}}>{product.seller}</b></div>
        <h2 style={{margin:"0 0 8px",color:"#1a1a2e",fontSize:22}}>{product.name}</h2>
        <div style={{color:"#f5a623",marginBottom:8}}>{stars(product.rating)} <span style={{color:"#aaa",fontSize:13}}>({product.reviews} reviews)</span></div>
        <p style={{color:"#555",fontSize:14,lineHeight:1.7,marginBottom:16}}>{product.desc}</p>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16}}>
          <div style={{fontWeight:800,fontSize:28,color:"#e53e3e"}}>{fmt(product.price)}</div>
          <div style={{fontSize:13,color:"#27ae60",fontWeight:600}}>✓ {product.stock} in stock</div>
        </div>
        <div style={{background:"#fffbf0",border:"1px solid #f5a623",borderRadius:8,padding:"12px 16px",fontSize:13,color:"#7a5c00",marginBottom:20}}>
          💳 <b>Pay on Delivery</b> — Receive your item first, then transfer payment to our bank account.
        </div>
        <button onClick={()=>onAdd(product)} style={{width:"100%",background:"#f5a623",color:"#1a1a2e",border:"none",borderRadius:8,padding:"14px",fontWeight:800,fontSize:16,cursor:"pointer"}}>
          🛒 Add to Cart
        </button>
      </div>
    </div>
  );
}

function CartPage({ cart, setCart, setPage, setOrders, setToast }) {
  const total = cart.reduce((s,i)=>s+i.price*i.qty,0);
  const updateQty = (id,delta) => setCart(c=>c.map(i=>i.id===id?{...i,qty:Math.max(1,i.qty+delta)}:i));
  const remove = (id) => setCart(c=>c.filter(i=>i.id!==id));

  if (cart.length===0) return (
    <div style={{textAlign:"center",padding:"80px 20px",color:"#888"}}>
      <div style={{fontSize:64,marginBottom:16}}>🛒</div>
      <div style={{fontSize:18,fontWeight:700,color:"#1a1a2e",marginBottom:8}}>Your cart is empty</div>
      <div style={{fontSize:14,marginBottom:24}}>Add items from the marketplace to get started.</div>
      <button onClick={()=>setPage("home")} style={{background:"#f5a623",color:"#1a1a2e",border:"none",borderRadius:8,padding:"12px 28px",fontWeight:700,cursor:"pointer"}}>Shop Now</button>
    </div>
  );

  return (
    <div style={{maxWidth:800,margin:"0 auto",padding:20}}>
      <h2 style={{color:"#1a1a2e",marginBottom:20}}>🛒 Your Cart ({cart.length} items)</h2>
      <div style={{display:"flex",flexDirection:"column",gap:12,marginBottom:24}}>
        {cart.map(item=>(
          <div key={item.id} style={{background:"#fff",borderRadius:10,padding:"16px",display:"flex",alignItems:"center",gap:16,boxShadow:"0 2px 8px rgba(0,0,0,0.07)"}}>
            <div style={{fontSize:40,flexShrink:0}}>{item.image}</div>
            <div style={{flex:1}}>
              <div style={{fontWeight:700,color:"#1a1a2e",fontSize:15}}>{item.name}</div>
              <div style={{fontSize:12,color:"#888"}}>{item.seller}</div>
              <div style={{fontWeight:800,color:"#e53e3e",fontSize:16,marginTop:4}}>{fmt(item.price)}</div>
            </div>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <button onClick={()=>updateQty(item.id,-1)} style={{width:30,height:30,borderRadius:6,border:"1px solid #ddd",background:"#f5f5f5",cursor:"pointer",fontWeight:700,fontSize:16}}>−</button>
              <span style={{fontWeight:700,minWidth:20,textAlign:"center"}}>{item.qty}</span>
              <button onClick={()=>updateQty(item.id,1)} style={{width:30,height:30,borderRadius:6,border:"1px solid #ddd",background:"#f5f5f5",cursor:"pointer",fontWeight:700,fontSize:16}}>+</button>
            </div>
            <div style={{fontWeight:700,color:"#1a1a2e",minWidth:80,textAlign:"right"}}>{fmt(item.price*item.qty)}</div>
            <button onClick={()=>remove(item.id)} style={{background:"none",border:"none",color:"#e53e3e",cursor:"pointer",fontSize:18}}>🗑</button>
          </div>
        ))}
      </div>
      <div style={{background:"#fff",borderRadius:10,padding:20,boxShadow:"0 2px 8px rgba(0,0,0,0.07)"}}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:8,fontSize:14,color:"#555"}}>
          <span>Subtotal</span><span>{fmt(total)}</span>
        </div>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:8,fontSize:14,color:"#555"}}>
          <span>Delivery</span><span style={{color:"#27ae60"}}>Calculated at checkout</span>
        </div>
        <div style={{borderTop:"2px solid #eee",paddingTop:12,display:"flex",justifyContent:"space-between",fontWeight:800,fontSize:18,color:"#1a1a2e",marginBottom:16}}>
          <span>Total</span><span style={{color:"#e53e3e"}}>{fmt(total)}</span>
        </div>
        <div style={{background:"#fffbf0",border:"1px solid #f5a623",borderRadius:8,padding:"10px 14px",fontSize:12,color:"#7a5c00",marginBottom:16}}>
          💳 You will pay <b>after delivery</b> via direct bank transfer.
        </div>
        <button onClick={()=>setPage("checkout")} style={{width:"100%",background:"#f5a623",color:"#1a1a2e",border:"none",borderRadius:8,padding:"14px",fontWeight:800,fontSize:16,cursor:"pointer"}}>
          Proceed to Checkout →
        </button>
      </div>
    </div>
  );
}

function CheckoutPage({ cart, setCart, setPage, setOrders, setToast }) {
  const [form, setForm] = useState({name:"",phone:"",address:"",city:"",state:"",note:""});
  const [submitted, setSubmitted] = useState(false);
  const [orderId, setOrderId] = useState("");
  const total = cart.reduce((s,i)=>s+i.price*i.qty,0);
  const upd = (k,v) => setForm(f=>({...f,[k]:v}));

  const placeOrder = () => {
    if (!form.name||!form.phone||!form.address||!form.city||!form.state) {
      setToast("Please fill all required fields."); return;
    }
    const id = "FM-" + Date.now().toString().slice(-7);
    const order = { id, items:[...cart], total, customer:{...form}, status:"Pending", date: new Date().toLocaleDateString("en-NG") };
    setOrders(o=>[order,...o]);
    setOrderId(id);
    setCart([]);
    setSubmitted(true);
  };

  if (submitted) return (
    <div style={{maxWidth:600,margin:"0 auto",padding:20,textAlign:"center"}}>
      <div style={{background:"#fff",borderRadius:12,padding:36,boxShadow:"0 4px 20px rgba(0,0,0,0.1)"}}>
        <div style={{fontSize:64,marginBottom:16}}>🎉</div>
        <h2 style={{color:"#1a1a2e",marginBottom:8}}>Order Placed!</h2>
        <div style={{color:"#888",fontSize:14,marginBottom:20}}>Order ID: <b style={{color:"#f5a623"}}>{orderId}</b></div>
        <div style={{background:"#f0fff4",border:"1px solid #27ae60",borderRadius:10,padding:20,marginBottom:24,textAlign:"left"}}>
          <div style={{fontWeight:700,color:"#1a5c2a",marginBottom:12,fontSize:15}}>💳 Payment Instructions</div>
          <div style={{fontSize:14,color:"#2d4a38",lineHeight:2}}>
            <div>After you receive your delivery, transfer <b style={{color:"#e53e3e"}}>{fmt(total)}</b> to:</div>
            <div style={{background:"#fff",borderRadius:8,padding:"12px 16px",marginTop:10,border:"1px solid #c6f6d5"}}>
              <div>🏦 <b>Bank:</b> {BANK.name}</div>
              <div>🔢 <b>Account Number:</b> {BANK.account}</div>
              <div>👤 <b>Account Name:</b> {BANK.accountName}</div>
            </div>
            <div style={{marginTop:10,fontSize:12,color:"#555"}}>Use your Order ID <b>{orderId}</b> as payment reference.</div>
          </div>
        </div>
        <div style={{display:"flex",gap:12}}>
          <button onClick={()=>setPage("orders")} style={{flex:1,background:"#1a1a2e",color:"#f5a623",border:"none",borderRadius:8,padding:"12px",fontWeight:700,cursor:"pointer"}}>View My Orders</button>
          <button onClick={()=>setPage("home")} style={{flex:1,background:"#f5a623",color:"#1a1a2e",border:"none",borderRadius:8,padding:"12px",fontWeight:700,cursor:"pointer"}}>Continue Shopping</button>
        </div>
      </div>
    </div>
  );

  const field = (label,key,type="text",req=true) => (
    <div style={{marginBottom:14}}>
      <label style={{fontSize:13,fontWeight:600,color:"#444",display:"block",marginBottom:4}}>{label}{req&&<span style={{color:"#e53e3e"}}> *</span>}</label>
      <input type={type} value={form[key]} onChange={e=>upd(key,e.target.value)} style={{width:"100%",padding:"10px 12px",border:"1px solid #ddd",borderRadius:6,fontSize:14,outline:"none",boxSizing:"border-box"}} />
    </div>
  );

  return (
    <div style={{maxWidth:700,margin:"0 auto",padding:20}}>
      <button onClick={()=>setPage("cart")} style={{background:"none",border:"none",color:"#1a1a2e",cursor:"pointer",fontSize:14,marginBottom:16}}>← Back to Cart</button>
      <h2 style={{color:"#1a1a2e",marginBottom:20}}>📦 Delivery Details</h2>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
        <div style={{background:"#fff",borderRadius:10,padding:24,boxShadow:"0 2px 8px rgba(0,0,0,0.07)"}}>
          {field("Full Name","name")}
          {field("Phone Number","phone","tel")}
          {field("Delivery Address","address")}
          {field("City","city")}
          {field("State","state")}
          <div style={{marginBottom:14}}>
            <label style={{fontSize:13,fontWeight:600,color:"#444",display:"block",marginBottom:4}}>Order Note <span style={{color:"#aaa"}}>(optional)</span></label>
            <textarea value={form.note} onChange={e=>upd("note",e.target.value)} rows={3} style={{width:"100%",padding:"10px 12px",border:"1px solid #ddd",borderRadius:6,fontSize:14,outline:"none",boxSizing:"border-box",resize:"vertical"}} />
          </div>
        </div>
        <div>
          <div style={{background:"#fff",borderRadius:10,padding:20,boxShadow:"0 2px 8px rgba(0,0,0,0.07)",marginBottom:16}}>
            <div style={{fontWeight:700,fontSize:15,color:"#1a1a2e",marginBottom:12}}>Order Summary</div>
            {cart.map(i=>(
              <div key={i.id} style={{display:"flex",justifyContent:"space-between",fontSize:13,color:"#555",marginBottom:6}}>
                <span>{i.image} {i.name} × {i.qty}</span>
                <span style={{fontWeight:600}}>{fmt(i.price*i.qty)}</span>
              </div>
            ))}
            <div style={{borderTop:"2px solid #eee",paddingTop:10,marginTop:10,display:"flex",justifyContent:"space-between",fontWeight:800,fontSize:16,color:"#e53e3e"}}>
              <span>Total</span><span>{fmt(total)}</span>
            </div>
          </div>
          <div style={{background:"#fffbf0",border:"1px solid #f5a623",borderRadius:10,padding:16,fontSize:13,color:"#7a5c00",marginBottom:16}}>
            💡 You pay <b>after delivery</b> via bank transfer. No payment needed now.
          </div>
          <button onClick={placeOrder} style={{width:"100%",background:"#f5a623",color:"#1a1a2e",border:"none",borderRadius:8,padding:"14px",fontWeight:800,fontSize:16,cursor:"pointer"}}>
            ✅ Place Order (Pay on Delivery)
          </button>
        </div>
      </div>
    </div>
  );
}

function OrdersPage({ orders, setPage }) {
  const statusColor = {Pending:"#f5a623",Processing:"#3498db",Delivered:"#27ae60",Cancelled:"#e53e3e"};
  if (orders.length===0) return (
    <div style={{textAlign:"center",padding:"80px 20px",color:"#888"}}>
      <div style={{fontSize:64,marginBottom:16}}>📦</div>
      <div style={{fontSize:18,fontWeight:700,color:"#1a1a2e",marginBottom:8}}>No orders yet</div>
      <button onClick={()=>setPage("home")} style={{background:"#f5a623",color:"#1a1a2e",border:"none",borderRadius:8,padding:"12px 28px",fontWeight:700,cursor:"pointer",marginTop:12}}>Start Shopping</button>
    </div>
  );
  return (
    <div style={{maxWidth:800,margin:"0 auto",padding:20}}>
      <h2 style={{color:"#1a1a2e",marginBottom:20}}>📦 My Orders</h2>
      {orders.map(order=>(
        <div key={order.id} style={{background:"#fff",borderRadius:10,padding:20,marginBottom:16,boxShadow:"0 2px 8px rgba(0,0,0,0.07)"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
            <div>
              <div style={{fontWeight:700,color:"#1a1a2e",fontSize:15}}>Order {order.id}</div>
              <div style={{fontSize:12,color:"#888"}}>{order.date} · {order.items.length} item(s)</div>
            </div>
            <div style={{background:statusColor[order.status]||"#aaa",color:"#fff",borderRadius:6,padding:"4px 12px",fontSize:12,fontWeight:700}}>{order.status}</div>
          </div>
          <div style={{borderTop:"1px solid #eee",paddingTop:12,marginBottom:12}}>
            {order.items.map(i=>(
              <div key={i.id} style={{display:"flex",gap:10,marginBottom:6,fontSize:13,color:"#555",alignItems:"center"}}>
                <span>{i.image}</span><span style={{flex:1}}>{i.name} × {i.qty}</span><span style={{fontWeight:600}}>{fmt(i.price*i.qty)}</span>
              </div>
            ))}
          </div>
          <div style={{borderTop:"1px solid #eee",paddingTop:12,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <span style={{fontWeight:800,color:"#e53e3e",fontSize:16}}>Total: {fmt(order.total)}</span>
            {order.status==="Pending"&&(
              <div style={{fontSize:12,color:"#7a5c00",background:"#fffbf0",border:"1px solid #f5a623",borderRadius:6,padding:"6px 12px"}}>
                💳 Pay after delivery · Ref: {order.id}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

// ── MAIN APP ──────────────────────────────────────────────────────────────────
export default function BuyerApp() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [toast, setToastMsg] = useState(null);

  const setToast = (msg) => { setToastMsg(msg); setTimeout(()=>setToastMsg(null),3000); };

  const addToCart = (product) => {
    setCart(c => {
      const existing = c.find(i=>i.id===product.id);
      if (existing) return c.map(i=>i.id===product.id?{...i,qty:i.qty+1}:i);
      return [...c, {...product, qty:1}];
    });
    setToast(`${product.name} added to cart!`);
  };

  const filtered = PRODUCTS.filter(p =>
    (category==="All" || p.category===category) &&
    (search==="" || p.name.toLowerCase().includes(search.toLowerCase()) || p.seller.toLowerCase().includes(search.toLowerCase()))
  );

  const cartCount = cart.reduce((s,i)=>s+i.qty,0);

  return (
    <div style={{minHeight:"100vh",background:"#f5f5f0",fontFamily:"'Segoe UI',system-ui,sans-serif"}}>
      <Header cartCount={cartCount} page={page} setPage={p=>{setPage(p);setSelectedProduct(null);}} search={search} setSearch={setSearch} />

      {/* NAV */}
      <nav style={{background:"#1a1a2e",borderTop:"1px solid #2d2d4a"}}>
        <div style={{maxWidth:1100,margin:"0 auto",display:"flex",gap:4,padding:"0 16px",overflowX:"auto"}}>
          {["home","orders"].map(p=>(
            <button key={p} onClick={()=>{setPage(p);setSelectedProduct(null);}} style={{background:page===p?"#f5a623":"none",color:page===p?"#1a1a2e":"#ccc",border:"none",padding:"8px 16px",cursor:"pointer",fontSize:13,fontWeight:600,borderRadius:"0 0 6px 6px",textTransform:"capitalize",flexShrink:0}}>
              {p==="home"?"🏪 Shop":p==="orders"?"📦 My Orders":""}
            </button>
          ))}
        </div>
      </nav>

      <main style={{maxWidth:1100,margin:"0 auto",padding:"24px 16px 90px"}}>
        {page==="home" && !selectedProduct && (
          <>
            {/* HERO */}
            <div style={{background:"linear-gradient(135deg,#1a1a2e,#2d2d5a)",borderRadius:14,padding:"32px 28px",marginBottom:28,color:"#fff",position:"relative",overflow:"hidden"}}>
              <div style={{position:"absolute",right:-20,top:-20,fontSize:120,opacity:0.08}}>🛒</div>
              <div style={{fontSize:12,color:"#f5a623",letterSpacing:3,fontWeight:700,marginBottom:8}}>WELCOME TO</div>
              <h1 style={{margin:"0 0 8px",fontSize:"clamp(24px,4vw,40px)",fontWeight:900,letterSpacing:1}}>Fasaha Mall</h1>
              <p style={{margin:"0 0 20px",color:"#aaa",fontSize:15,maxWidth:400}}>Nigeria's multi-vendor marketplace. Shop everything, pay after delivery.</p>
              <div style={{display:"flex",gap:20,flexWrap:"wrap"}}>
                {[["🏪","500+","Products"],["🤝","Pay","On Delivery"],["🚚","Fast","Shipping"]].map(([icon,val,label])=>(
                  <div key={label} style={{display:"flex",alignItems:"center",gap:8}}>
                    <span style={{fontSize:20}}>{icon}</span>
                    <div><div style={{fontWeight:800,color:"#f5a623",fontSize:16}}>{val}</div><div style={{fontSize:11,color:"#aaa"}}>{label}</div></div>
                  </div>
                ))}
              </div>
            </div>

            {/* CATEGORIES */}
            <div style={{display:"flex",gap:8,overflowX:"auto",marginBottom:24,paddingBottom:4}}>
              {CATEGORIES.map(cat=>(
                <button key={cat} onClick={()=>setCategory(cat)} style={{background:category===cat?"#1a1a2e":"#fff",color:category===cat?"#f5a623":"#555",border:category===cat?"2px solid #1a1a2e":"2px solid #ddd",borderRadius:20,padding:"7px 18px",cursor:"pointer",fontWeight:600,fontSize:13,flexShrink:0,transition:"all 0.15s"}}>
                  {cat}
                </button>
              ))}
            </div>

            {/* PRODUCTS */}
            <div style={{fontSize:13,color:"#888",marginBottom:16}}>{filtered.length} products found</div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:16}}>
              {filtered.map(p=><ProductCard key={p.id} product={p} onAdd={addToCart} onClick={prod=>{setSelectedProduct(prod);}} />)}
            </div>
            {filtered.length===0&&<div style={{textAlign:"center",padding:"60px 0",color:"#aaa",fontSize:16}}>No products found for "{search}"</div>}
          </>
        )}

        {page==="home" && selectedProduct && (
          <ProductDetail product={selectedProduct} onAdd={addToCart} onBack={()=>setSelectedProduct(null)} />
        )}

        {page==="cart" && <CartPage cart={cart} setCart={setCart} setPage={p=>{setPage(p);setSelectedProduct(null);}} setOrders={setOrders} setToast={setToast} />}
        {page==="checkout" && <CheckoutPage cart={cart} setCart={setCart} setPage={p=>{setPage(p);setSelectedProduct(null);}} setOrders={setOrders} setToast={setToast} />}
        {page==="orders" && <OrdersPage orders={orders} setPage={p=>{setPage(p);setSelectedProduct(null);}} />}
      </main>

      {toast && <Toast msg={toast} onClose={()=>setToastMsg(null)} />}
    </div>
  );
}
