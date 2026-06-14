import { useState } from "react";

// ── MOCK DATA ─────────────────────────────────────────────────────────────────
const SELLER = { name: "TechNaija Store", email: "technaija@fasahamall.com", joined: "Jan 2026" };

const INITIAL_PRODUCTS = [
  { id:1, name:"Wireless Earbuds Pro", price:12500, category:"Electronics", stock:15, rating:4.5, reviews:128, image:"🎧", status:"Active" },
  { id:2, name:"Android Tablet 10\"", price:65000, category:"Electronics", stock:5, rating:4.2, reviews:54, image:"📱", status:"Active" },
  { id:3, name:"Bluetooth Speaker", price:9500, category:"Electronics", stock:0, rating:4.0, reviews:12, image:"🔊", status:"Out of Stock" },
  { id:4, name:"Power Bank 20000mAh", price:8200, category:"Electronics", stock:22, rating:4.6, reviews:88, image:"🔋", status:"Active" },
];

const INITIAL_ORDERS = [
  { id:"FM-1029384", customer:"Aisha Bello", phone:"08031234567", address:"12 Yandoto Road, Talata Mafara, Zamfara", items:[{name:"Wireless Earbuds Pro",qty:2,price:12500}], total:25000, status:"Pending", date:"2026-06-12" },
  { id:"FM-1029301", customer:"Musa Ibrahim", phone:"08056781234", address:"45 Sabon Gari, Kano", items:[{name:"Android Tablet 10\"",qty:1,price:65000}], total:65000, status:"Processing", date:"2026-06-11" },
  { id:"FM-1029277", customer:"Fatima Sani", phone:"08098765432", address:"7 Unguwar Rimi, Sokoto", items:[{name:"Power Bank 20000mAh",qty:3,price:8200}], total:24600, status:"Delivered", date:"2026-06-09" },
  { id:"FM-1029260", customer:"Yusuf Garba", phone:"08123456789", address:"3 Bypass Road, Gusau", items:[{name:"Wireless Earbuds Pro",qty:1,price:12500},{name:"Power Bank 20000mAh",qty:1,price:8200}], total:20700, status:"Pending", date:"2026-06-08" },
];

const CATEGORIES = ["Electronics","Fashion","Home","Food","Sports","Books"];
const STATUS_FLOW = ["Pending","Processing","Delivered","Cancelled"];
const STATUS_COLOR = { Pending:"#f5a623", Processing:"#3498db", Delivered:"#27ae60", Cancelled:"#e53e3e" };

const fmt = (n) => "₦" + n.toLocaleString("en-NG");

// ── TOAST ─────────────────────────────────────────────────────────────────────
function Toast({ msg, onClose }) {
  return (
    <div style={{position:"fixed",bottom:24,left:"50%",transform:"translateX(-50%)",background:"#1a1a2e",color:"#fff",padding:"12px 24px",borderRadius:8,zIndex:9999,fontSize:14,boxShadow:"0 4px 20px rgba(0,0,0,0.3)",display:"flex",alignItems:"center",gap:12}}>
      <span style={{color:"#f5a623"}}>✓</span> {msg}
      <button onClick={onClose} style={{background:"none",border:"none",color:"#aaa",cursor:"pointer",fontSize:16,lineHeight:1}}>×</button>
    </div>
  );
}

