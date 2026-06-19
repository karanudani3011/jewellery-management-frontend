import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ShoppingBag, 
  Search, 
  Sparkles, 
  Filter, 
  CheckCircle2, 
  X, 
  User, 
  Star, 
  Trash2, 
  ShieldCheck, 
  MapPin, 
  Receipt,
  Heart,
  Info
} from 'lucide-react';
import '../Dashboard.css';

const Shop = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMetal, setSelectedMetal] = useState('All'); // All, Gold, Diamond, Silver
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [favorites, setFavorites] = useState([]);
  
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('gemsys_user');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.role === 'User') return parsed;
      }
    } catch (e) {}
    return null;
  });

  // Checkout states
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [customerDetails, setCustomerDetails] = useState(() => {
    try {
      const stored = localStorage.getItem('gemsys_user');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.role === 'User') {
          return { name: parsed.username, phone: '', address: '', payment: 'Store Pickup' };
        }
      }
    } catch (e) {}
    return { name: '', phone: '', address: '', payment: 'Store Pickup' };
  });
  const [generatedOrder, setGeneratedOrder] = useState(null);

  // Live gold rates for catalog calculations
  const goldRate22K = 7350;
  const goldRate18K = 6120;

  // Premium catalog items
  const products = [
    { 
      id: 1, 
      name: 'Empress Kundan Choker Necklace', 
      category: 'Necklace', 
      metal: 'Gold', 
      purity: '22K', 
      weight: 38.5, 
      makingCharge: 550, 
      rating: 4.9, 
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
      isHot: true
    },
    { 
      id: 2, 
      name: 'Solitaire Diamond Promise Ring', 
      category: 'Ring', 
      metal: 'Diamond', 
      purity: '18K Gold Setting', 
      weight: 4.2, 
      flatPrice: 85000, 
      rating: 4.8, 
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
      isHot: false
    },
    { 
      id: 3, 
      name: 'Ornate Temple Gold Bangles (Pair)', 
      category: 'Bracelet', 
      metal: 'Gold', 
      purity: '22K', 
      weight: 24.8, 
      makingCharge: 480, 
      rating: 4.7, 
      image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
      isHot: true
    },
    { 
      id: 4, 
      name: 'Princess Diamond Drop Earrings', 
      category: 'Earrings', 
      metal: 'Diamond', 
      purity: '18K White Gold Setting', 
      weight: 5.5, 
      flatPrice: 115000, 
      rating: 5.0, 
      image: 'https://images.unsplash.com/photo-1635767798638-3e25273a8236?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
      isHot: false
    },
    { 
      id: 5, 
      name: 'Gleaming Silver Payal (Anklet)', 
      category: 'Anklet', 
      metal: 'Silver', 
      purity: '92.5 Sterling', 
      weight: 75.0, 
      flatPrice: 8500, 
      rating: 4.6, 
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
      isHot: false
    },
    { 
      id: 6, 
      name: 'Minimalist Gold Rope Chain', 
      category: 'Necklace', 
      metal: 'Gold', 
      purity: '22K', 
      weight: 12.5, 
      makingCharge: 400, 
      rating: 4.5, 
      image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
      isHot: false
    }
  ];

  // Helper price calculator
  const calculateItemPrice = (product) => {
    if (product.flatPrice) return product.flatPrice;
    
    // Formula: (Weight * Rate) + (Weight * Making Charge)
    const rate = product.purity === '22K' ? goldRate22K : goldRate18K;
    const basePrice = product.weight * rate;
    const makingPrice = product.weight * (product.makingCharge || 0);
    return Math.round(basePrice + makingPrice);
  };

  // Add to cart
  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
    } else {
      setCart([...cart, { ...product, price: calculateItemPrice(product), qty: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const updateCartQty = (id, newQty) => {
    if (newQty < 1) return;
    setCart(cart.map(item => item.id === id ? { ...item, qty: newQty } : item));
  };

  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  // Search and filter logic
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          product.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMetal = selectedMetal === 'All' || product.metal === selectedMetal;
    return matchesSearch && matchesMetal;
  });

  const cartSubtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const cartGst = Math.round(cartSubtotal * 0.03); // 3% jewellery tax
  const cartTotal = cartSubtotal + cartGst;

  // Handle Checkout Order placement
  const placeOrder = (e) => {
    e.preventDefault();
    const orderId = `GEM-ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    const orderDetails = {
      id: orderId,
      customer: customerDetails,
      items: [...cart],
      subtotal: cartSubtotal,
      gst: cartGst,
      total: cartTotal,
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
    };

    setGeneratedOrder(orderDetails);
    setOrderSuccess(true);
    setCart([]);
  };

  return (
    <div className="dashboard-layout" style={{ flexDirection: 'column', height: 'auto', minHeight: '100vh', overflowY: 'auto' }}>
      
      {/* Premium Shop Navigation Bar */}
      <header className="topbar" style={{ height: '80px', position: 'sticky', top: 0, width: '100%', borderBottom: '1px solid var(--border)' }}>
        <div className="flex items-center gap-3">
          <div className="logo-icon" style={{ width: 36, height: 36, margin: 0 }}>
            <Sparkles size={20} color="var(--primary)" />
          </div>
          <h2 className="brand-title" style={{ fontSize: '1.6rem' }}>Gemsys Store</h2>
        </div>

        {/* Global Search */}
        <div className="flex items-center gap-4" style={{ width: '40%', maxWidth: '500px' }}>
          <div style={{ position: 'relative', width: '100%' }}>
            <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
            <input 
              type="text" 
              className="form-input" 
              placeholder="Search necklace, ring, diamonds..." 
              style={{ paddingLeft: '36px', height: '40px', borderRadius: '100px' }}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button 
            className="btn btn-secondary flex items-center gap-2"
            onClick={() => setIsCartOpen(true)}
            style={{ borderRadius: '100px', border: '1px solid var(--border)', position: 'relative' }}
          >
            <ShoppingBag size={18} color="var(--primary)" />
            <span>Cart</span>
            {cart.length > 0 && (
              <span className="badge badge-gold" style={{ position: 'absolute', top: '-8px', right: '-8px', padding: '0.2rem 0.4rem', fontSize: '0.65rem' }}>
                {cart.reduce((a,c) => a + c.qty, 0)}
              </span>
            )}
          </button>

          {user ? (
            <div className="flex items-center gap-2">
              <div className="user-profile" style={{ padding: '0.35rem 0.85rem' }}>
                <User size={14} className="text-primary" />
                <span>{user.username}</span>
              </div>
              <button 
                className="btn btn-secondary" 
                onClick={() => {
                  localStorage.removeItem('gemsys_user');
                  setUser(null);
                  setCustomerDetails({ name: '', phone: '', address: '', payment: 'Store Pickup' });
                }}
                style={{ borderRadius: '100px', padding: '0.4rem 0.85rem', fontSize: '0.8rem' }}
              >
                Logout
              </button>
            </div>
          ) : (
            <button 
              className="btn btn-primary"
              onClick={() => navigate('/login')}
              style={{ borderRadius: '100px' }}
            >
              <User size={16} /> Portal Login
            </button>
          )}
        </div>
      </header>

      {/* Customer Hero / Cover Banner */}
      <div className="content-area" style={{ flex: 'none', paddingBottom: 0 }}>
        <div className="cover-banner" style={{ background: 'linear-gradient(135deg, #101524 0%, #151d30 100%)', minHeight: '260px' }}>
          <div className="cover-content">
            <span className="badge badge-gold mb-2"><Sparkles size={12}/> Festival Collection Live</span>
            <h2 className="cover-title" style={{ fontSize: '2.75rem', lineHeight: '1.2' }}>Handcrafted Premium Ornaments</h2>
            <p className="cover-subtitle" style={{ fontSize: '1.1rem', marginTop: '0.5rem' }}>
              Explore certified 22K Kundan gold, certified VS1 solitaire diamonds, and authentic 92.5 Sterling silver with real-time rate calculations.
            </p>
          </div>
          <div className="cover-stats" style={{ background: 'rgba(0,0,0,0.3)', padding: '1.5rem 2rem' }}>
            <div className="cover-stat-item">
              <div className="cover-stat-val">₹{goldRate22K}/g</div>
              <div className="cover-stat-lbl">Today's 22K Gold</div>
            </div>
            <div className="cover-divider"></div>
            <div className="cover-stat-item">
              <div className="cover-stat-val">₹{goldRate18K}/g</div>
              <div className="cover-stat-lbl">Today's 18K Gold</div>
            </div>
            <div className="cover-divider"></div>
            <div className="cover-stat-item">
              <div className="cover-stat-val">100%</div>
              <div className="cover-stat-lbl">BIS Hallmarked</div>
            </div>
          </div>
        </div>
      </div>

      {/* Store Catalog Workspace */}
      <div className="content-area" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        
        {/* Metal Filters Row */}
        <div className="flex items-center justify-between border-b pb-4 border-muted">
          <div className="flex items-center gap-2">
            <Filter size={16} className="text-primary" />
            <span className="font-semibold text-sm">Sort by Metal:</span>
            <div className="flex gap-2 ml-2">
              {['All', 'Gold', 'Diamond', 'Silver'].map(metal => (
                <button
                  key={metal}
                  onClick={() => setSelectedMetal(metal)}
                  className={`btn btn-sm ${selectedMetal === metal ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ borderRadius: '100px' }}
                >
                  {metal}
                </button>
              ))}
            </div>
          </div>
          <span className="text-xs text-muted">Showing {filteredProducts.length} Premium Collection Items</span>
        </div>

        {/* Product Catalog Grid */}
        {filteredProducts.length === 0 ? (
          <div className="glass-panel p-8 text-center border-radius-lg">
            <Info size={36} color="var(--primary)" style={{ margin: '0 auto 1rem' }} />
            <h4 className="font-semibold text-lg">No jewellery found</h4>
            <p className="text-sm text-muted mt-1">Try resetting filters or changing search keywords.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
            {filteredProducts.map(product => {
              const price = calculateItemPrice(product);
              return (
                <div key={product.id} className="glass-panel border-radius-xl" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', transition: 'var(--transition)' }}>
                  
                  {/* Image container */}
                  <div style={{ position: 'relative', height: '220px', background: 'var(--bg-hover)' }}>
                    <img 
                      src={product.image} 
                      alt={product.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    {product.isHot && (
                      <span className="badge badge-danger" style={{ position: 'absolute', top: '12px', left: '12px', boxShadow: 'var(--shadow-sm)' }}>Trending</span>
                    )}
                    <button 
                      onClick={() => toggleFavorite(product.id)}
                      className="btn-icon" 
                      style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(5px)', borderRadius: '50%', color: favorites.includes(product.id) ? 'var(--danger)' : '#fff' }}
                    >
                      <Heart size={16} fill={favorites.includes(product.id) ? 'var(--danger)' : 'none'} />
                    </button>
                  </div>

                  {/* Body Content */}
                  <div className="p-4 flex flex-col justify-between" style={{ flex: 1 }}>
                    <div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-muted uppercase font-semibold tracking-wider">{product.metal} • {product.purity}</span>
                        <div className="flex items-center gap-1 text-xs" style={{ color: '#FCD34D' }}>
                          <Star size={12} fill="#FCD34D" />
                          <span>{product.rating}</span>
                        </div>
                      </div>
                      
                      <h4 className="text-base font-semibold mt-2" style={{ minHeight: '48px', lineHeight: '1.4' }}>{product.name}</h4>
                      
                      <div className="flex gap-4 mt-3" style={{ background: 'rgba(255,255,255,0.02)', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }}>
                        <div className="text-xs">
                          <div className="text-muted">Weight</div>
                          <div className="font-semibold text-primary mt-0.5">{product.weight} grams</div>
                        </div>
                        {product.makingCharge && (
                          <div className="text-xs">
                            <div className="text-muted">Making Charge</div>
                            <div className="font-semibold text-primary mt-0.5">₹{product.makingCharge}/g</div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-6 pt-3 border-t border-muted">
                      <div>
                        <div className="text-xs text-muted">Value Price</div>
                        <div className="text-lg font-bold text-primary">₹{price.toLocaleString('en-IN')}</div>
                      </div>
                      <button 
                        className="btn btn-primary btn-sm"
                        onClick={() => addToCart(product)}
                        style={{ borderRadius: '100px' }}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Shopping Cart Sidebar / Drawer */}
      {isCartOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', justifyContent: 'flex-end', background: 'rgba(11, 15, 25, 0.7)', animation: 'fadeIn 0.2s ease' }}>
          
          {/* Backdrop dismissal */}
          <div style={{ flex: 1 }} onClick={() => setIsCartOpen(false)}></div>
          
          {/* Cart Panel content */}
          <div className="glass-panel" style={{ width: '100%', maxWidth: '440px', background: 'var(--bg-card)', borderLeft: '1px solid var(--border)', display: 'flex', flexDirection: 'column', height: '100%', animation: 'slideInLeft 0.3s ease' }}>
            <div className="p-6 border-b border-muted flex justify-between items-center">
              <h4 className="text-lg font-semibold flex items-center gap-2">
                <ShoppingBag size={20} color="var(--primary)" /> Shopping Cart
              </h4>
              <button className="btn-icon" onClick={() => setIsCartOpen(false)}><X size={20} /></button>
            </div>

            <div className="p-6 flex-1" style={{ overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {cart.length === 0 ? (
                <div className="text-center py-12 text-muted text-sm flex flex-col items-center justify-center gap-3">
                  <ShoppingBag size={48} className="text-muted" />
                  <span>Your cart is empty. Add premium ornaments from the catalog list.</span>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex gap-4 p-3 border-radius-md" style={{ background: 'var(--bg-hover)', border: '1px solid var(--border-light)' }}>
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      style={{ width: '64px', height: '64px', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }} 
                    />
                    <div style={{ flex: 1 }}>
                      <div className="font-semibold text-sm truncate" style={{ maxWidth: '200px' }}>{item.name}</div>
                      <div className="text-xs text-primary font-bold mt-1">₹{item.price.toLocaleString('en-IN')}</div>
                      
                      {/* Quantity controls */}
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-2">
                          <button className="btn-icon" onClick={() => updateCartQty(item.id, item.qty - 1)} style={{ padding: '0.1rem 0.3rem', background: 'var(--bg-base)' }}>-</button>
                          <span className="text-sm font-semibold">{item.qty}</span>
                          <button className="btn-icon" onClick={() => updateCartQty(item.id, item.qty + 1)} style={{ padding: '0.1rem 0.3rem', background: 'var(--bg-base)' }}>+</button>
                        </div>
                        <button className="btn-icon text-danger" onClick={() => removeFromCart(item.id)}>
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Cart Summary */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-muted" style={{ background: 'rgba(0,0,0,0.2)' }}>
                <div className="billing-summary" style={{ background: 'none', border: 'none', padding: 0 }}>
                  <div className="summary-row">
                    <span>Metal Subtotal</span>
                    <span>₹{cartSubtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="summary-row mt-1">
                    <span>BIS Hallmarking & GST (3%)</span>
                    <span>₹{cartGst.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="summary-row total mt-4 pt-4">
                    <span>Estimated Total</span>
                    <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <button 
                  className="btn btn-primary w-full mt-6"
                  onClick={() => {
                    setIsCartOpen(false);
                    setShowCheckoutModal(true);
                  }}
                >
                  Proceed to Secure Checkout
                </button>
              </div>
            )}

          </div>

        </div>
      )}

      {/* Checkout Form Modal */}
      {showCheckoutModal && (
        <div className="modal-overlay">
          <div className="modal-content glass-panel" style={{ maxWidth: '480px' }}>
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-md font-semibold flex items-center gap-2">
                <ShieldCheck size={18} color="var(--primary)" /> Secure Store Booking
              </h4>
              <button className="btn-icon" onClick={() => setShowCheckoutModal(false)}><X size={20}/></button>
            </div>
            
            <form onSubmit={placeOrder} className="space-y-4">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. Amit Patel" 
                  value={customerDetails.name}
                  onChange={(e) => setCustomerDetails({...customerDetails, name: e.target.value})}
                  required 
                />
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. 9876543210" 
                  value={customerDetails.phone}
                  onChange={(e) => setCustomerDetails({...customerDetails, phone: e.target.value})}
                  required 
                />
              </div>
              <div className="form-group">
                <label className="form-label">Shipping / Showroom Pickup Address</label>
                <textarea 
                  className="form-input" 
                  rows="3" 
                  placeholder="Enter your billing/pickup address"
                  value={customerDetails.address}
                  onChange={(e) => setCustomerDetails({...customerDetails, address: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Fulfillment Option</label>
                <select 
                  className="form-input" 
                  value={customerDetails.payment}
                  onChange={(e) => setCustomerDetails({...customerDetails, payment: e.target.value})}
                >
                  <option>Store Pickup / Pay on Collection</option>
                  <option>Home Delivery (COD)</option>
                  <option>UPI / Bank Transfer</option>
                </select>
              </div>

              <div style={{ background: 'var(--primary-light)', padding: '0.75rem 1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Your items will be valuation-locked at today's rate. Total due: <strong>₹{cartTotal.toLocaleString('en-IN')}</strong>.
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button type="button" className="btn btn-secondary" onClick={() => setShowCheckoutModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Confirm Book Order</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Booking Order Success Modal */}
      {orderSuccess && generatedOrder && (
        <div className="modal-overlay">
          <div className="modal-content glass-panel" style={{ maxWidth: '540px', padding: '2.5rem', textAlign: 'center' }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--success-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', border: '1px solid rgba(5,150,105,0.2)' }}>
              <CheckCircle2 size={30} color="var(--success)" />
            </div>

            <h3 className="text-2xl font-bold">Booking Confirmed!</h3>
            <p className="text-sm text-muted mt-2">
              Your jewellery valuation lock order was successfully generated. Showroom associates will keep your items ready.
            </p>

            {/* Receipt Summary Box */}
            <div className="p-4 border-radius-lg text-left mt-6" style={{ background: 'var(--bg-base)', border: '1px solid var(--border)' }}>
              <div className="flex justify-between items-center border-b pb-2 border-muted" style={{ fontSize: '0.8rem' }}>
                <span className="font-semibold text-primary">{generatedOrder.id}</span>
                <span className="text-muted">{generatedOrder.date}</span>
              </div>

              <div className="space-y-2 mt-3" style={{ fontSize: '0.875rem' }}>
                <div><strong>Customer:</strong> {generatedOrder.customer.name} ({generatedOrder.customer.phone})</div>
                <div><strong>Pickup Location:</strong> {generatedOrder.customer.address}</div>
                <div style={{ color: 'var(--primary)' }}><strong>Fulfillment Mode:</strong> {generatedOrder.customer.payment}</div>
                
                <div className="border-t border-muted pt-2 mt-2">
                  <div className="text-xs text-muted uppercase">Booked Items:</div>
                  <div className="mt-1 space-y-1">
                    {generatedOrder.items.map(item => (
                      <div key={item.id} className="flex justify-between text-xs">
                        <span>{item.name} (x{item.qty})</span>
                        <span>₹{(item.price * item.qty).toLocaleString('en-IN')}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-muted pt-2 mt-2 flex justify-between font-bold text-sm text-primary">
                  <span>Total Lock Price (incl. GST)</span>
                  <span>₹{generatedOrder.total.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            <button 
              className="btn btn-primary mt-6 w-full"
              onClick={() => {
                setOrderSuccess(false);
                setGeneratedOrder(null);
                setShowCheckoutModal(false);
              }}
            >
              Back to Catalog
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default Shop;
