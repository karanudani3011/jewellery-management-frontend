import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LogOut, 
  ShoppingCart, 
  Plus, 
  Trash2, 
  Search, 
  Sparkles, 
  User, 
  FileText, 
  CheckCircle, 
  Calculator,
  UserCheck,
  TrendingUp,
  Tag,
  Clock
} from 'lucide-react';
import '../Dashboard.css';

const StaffDashboard = () => {
  const navigate = useNavigate();

  // Read logged-in user from localStorage
  const storedUser = (() => {
    try { return JSON.parse(localStorage.getItem('gemsys_user') || '{}'); } catch { return {}; }
  })();
  const loggedInName = storedUser.username || 'Staff Member';

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [category, setCategory] = useState('Gold Ring');
  const [weight, setWeight] = useState('');
  const [purity, setPurity] = useState('22K');
  const [makingCharges, setMakingCharges] = useState('450');
  const [goldRate, setGoldRate] = useState('7350');
  
  // Current Cart & Bills List
  const [cart, setCart] = useState([]);
  const [bills, setBills] = useState([
    { id: 'TXN-9021', customer: 'Amit Sharma', date: 'Today, 11:20 AM', items: 'Gold Chain (12g)', amount: 92450, status: 'Paid' },
    { id: 'TXN-9018', customer: 'Priya Patel', date: 'Today, 10:05 AM', items: 'Diamond Ring', amount: 125000, status: 'Paid' },
    { id: 'TXN-8995', customer: 'Rajesh Kumar', date: 'Yesterday', items: 'Silver Anklet', amount: 8500, status: 'Paid' },
  ]);

  // Handle adding item to bill
  const handleAddItem = (e) => {
    e.preventDefault();
    if (!weight) return;

    const wt = parseFloat(weight);
    const rate = parseFloat(goldRate);
    const mc = parseFloat(makingCharges);
    
    // Basic gold valuation formula: (Weight * Gold Rate) + (Weight * Making Charges)
    const basePrice = wt * rate;
    const makingPrice = wt * mc;
    const itemTotal = Math.round(basePrice + makingPrice);

    const newItem = {
      id: Date.now(),
      category,
      weight: wt,
      purity,
      rate,
      makingCharges: mc,
      total: itemTotal
    };

    setCart([...cart, newItem]);
    setWeight('');
  };

  // Remove item
  const handleRemoveItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  // Calculate totals
  const subtotal = cart.reduce((acc, curr) => acc + curr.total, 0);
  const gst = Math.round(subtotal * 0.03); // 3% GST on jewellery
  const grandTotal = subtotal + gst;

  // Complete Invoice
  const handleSaveInvoice = () => {
    if (!customerName || cart.length === 0) return;

    const newBill = {
      id: `TXN-${Math.floor(1000 + Math.random() * 9000)}`,
      customer: customerName,
      date: 'Just Now',
      items: cart.map(i => `${i.category} (${i.weight}g)`).join(', '),
      amount: grandTotal,
      status: 'Paid'
    };

    setBills([newBill, ...bills]);
    setCart([]);
    setCustomerName('');
    setCustomerPhone('');
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo-icon" style={{ width: 36, height: 36, margin: 0 }}>
            <Sparkles size={20} color="var(--primary)" />
          </div>
          <h2 className="brand-title">Gemsys</h2>
        </div>
        <nav className="sidebar-nav">
          <a href="#billing" className="nav-item active">
            <ShoppingCart size={18} /> Point of Sale
          </a>
          <a href="#estimates" className="nav-item">
            <FileText size={18} /> Live Estimates
          </a>
          <a href="#customers" className="nav-item">
            <User size={18} /> Customer Directory
          </a>
        </nav>
        <div className="sidebar-footer">
          <div className="flex items-center gap-3 mb-4">
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: 'var(--primary-light)', display: 'flex',
              alignItems: 'center', justifyContent: 'center'
            }}>
              <UserCheck size={18} color="var(--primary)" />
            </div>
            <div>
              <div className="text-sm font-semibold">{loggedInName}</div>
              <div className="text-xs text-muted">Counter Associate</div>
            </div>
          </div>
          <button className="btn btn-secondary w-full" onClick={() => navigate('/login')}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        <header className="topbar">
          <h3>POS / Billing Terminal</h3>
          <div className="user-profile">
            <span className="badge badge-success">Active Session</span>
            <span>Counter 02</span>
          </div>
        </header>

        <div className="content-area">
          {/* Cover Banner */}
          <div className="cover-banner">
            <div className="cover-content">
              <h2 className="cover-title">Welcome back, {loggedInName}!</h2>
              <p className="cover-subtitle">
                Store terminal is synced. You have handled {bills.length} gold and diamond valuation transactions today.
              </p>
            </div>
            <div className="cover-stats">
              <div className="cover-stat-item">
                <div className="cover-stat-val">₹{bills.reduce((a,c) => a + c.amount, 0).toLocaleString('en-IN')}</div>
                <div className="cover-stat-lbl">Today's Counter Sale</div>
              </div>
              <div className="cover-divider"></div>
              <div className="cover-stat-item">
                <div className="cover-stat-val">3%</div>
                <div className="cover-stat-lbl">GST Rate Active</div>
              </div>
              <div className="cover-divider"></div>
              <div className="cover-stat-item">
                <div className="cover-stat-val">₹7,350/g</div>
                <div className="cover-stat-lbl">Current Gold Rate</div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="stats-grid">
            <div className="stat-card glass-panel">
              <div className="stat-card-info">
                <span className="stat-card-title">Completed Bills</span>
                <span className="stat-card-value">{bills.length}</span>
              </div>
              <div className="stat-card-icon">
                <CheckCircle size={22} />
              </div>
            </div>

            <div className="stat-card glass-panel">
              <div className="stat-card-info">
                <span className="stat-card-title">Valuation Items</span>
                <span className="stat-card-value">5</span>
              </div>
              <div className="stat-card-icon">
                <TrendingUp size={22} />
              </div>
            </div>

            <div className="stat-card glass-panel">
              <div className="stat-card-info">
                <span className="stat-card-title">Counter Commission</span>
                <span className="stat-card-value">₹2,840</span>
              </div>
              <div className="stat-card-icon">
                <Tag size={22} />
              </div>
            </div>
          </div>

          {/* Billing Workspace */}
          <div className="dashboard-grid">
            {/* Form and calculator */}
            <div className="glass-panel p-6 border-radius-lg flex flex-col gap-6">
              <div className="flex justify-between items-center border-b pb-4 border-muted">
                <div>
                  <h4 className="text-lg font-semibold">New Customer Invoice</h4>
                  <p className="text-xs text-muted mt-1">Compute metal values, making charges, and local GST</p>
                </div>
                <span className="badge badge-gold">Estimate #EST-204</span>
              </div>

              {/* Customer details */}
              <div className="flex gap-4">
                <div className="form-group w-full">
                  <label className="form-label">Customer Name</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="Enter name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                </div>
                <div className="form-group w-full">
                  <label className="form-label">Phone Number</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="e.g. 9876543210"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                  />
                </div>
              </div>

              {/* Add item builder */}
              <form onSubmit={handleAddItem} className="space-y-4" style={{ background: 'rgba(255,255,255,0.02)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                <h5 className="text-sm font-semibold text-primary">Item Breakdown & Valuation</h5>
                <div className="flex gap-4">
                  <div className="form-group w-full">
                    <label className="form-label">Category</label>
                    <select className="form-input" value={category} onChange={(e) => setCategory(e.target.value)}>
                      <option>Gold Ring</option>
                      <option>Gold Necklace</option>
                      <option>Gold Chain</option>
                      <option>Diamond Ring</option>
                      <option>Silver Anklet</option>
                    </select>
                  </div>
                  <div className="form-group w-full">
                    <label className="form-label">Purity</label>
                    <select className="form-input" value={purity} onChange={(e) => setPurity(e.target.value)}>
                      <option>24K (Fine)</option>
                      <option>22K (Standard)</option>
                      <option>18K (Jewellery)</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="form-group w-full">
                    <label className="form-label">Gross Weight (grams)</label>
                    <input 
                      type="number" 
                      step="0.001"
                      className="form-input" 
                      placeholder="e.g. 8.45"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group w-full">
                    <label className="form-label">Gold Rate (₹ / gram)</label>
                    <input 
                      type="number" 
                      className="form-input" 
                      value={goldRate}
                      onChange={(e) => setGoldRate(e.target.value)}
                    />
                  </div>
                  <div className="form-group w-full">
                    <label className="form-label">Making Charge (₹ / gram)</label>
                    <input 
                      type="number" 
                      className="form-input" 
                      value={makingCharges}
                      onChange={(e) => setMakingCharges(e.target.value)}
                    />
                  </div>
                </div>

                <div className="flex justify-between items-center mt-4 pt-2">
                  <div className="text-xs text-muted">
                    Approx Value: <strong className="text-primary">
                      ₹{weight ? Math.round(parseFloat(weight) * (parseFloat(goldRate) + parseFloat(makingCharges))).toLocaleString('en-IN') : '0'}
                    </strong>
                  </div>
                  <button type="submit" className="btn btn-primary btn-sm">
                    <Plus size={16} /> Add to Cart
                  </button>
                </div>
              </form>
            </div>

            {/* Cart Panel */}
            <div className="glass-panel p-6 border-radius-lg flex flex-col justify-between">
              <div>
                <h4 className="text-md font-semibold border-b pb-4 border-muted flex items-center justify-between">
                  <span>Valuation Cart</span>
                  <span className="badge badge-gold">{cart.length} Items</span>
                </h4>

                <div className="cart-items mt-4">
                  {cart.length === 0 ? (
                    <div className="text-center py-8 text-muted text-sm">
                      No items added yet. Complete the breakdown form to add.
                    </div>
                  ) : (
                    cart.map(item => (
                      <div key={item.id} className="cart-item">
                        <div>
                          <div className="font-semibold text-sm">{item.category} ({item.purity})</div>
                          <div className="text-xs text-muted">{item.weight}g @ ₹{item.rate}/g + ₹{item.makingCharges} MC</div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-semibold text-sm">₹{item.total.toLocaleString('en-IN')}</span>
                          <button className="btn-icon text-danger" onClick={() => handleRemoveItem(item.id)}>
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="billing-summary mt-6">
                <div className="summary-row">
                  <span>Metal Subtotal</span>
                  <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="summary-row">
                  <span>GST (3%)</span>
                  <span>₹{gst.toLocaleString('en-IN')}</span>
                </div>
                <div className="summary-row total">
                  <span>Grand Total</span>
                  <span>₹{grandTotal.toLocaleString('en-IN')}</span>
                </div>

                <button 
                  type="button" 
                  className="btn btn-primary w-full mt-2" 
                  disabled={cart.length === 0 || !customerName}
                  onClick={handleSaveInvoice}
                >
                  <Calculator size={16} /> Save & Generate Bill
                </button>
              </div>
            </div>
          </div>

          {/* Recent Bills */}
          <div className="glass-panel p-6 border-radius-lg">
            <h4 className="text-md font-semibold border-b pb-4 border-muted flex items-center justify-between">
              <span>My Counter Transactions (Today)</span>
              <span className="text-xs text-muted flex items-center gap-1"><Clock size={12}/> Updated Realtime</span>
            </h4>

            <div className="table-responsive mt-4">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-muted border-b border-muted">
                    <th className="py-3">Bill ID</th>
                    <th className="py-3">Customer</th>
                    <th className="py-3">Created</th>
                    <th className="py-3">Item Summary</th>
                    <th className="py-3 text-right">Amount Paid</th>
                    <th className="py-3 text-center">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {bills.map((bill) => (
                    <tr key={bill.id}>
                      <td className="py-3 font-semibold text-primary">{bill.id}</td>
                      <td className="py-3 font-medium">{bill.customer}</td>
                      <td className="py-3 text-muted">{bill.date}</td>
                      <td className="py-3 truncate" style={{ maxWidth: 200 }}>{bill.items}</td>
                      <td className="py-3 text-right font-semibold">₹{bill.amount.toLocaleString('en-IN')}</td>
                      <td className="py-3 text-center">
                        <span className="badge badge-success">{bill.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default StaffDashboard;