// ── SIDEBAR ───────────────────────────────────────────────────────────────────
function Sidebar({ page, setPage, mobileOpen, setMobileOpen }) {
  const items = [
    { key:"overview", icon:"📊", label:"Overview" },
    { key:"products", icon:"📦", label:"Products" },
    { key:"orders", icon:"🧾", label:"Orders" },
    { key:"add", icon:"➕", label:"Add Product" },
  ];
  return (
    <>
      {mobileOpen && <div onClick={()=>setMobileOpen(false)} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.4)",zIndex:99}} />}
      <aside style={{
        width:220, background:"#1a1a2e", color:"#fff", flexShrink:0, minHeight:"100vh",
        position:"fixed", left: mobileOpen?0:-240, top:0, transition:"left 0.2s", zIndex:100,
      }} className="sidebar">
        <div style={{padding:"24px 20px",borderBottom:"1px solid #2d2d4a"}}>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <span style={{fontSize:22}}>🏪</span>
            <div>
              <div style={{fontWeight:800,fontSize:16,letterSpacing:1,color:"#f5a623"}}>FASAHA</div>
              <div style={{fontSize:9,color:"#aaa",letterSpacing:2,marginTop:-2}}>SELLER HUB</div>
            </div>
          </div>
        </div>
        <div style={{padding:"16px 0"}}>
          {items.map(item=>(
            <button key={item.key} onClick={()=>{setPage(item.key);setMobileOpen(false);}}
              style={{
                width:"100%",textAlign:"left",background:page===item.key?"#f5a623":"none",
                color:page===item.key?"#1a1a2e":"#ccc",border:"none",padding:"12px 20px",
                cursor:"pointer",fontSize:14,fontWeight:600,display:"flex",alignItems:"center",gap:10
              }}>
              <span style={{fontSize:16}}>{item.icon}</span>{item.label}
            </button>
          ))}
        </div>
        <div style={{position:"absolute",bottom:0,left:0,right:0,padding:16,borderTop:"1px solid #2d2d4a"}}>
          <div style={{fontSize:12,color:"#aaa"}}>Logged in as</div>
          <div style={{fontWeight:700,fontSize:13,color:"#fff"}}>{SELLER.name}</div>
        </div>
      </aside>
      <style>{`
        @media (min-width: 768px) {
          .sidebar { left: 0 !important; }
          .main-content { margin-left: 220px; }
          .menu-toggle { display: none !important; }
        }
      `}</style>
    </>
  );
}

// ── OVERVIEW ──────────────────────────────────────────────────────────────────
function Overview({ products, orders }) {
  const totalRevenue = orders.filter(o=>o.status==="Delivered").reduce((s,o)=>s+o.total,0);
  const pendingOrders = orders.filter(o=>o.status==="Pending").length;
  const lowStock = products.filter(p=>p.stock<=5 && p.stock>0).length;
  const outOfStock = products.filter(p=>p.stock===0).length;

  const stats = [
    { label:"Total Products", value:products.length, icon:"📦", color:"#3498db" },
    { label:"Pending Orders", value:pendingOrders, icon:"⏳", color:"#f5a623" },
    { label:"Revenue (Delivered)", value:fmt(totalRevenue), icon:"💰", color:"#27ae60" },
    { label:"Low / Out of Stock", value:`${lowStock} / ${outOfStock}`, icon:"⚠️", color:"#e53e3e" },
  ];

  return (
    <div>
      <h2 style={{color:"#1a1a2e",marginBottom:4}}>📊 Overview</h2>
      <p style={{color:"#888",fontSize:14,marginBottom:24}}>Welcome back, {SELLER.name}</p>

      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:16,marginBottom:32}}>
        {stats.map(s=>(
          <div key={s.label} style={{background:"#fff",borderRadius:10,padding:18,boxShadow:"0 2px 8px rgba(0,0,0,0.07)",borderLeft:`4px solid ${s.color}`}}>
            <div style={{fontSize:24,marginBottom:8}}>{s.icon}</div>
            <div style={{fontWeight:800,fontSize:20,color:"#1a1a2e"}}>{s.value}</div>
            <div style={{fontSize:12,color:"#888",marginTop:2}}>{s.label}</div>
          </div>
        ))}
      </div>

      <h3 style={{color:"#1a1a2e",marginBottom:12,fontSize:16}}>🧾 Recent Orders</h3>
      <div style={{background:"#fff",borderRadius:10,boxShadow:"0 2px 8px rgba(0,0,0,0.07)",overflow:"hidden"}}>
        {orders.slice(0,4).map((o,i)=>(
          <div key={o.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"14px 18px",borderBottom:i<3?"1px solid #f0f0f0":"none",flexWrap:"wrap",gap:8}}>
            <div>
              <div style={{fontWeight:700,color:"#1a1a2e",fontSize:14}}>{o.id}</div>
              <div style={{fontSize:12,color:"#888"}}>{o.customer} · {o.date}</div>
            </div>
            <div style={{display:"flex",alignItems:"center",gap:12}}>
              <span style={{fontWeight:700,color:"#1a1a2e"}}>{fmt(o.total)}</span>
              <span style={{background:STATUS_COLOR[o.status],color:"#fff",borderRadius:6,padding:"4px 10px",fontSize:11,fontWeight:700}}>{o.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── PRODUCTS ──────────────────────────────────────────────────────────────────
function Products({ products, setProducts, setToast, setPage, setEditingProduct }) {
  const remove = (id) => {
    setProducts(p=>p.filter(item=>item.id!==id));
    setToast("Product removed.");
  };
  const toggleStatus = (id) => {
    setProducts(p=>p.map(item=>item.id===id?{...item,status:item.status==="Active"?"Inactive":"Active"}:item));
  };

  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20,flexWrap:"wrap",gap:12}}>
        <h2 style={{color:"#1a1a2e",margin:0}}>📦 My Products</h2>
        <button onClick={()=>{setEditingProduct(null);setPage("add");}} style={{background:"#f5a623",color:"#1a1a2e",border:"none",borderRadius:8,padding:"10px 20px",fontWeight:700,cursor:"pointer",fontSize:14}}>+ Add Product</button>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:16}}>
        {products.map(p=>(
          <div key={p.id} style={{background:"#fff",borderRadius:10,overflow:"hidden",boxShadow:"0 2px 8px rgba(0,0,0,0.07)"}}>
            <div style={{background:"#f8f8f8",fontSize:48,textAlign:"center",padding:"24px 0",borderBottom:"1px solid #eee"}}>{p.image}</div>
            <div style={{padding:14}}>
              <div style={{fontWeight:700,color:"#1a1a2e",fontSize:14,marginBottom:4}}>{p.name}</div>
              <div style={{fontSize:12,color:"#888",marginBottom:6}}>{p.category}</div>
              <div style={{fontWeight:800,color:"#e53e3e",fontSize:16,marginBottom:6}}>{fmt(p.price)}</div>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:10}}>
                <span style={{color: p.stock===0?"#e53e3e": p.stock<=5?"#f5a623":"#27ae60", fontWeight:600}}>
                  {p.stock===0?"Out of stock":`${p.stock} in stock`}
                </span>
                <span style={{color:"#f5a623"}}>★ {p.rating} ({p.reviews})</span>
              </div>
              <div style={{display:"flex",gap:6}}>
                <button onClick={()=>{setEditingProduct(p);setPage("add");}} style={{flex:1,background:"#1a1a2e",color:"#f5a623",border:"none",borderRadius:6,padding:"8px",fontSize:12,fontWeight:700,cursor:"pointer"}}>Edit</button>
                <button onClick={()=>toggleStatus(p.id)} style={{flex:1,background:p.status==="Active"?"#f0f0f0":"#27ae60",color:p.status==="Active"?"#555":"#fff",border:"none",borderRadius:6,padding:"8px",fontSize:12,fontWeight:700,cursor:"pointer"}}>
                  {p.status==="Active"?"Active":"Inactive"}
                </button>
                <button onClick={()=>remove(p.id)} style={{background:"#fdf0f0",color:"#e53e3e",border:"none",borderRadius:6,padding:"8px 10px",fontSize:12,cursor:"pointer"}}>🗑</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {products.length===0 && <div style={{textAlign:"center",padding:"60px 0",color:"#aaa"}}>No products yet. Click "Add Product" to get started.</div>}
    </div>
  );
}

// ── ADD / EDIT PRODUCT ────────────────────────────────────────────────────────
function AddProduct({ products, setProducts, setPage, setToast, editingProduct, setEditingProduct }) {
  const isEdit = !!editingProduct;
  const [form, setForm] = useState(isEdit ? {...editingProduct} : {
    name:"", price:"", category:CATEGORIES[0], stock:"", image:"📦", desc:""
  });

  const upd = (k,v) => setForm(f=>({...f,[k]:v}));

  const save = () => {
    if (!form.name || !form.price || !form.stock) {
      setToast("Please fill in name, price and stock."); return;
    }
    if (isEdit) {
      setProducts(p=>p.map(item=>item.id===editingProduct.id?{...item,...form,price:Number(form.price),stock:Number(form.stock)}:item));
      setToast("Product updated!");
    } else {
      const newProduct = {
        id: Date.now(),
        name: form.name,
        price: Number(form.price),
        category: form.category,
        stock: Number(form.stock),
        image: form.image || "📦",
        rating: 0,
        reviews: 0,
        status: Number(form.stock) > 0 ? "Active" : "Out of Stock",
      };
      setProducts(p=>[newProduct, ...p]);
      setToast("Product added!");
    }
    setEditingProduct(null);
    setPage("products");
  };

  const field = (label, key, type="text", placeholder="") => (
    <div style={{marginBottom:16}}>
      <label style={{fontSize:13,fontWeight:600,color:"#444",display:"block",marginBottom:6}}>{label}</label>
      <input type={type} value={form[key]} onChange={e=>upd(key,e.target.value)} placeholder={placeholder}
        style={{width:"100%",padding:"11px 14px",border:"1px solid #ddd",borderRadius:8,fontSize:14,outline:"none",boxSizing:"border-box"}} />
    </div>
  );

  return (
    <div style={{maxWidth:560}}>
      <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:20}}>
        <button onClick={()=>{setEditingProduct(null);setPage("products");}} style={{background:"none",border:"none",color:"#1a1a2e",cursor:"pointer",fontSize:14}}>← Back</button>
        <h2 style={{color:"#1a1a2e",margin:0}}>{isEdit?"✏️ Edit Product":"➕ Add New Product"}</h2>
      </div>
      <div style={{background:"#fff",borderRadius:10,padding:24,boxShadow:"0 2px 8px rgba(0,0,0,0.07)"}}>
        {field("Product Name","name","text","e.g. Wireless Earbuds Pro")}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
          {field("Price (₦)","price","number","12500")}
          {field("Stock Quantity","stock","number","20")}
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
          <div style={{marginBottom:16}}>
            <label style={{fontSize:13,fontWeight:600,color:"#444",display:"block",marginBottom:6}}>Category</label>
            <select value={form.category} onChange={e=>upd("category",e.target.value)} style={{width:"100%",padding:"11px 14px",border:"1px solid #ddd",borderRadius:8,fontSize:14,outline:"none",boxSizing:"border-box"}}>
              {CATEGORIES.map(c=><option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          {field("Emoji Icon","image","text","📦")}
        </div>
        <div style={{marginBottom:20}}>
          <label style={{fontSize:13,fontWeight:600,color:"#444",display:"block",marginBottom:6}}>Description</label>
          <textarea value={form.desc||""} onChange={e=>upd("desc",e.target.value)} rows={3} placeholder="Short product description for buyers"
            style={{width:"100%",padding:"11px 14px",border:"1px solid #ddd",borderRadius:8,fontSize:14,outline:"none",boxSizing:"border-box",resize:"vertical"}} />
        </div>
        <button onClick={save} style={{width:"100%",background:"#f5a623",color:"#1a1a2e",border:"none",borderRadius:8,padding:"14px",fontWeight:800,fontSize:15,cursor:"pointer"}}>
          {isEdit?"Save Changes":"Add Product"}
        </button>
      </div>
    </div>
  );
}

// ── ORDERS ────────────────────────────────────────────────────────────────────
function Orders({ orders, setOrders, setToast }) {
  const [filter, setFilter] = useState("All");
  const [expanded, setExpanded] = useState(null);

  const updateStatus = (id, newStatus) => {
    setOrders(o=>o.map(ord=>ord.id===id?{...ord,status:newStatus}:ord));
    setToast(`Order ${id} marked as ${newStatus}`);
  };

  const filtered = filter==="All" ? orders : orders.filter(o=>o.status===filter);

  return (
    <div>
      <h2 style={{color:"#1a1a2e",marginBottom:16}}>🧾 Orders</h2>
      <div style={{display:"flex",gap:8,marginBottom:20,overflowX:"auto",paddingBottom:4}}>
        {["All",...STATUS_FLOW].map(s=>(
          <button key={s} onClick={()=>setFilter(s)} style={{
            background:filter===s?"#1a1a2e":"#fff",color:filter===s?"#f5a623":"#555",
            border:filter===s?"2px solid #1a1a2e":"2px solid #ddd",borderRadius:20,padding:"7px 16px",
            cursor:"pointer",fontWeight:600,fontSize:13,flexShrink:0
          }}>{s}</button>
        ))}
      </div>

      <div style={{display:"flex",flexDirection:"column",gap:12}}>
        {filtered.map(order=>(
          <div key={order.id} style={{background:"#fff",borderRadius:10,padding:18,boxShadow:"0 2px 8px rgba(0,0,0,0.07)"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:10}}>
              <div>
                <div style={{fontWeight:700,color:"#1a1a2e",fontSize:15}}>{order.id}</div>
                <div style={{fontSize:12,color:"#888",marginTop:2}}>{order.customer} · {order.phone}</div>
                <div style={{fontSize:12,color:"#888"}}>{order.date}</div>
              </div>
              <div style={{textAlign:"right"}}>
                <div style={{fontWeight:800,fontSize:17,color:"#e53e3e"}}>{fmt(order.total)}</div>
                <span style={{background:STATUS_COLOR[order.status],color:"#fff",borderRadius:6,padding:"3px 10px",fontSize:11,fontWeight:700}}>{order.status}</span>
              </div>
            </div>

            <button onClick={()=>setExpanded(expanded===order.id?null:order.id)} style={{background:"none",border:"none",color:"#3498db",cursor:"pointer",fontSize:12,marginTop:10,padding:0}}>
              {expanded===order.id?"Hide details ▲":"View details ▼"}
            </button>

            {expanded===order.id && (
              <div style={{marginTop:12,paddingTop:12,borderTop:"1px solid #f0f0f0"}}>
                <div style={{fontSize:13,color:"#555",marginBottom:8}}><b>Delivery Address:</b> {order.address}</div>
                {order.items.map((it,idx)=>(
                  <div key={idx} style={{display:"flex",justifyContent:"space-between",fontSize:13,color:"#555",marginBottom:4}}>
                    <span>{it.name} × {it.qty}</span>
                    <span style={{fontWeight:600}}>{fmt(it.price*it.qty)}</span>
                  </div>
                ))}
              </div>
            )}

            <div style={{display:"flex",gap:8,marginTop:14,flexWrap:"wrap"}}>
              {STATUS_FLOW.map(s=>(
                <button key={s} onClick={()=>updateStatus(order.id,s)} disabled={order.status===s}
                  style={{
                    background: order.status===s ? STATUS_COLOR[s] : "#f5f5f5",
                    color: order.status===s ? "#fff" : "#555",
                    border:"none",borderRadius:6,padding:"6px 14px",fontSize:12,fontWeight:600,
                    cursor: order.status===s ? "default" : "pointer", opacity: order.status===s?1:0.85
                  }}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        ))}
        {filtered.length===0 && <div style={{textAlign:"center",padding:"40px 0",color:"#aaa"}}>No {filter.toLowerCase()} orders.</div>}
      </div>
    </div>
  );
}

// ── MAIN APP ──────────────────────────────────────────────────────────────────
export default function SellerDashboard() {
  const [page, setPage] = useState("overview");
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [editingProduct, setEditingProduct] = useState(null);
  const [toast, setToastMsg] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const setToast = (msg) => { setToastMsg(msg); setTimeout(()=>setToastMsg(null),2500); };

  const pageTitle = { overview:"Overview", products:"Products", orders:"Orders", add: editingProduct?"Edit Product":"Add Product" };

  return (
    <div style={{minHeight:"100vh",background:"#f5f5f0",fontFamily:"'Segoe UI',system-ui,sans-serif",display:"flex"}}>
      <Sidebar page={page} setPage={(p)=>{setPage(p); if(p!=="add") setEditingProduct(null);}} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      <div className="main-content" style={{flex:1,minHeight:"100vh"}}>
        {/* TOP BAR */}
        <div style={{background:"#fff",padding:"14px 20px",display:"flex",alignItems:"center",justifyContent:"space-between",boxShadow:"0 2px 8px rgba(0,0,0,0.05)",position:"sticky",top:0,zIndex:10}}>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <button className="menu-toggle" onClick={()=>setMobileOpen(true)} style={{background:"none",border:"none",fontSize:22,cursor:"pointer",color:"#1a1a2e"}}>☰</button>
            <div style={{fontWeight:700,color:"#1a1a2e",fontSize:16}}>{pageTitle[page]}</div>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{textAlign:"right"}}>
              <div style={{fontWeight:700,fontSize:13,color:"#1a1a2e"}}>{SELLER.name}</div>
              <div style={{fontSize:11,color:"#888"}}>Seller since {SELLER.joined}</div>
            </div>
            <div style={{width:36,height:36,borderRadius:"50%",background:"#f5a623",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,color:"#1a1a2e"}}>
              {SELLER.name[0]}
            </div>
          </div>
        </div>

        <div style={{padding:"24px 24px 90px"}}>
          {page==="overview" && <Overview products={products} orders={orders} />}
          {page==="products" && <Products products={products} setProducts={setProducts} setToast={setToast} setPage={setPage} setEditingProduct={setEditingProduct} />}
          {page==="add" && <AddProduct products={products} setProducts={setProducts} setPage={setPage} setToast={setToast} editingProduct={editingProduct} setEditingProduct={setEditingProduct} />}
          {page==="orders" && <Orders orders={orders} setOrders={setOrders} setToast={setToast} />}
        </div>
      </div>

      {toast && <Toast msg={toast} onClose={()=>setToastMsg(null)} />}
    </div>
  );
}
