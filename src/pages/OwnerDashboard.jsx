import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LogOut, 
  LayoutDashboard, 
  Package, 
  Users, 
  BarChart3, 
  Settings, 
  Plus, 
  Sparkles,
  TrendingUp,
  AlertTriangle,
  Users2,
  DollarSign,
  Save,
  Trash2,
  CheckCircle,
  FileSpreadsheet
} from 'lucide-react';
import '../Dashboard.css';

const OwnerDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  // Read logged-in user from localStorage
  const storedUser = (() => {
    try { return JSON.parse(localStorage.getItem('gemsys_user') || '{}'); } catch { return {}; }
  })();
  const loggedInName = storedUser.username || 'Store Owner';

  // Mock State for Inventory
  const [inventory, setInventory] = useState([
    { sku: 'G-RING-201', name: 'Gold Diamond Engagement Ring', category: 'Ring', weight: '5.2g', purity: '18K', stock: 12, rate: 45000 },
    { sku: 'G-NECK-104', name: 'Bridal Choker Gold Necklace', category: 'Necklace', weight: '45.0g', purity: '22K', stock: 3, rate: 320000 },
    { sku: 'S-ANKL-502', name: 'Traditional Silver Payal', category: 'Anklet', weight: '80.0g', purity: 'Silver', stock: 25, rate: 9500 },
    { sku: 'G-BRAC-088', name: 'Daily Wear Gold Kada', category: 'Bracelet', weight: '18.5g', purity: '22K', stock: 1, rate: 135000 },
    { sku: 'D-EAR-992', name: 'Solitaire Diamond Studs', category: 'Earrings', weight: '3.1g', purity: '18K', stock: 6, rate: 85000 },
  ]);

  // Mock State for Staff
  const [staffList, setStaffList] = useState([
    { id: 1, name: 'Karan Singh', role: 'Counter Associate', counter: 'Counter 02', status: 'Active', sales: '₹2,25,900' },
    { id: 2, name: 'Priya Sharma', role: 'Valuation Specialist', counter: 'Counter 01', status: 'Active', sales: '₹4,12,000' },
    { id: 3, name: 'Rohan Mehra', role: 'Security Manager', counter: 'Entrance Gate', status: 'Offline', sales: '-' },
  ]);

  // Form states for modals
  const [showAddInventory, setShowAddInventory] = useState(false);
  const [newItem, setNewItem] = useState({ sku: '', name: '', category: 'Ring', weight: '', purity: '22K', stock: '', rate: '' });

  const [showAddStaff, setShowAddStaff] = useState(false);
  const [newStaff, setNewStaff] = useState({ name: '', role: 'Counter Associate', counter: '', status: 'Active' });

  // Settings states
  const [gstRate, setGstRate] = useState(3);
  const [gold24k, setGold24k] = useState(7950);
  const [gold22k, setGold22k] = useState(7350);
  const [storeName, setStoreName] = useState('Gemsys Premium Jewellery');

  // Handle forms
  const handleAddInventory = (e) => {
    e.preventDefault();
    setInventory([...inventory, {
      sku: newItem.sku || `G-SKU-${Math.floor(100 + Math.random() * 900)}`,
      name: newItem.name,
      category: newItem.category,
      weight: `${newItem.weight}g`,
      purity: newItem.purity,
      stock: parseInt(newItem.stock) || 0,
      rate: parseFloat(newItem.rate) || 0
    }]);
    setShowAddInventory(false);
    setNewItem({ sku: '', name: '', category: 'Ring', weight: '', purity: '22K', stock: '', rate: '' });
  };

  const handleAddStaff = (e) => {
    e.preventDefault();
    setStaffList([...staffList, {
      id: Date.now(),
      name: newStaff.name,
      role: newStaff.role,
      counter: newStaff.counter || 'General',
      status: newStaff.status,
      sales: '₹0'
    }]);
    setShowAddStaff(false);
    setNewStaff({ name: '', role: 'Counter Associate', counter: '', status: 'Active' });
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo-icon" style={{ width: 36, height: 36, margin: 0 }}>
            <Sparkles size={20} color="var(--primary)" />
          </div>
          <h2 className="brand-title">Gemsys Admin</h2>
        </div>
        <nav className="sidebar-nav">
          <button onClick={() => setActiveTab('overview')} className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`}>
            <LayoutDashboard size={18} /> Overview
          </button>
          <button onClick={() => setActiveTab('inventory')} className={`nav-item ${activeTab === 'inventory' ? 'active' : ''}`}>
            <Package size={18} /> Inventory
          </button>
          <button onClick={() => setActiveTab('staff')} className={`nav-item ${activeTab === 'staff' ? 'active' : ''}`}>
            <Users size={18} /> Staff Directory
          </button>
          <button onClick={() => setActiveTab('reports')} className={`nav-item ${activeTab === 'reports' ? 'active' : ''}`}>
            <BarChart3 size={18} /> Sales Reports
          </button>
          <button onClick={() => setActiveTab('settings')} className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}>
            <Settings size={18} /> Settings
          </button>
        </nav>
        <div className="sidebar-footer">
          <button className="btn btn-secondary w-full" onClick={() => navigate('/login')}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        <header className="topbar">
          <h3>Store Owner Hub</h3>
          <div className="user-profile">
            <span className="badge badge-gold">Admin Panel</span>
            <span>{loggedInName}</span>
          </div>
        </header>

        <div className="content-area">
          {/* Cover Banner */}
          <div className="cover-banner">
            <div className="cover-content">
              <h2 className="cover-title">Hello, {loggedInName}!</h2>
              <p className="cover-subtitle">
                Store performance metrics look strong. Gold valuation rate is trading high today at ₹{gold24k}/g for 24K.
              </p>
            </div>
            <div className="cover-stats">
              <div className="cover-stat-item">
                <div className="cover-stat-val">₹{gold22k}/g</div>
                <div className="cover-stat-lbl">22K Gold Rate</div>
              </div>
              <div className="cover-divider"></div>
              <div className="cover-stat-item">
                <div className="cover-stat-val">₹{gold24k}/g</div>
                <div className="cover-stat-lbl">24K Gold Rate</div>
              </div>
              <div className="cover-divider"></div>
              <div className="cover-stat-item">
                <div className="cover-stat-val">{gstRate}%</div>
                <div className="cover-stat-lbl">GST Setting</div>
              </div>
            </div>
          </div>

          {/* ────────────────── OVERVIEW TAB ────────────────── */}
          {activeTab === 'overview' && (
            <>
              {/* Stats Grid */}
              <div className="stats-grid">
                <div className="stat-card glass-panel">
                  <div className="stat-card-info">
                    <span className="stat-card-title">Today's Sales</span>
                    <span className="stat-card-value">₹6,37,900</span>
                    <span className="stat-card-change text-success"><TrendingUp size={12}/> +14.2% from yesterday</span>
                  </div>
                  <div className="stat-card-icon"><TrendingUp size={20} /></div>
                </div>

                <div className="stat-card glass-panel">
                  <div className="stat-card-info">
                    <span className="stat-card-title">Low Stock Alert</span>
                    <span className="stat-card-value">{inventory.filter(i => i.stock < 5).length}</span>
                    <span className="stat-card-change text-danger"><AlertTriangle size={12}/> Needs restocking</span>
                  </div>
                  <div className="stat-card-icon text-danger" style={{ color: 'var(--danger)' }}><AlertTriangle size={20} /></div>
                </div>

                <div className="stat-card glass-panel">
                  <div className="stat-card-info">
                    <span className="stat-card-title">Active Staff Counters</span>
                    <span className="stat-card-value">{staffList.filter(s => s.status === 'Active').length}</span>
                    <span className="stat-card-change text-success"><CheckCircle size={12}/> Syncing live POS</span>
                  </div>
                  <div className="stat-card-icon"><Users2 size={20} /></div>
                </div>

                <div className="stat-card glass-panel">
                  <div className="stat-card-info">
                    <span className="stat-card-title">Store Value (Est.)</span>
                    <span className="stat-card-value">₹1.84 Cr</span>
                    <span className="stat-card-change text-muted">Stock Assets valuation</span>
                  </div>
                  <div className="stat-card-icon"><DollarSign size={20} /></div>
                </div>
              </div>

              {/* Grid: Trend and Activity */}
              <div className="dashboard-grid">
                <div className="glass-panel p-6 border-radius-lg">
                  <h4 className="text-md font-semibold border-b pb-4 border-muted">Weekly Sales Performance</h4>
                  <div className="chart-container">
                    <div className="bar-chart">
                      {[
                        { day: 'Mon', val: '4.2L', pct: 60 },
                        { day: 'Tue', val: '5.8L', pct: 80 },
                        { day: 'Wed', val: '3.1L', pct: 45 },
                        { day: 'Thu', val: '6.9L', pct: 95 },
                        { day: 'Fri', val: '6.3L', pct: 88 },
                        { day: 'Sat', val: '8.4L', pct: 100 },
                        { day: 'Sun', val: '5.1L', pct: 70 },
                      ].map((item, idx) => (
                        <div className="bar-wrapper" key={idx}>
                          <div className="bar" style={{ height: `${item.pct}%` }}>
                            <span className="bar-tooltip">{item.val}</span>
                          </div>
                          <span className="bar-label">{item.day}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Quick Info Box */}
                <div className="glass-panel p-6 border-radius-lg flex flex-col justify-between">
                  <div>
                    <h4 className="text-md font-semibold border-b pb-4 border-muted">Real-Time Gold Feeds</h4>
                    <div className="space-y-3 mt-4">
                      <div className="flex justify-between items-center text-sm">
                        <span>Gold MCX India (10g)</span>
                        <span className="text-success font-semibold">₹73,560 (+0.4%)</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span>Silver Spot (1kg)</span>
                        <span className="text-danger font-semibold">₹91,420 (-0.2%)</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span>USD/INR Exchange</span>
                        <span className="text-muted font-medium">₹83.42</span>
                      </div>
                    </div>
                  </div>
                  <div style={{ background: 'var(--primary-light)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', marginTop: '1.5rem' }}>
                    <div className="text-xs text-primary font-semibold">Security Status</div>
                    <p className="text-xs text-muted mt-1">Gemsys Cloud Sync is operational. Security token expiry in 28 days.</p>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ────────────────── INVENTORY TAB ────────────────── */}
          {activeTab === 'inventory' && (
            <div className="glass-panel p-6 border-radius-lg">
              <div className="flex justify-between items-center border-b pb-4 border-muted">
                <div>
                  <h4 className="text-md font-semibold">Metal Stock Registry</h4>
                  <p className="text-xs text-muted mt-1">Manage Gold/Silver items, purity levels, weights, and live price valuations.</p>
                </div>
                <button className="btn btn-primary" onClick={() => setShowAddInventory(true)}>
                  <Plus size={16} /> Add Inventory Item
                </button>
              </div>

              <div className="table-responsive mt-4">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-muted border-b border-muted">
                      <th className="py-3">SKU Code</th>
                      <th className="py-3">Item Description</th>
                      <th className="py-3">Category</th>
                      <th className="py-3">Weight</th>
                      <th className="py-3">Purity</th>
                      <th className="py-3">Stock Qty</th>
                      <th className="py-3 text-right">Valuation Rate</th>
                      <th className="py-3 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inventory.map((item) => (
                      <tr key={item.sku}>
                        <td className="py-3 font-semibold text-primary">{item.sku}</td>
                        <td className="py-3 font-medium">{item.name}</td>
                        <td className="py-3 text-muted">{item.category}</td>
                        <td className="py-3">{item.weight}</td>
                        <td className="py-3"><span className="badge badge-gold">{item.purity}</span></td>
                        <td className="py-3">{item.stock}</td>
                        <td className="py-3 text-right font-semibold">₹{item.rate.toLocaleString('en-IN')}</td>
                        <td className="py-3 text-center">
                          {item.stock < 5 ? (
                            <span className="badge badge-danger">Low Stock</span>
                          ) : (
                            <span className="badge badge-success">Good</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ────────────────── STAFF MANAGEMENT TAB ────────────────── */}
          {activeTab === 'staff' && (
            <div className="glass-panel p-6 border-radius-lg">
              <div className="flex justify-between items-center border-b pb-4 border-muted">
                <div>
                  <h4 className="text-md font-semibold">Staff Directory & Performance</h4>
                  <p className="text-xs text-muted mt-1">Assign POS terminals, counters, and review daily sales commissions.</p>
                </div>
                <button className="btn btn-primary" onClick={() => setShowAddStaff(true)}>
                  <Plus size={16} /> Add Staff Account
                </button>
              </div>

              <div className="table-responsive mt-4">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-muted border-b border-muted">
                      <th className="py-3">Staff ID</th>
                      <th className="py-3">Staff Member</th>
                      <th className="py-3">Designation</th>
                      <th className="py-3">Assigned Counter</th>
                      <th className="py-3">Commission Sales</th>
                      <th className="py-3 text-center">System Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {staffList.map((staff) => (
                      <tr key={staff.id}>
                        <td className="py-3 text-muted">#STF-{staff.id.toString().slice(-4)}</td>
                        <td className="py-3 font-medium">{staff.name}</td>
                        <td className="py-3 text-muted">{staff.role}</td>
                        <td className="py-3">{staff.counter}</td>
                        <td className="py-3 font-semibold">{staff.sales}</td>
                        <td className="py-3 text-center">
                          <span className={`badge ${staff.status === 'Active' ? 'badge-success' : 'badge-danger'}`}>
                            {staff.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ────────────────── REPORTS TAB ────────────────── */}
          {activeTab === 'reports' && (
            <div className="glass-panel p-6 border-radius-lg">
              <div className="flex justify-between items-center border-b pb-4 border-muted">
                <div>
                  <h4 className="text-md font-semibold">Valuation Reports & Sales Audits</h4>
                  <p className="text-xs text-muted mt-1">Download official store sales registers, tax breakdowns, and commission audits.</p>
                </div>
                <button className="btn btn-secondary">
                  <FileSpreadsheet size={16} /> Export CSV
                </button>
              </div>

              <div className="space-y-4 mt-6">
                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
                  <h5 className="font-semibold text-primary mb-2">Month-to-Date Revenue Summary</h5>
                  <p className="text-sm text-muted">Total Gross Metal Valuation: <strong>₹54,20,500</strong></p>
                  <p className="text-sm text-muted">Tax Accrued (3% GST): <strong>₹1,62,615</strong></p>
                  <p className="text-sm text-muted">Net Making Commission: <strong>₹3,40,200</strong></p>
                </div>
                
                <div className="flex gap-4">
                  <div className="glass-panel p-4 border-radius-md w-full text-center">
                    <div className="text-xs text-muted uppercase">Gold Inflow</div>
                    <div className="text-xl font-bold text-primary mt-1">2.4 Kilograms</div>
                  </div>
                  <div className="glass-panel p-4 border-radius-md w-full text-center">
                    <div className="text-xs text-muted uppercase">Silver Inflow</div>
                    <div className="text-xl font-bold text-primary mt-1">10.8 Kilograms</div>
                  </div>
                  <div className="glass-panel p-4 border-radius-md w-full text-center">
                    <div className="text-xs text-muted uppercase">Diamonds Registered</div>
                    <div className="text-xl font-bold text-primary mt-1">42 Carats</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ────────────────── SETTINGS TAB ────────────────── */}
          {activeTab === 'settings' && (
            <div className="glass-panel p-6 border-radius-lg">
              <div className="border-b pb-4 border-muted">
                <h4 className="text-md font-semibold">Store Setting Configuration</h4>
                <p className="text-xs text-muted mt-1">Update live base metal pricing metrics, tax percentages, and metadata settings.</p>
              </div>

              <form className="space-y-4 mt-6" style={{ maxWidth: '600px' }} onSubmit={(e) => { e.preventDefault(); alert('Settings successfully updated!'); }}>
                <div className="form-group">
                  <label className="form-label">Store Brand Name</label>
                  <input type="text" className="form-input" value={storeName} onChange={(e) => setStoreName(e.target.value)} />
                </div>
                <div className="flex gap-4">
                  <div className="form-group w-full">
                    <label className="form-label">24K Gold Rate (₹ / gram)</label>
                    <input type="number" className="form-input" value={gold24k} onChange={(e) => setGold24k(parseInt(e.target.value) || 0)} />
                  </div>
                  <div className="form-group w-full">
                    <label className="form-label">22K Gold Rate (₹ / gram)</label>
                    <input type="number" className="form-input" value={gold22k} onChange={(e) => setGold22k(parseInt(e.target.value) || 0)} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">GST Tax Rate (%)</label>
                  <input type="number" className="form-input" value={gstRate} onChange={(e) => setGstRate(parseInt(e.target.value) || 0)} />
                </div>
                <button type="submit" className="btn btn-primary">
                  <Save size={16} /> Save Configuration
                </button>
              </form>
            </div>
          )}
        </div>
      </main>

      {/* Modal: Add Inventory */}
      {showAddInventory && (
        <div className="modal-overlay">
          <div className="modal-content glass-panel">
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-md font-semibold">Add Metal Stock</h4>
              <button className="btn-icon" onClick={() => setShowAddInventory(false)}>✕</button>
            </div>
            <form onSubmit={handleAddInventory} className="space-y-4">
              <div className="form-group">
                <label className="form-label">SKU Code</label>
                <input type="text" className="form-input" placeholder="e.g. G-RING-204" value={newItem.sku} onChange={(e) => setNewItem({...newItem, sku: e.target.value})} required />
              </div>
              <div className="form-group">
                <label className="form-label">Item Description</label>
                <input type="text" className="form-input" placeholder="e.g. Solitaire Diamond Ring" value={newItem.name} onChange={(e) => setNewItem({...newItem, name: e.target.value})} required />
              </div>
              <div className="flex gap-4">
                <div className="form-group w-full">
                  <label className="form-label">Category</label>
                  <select className="form-input" value={newItem.category} onChange={(e) => setNewItem({...newItem, category: e.target.value})}>
                    <option>Ring</option>
                    <option>Necklace</option>
                    <option>Bracelet</option>
                    <option>Earrings</option>
                    <option>Anklet</option>
                  </select>
                </div>
                <div className="form-group w-full">
                  <label className="form-label">Purity</label>
                  <select className="form-input" value={newItem.purity} onChange={(e) => setNewItem({...newItem, purity: e.target.value})}>
                    <option>24K</option>
                    <option>22K</option>
                    <option>18K</option>
                    <option>Silver</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="form-group w-full">
                  <label className="form-label">Weight (grams)</label>
                  <input type="text" className="form-input" placeholder="e.g. 5.5" value={newItem.weight} onChange={(e) => setNewItem({...newItem, weight: e.target.value})} required />
                </div>
                <div className="form-group w-full">
                  <label className="form-label">Stock Qty</label>
                  <input type="number" className="form-input" placeholder="e.g. 10" value={newItem.stock} onChange={(e) => setNewItem({...newItem, stock: e.target.value})} required />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Valuation Rate (₹)</label>
                <input type="number" className="form-input" placeholder="e.g. 45000" value={newItem.rate} onChange={(e) => setNewItem({...newItem, rate: e.target.value})} required />
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button type="button" className="btn btn-secondary" onClick={() => setShowAddInventory(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Item</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Add Staff */}
      {showAddStaff && (
        <div className="modal-overlay">
          <div className="modal-content glass-panel">
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-md font-semibold">New Staff Registration</h4>
              <button className="btn-icon" onClick={() => setShowAddStaff(false)}>✕</button>
            </div>
            <form onSubmit={handleAddStaff} className="space-y-4">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input type="text" className="form-input" placeholder="Enter staff name" value={newStaff.name} onChange={(e) => setNewStaff({...newStaff, name: e.target.value})} required />
              </div>
              <div className="form-group">
                <label className="form-label">Role</label>
                <select className="form-input" value={newStaff.role} onChange={(e) => setNewStaff({...newStaff, role: e.target.value})}>
                  <option>Counter Associate</option>
                  <option>Valuation Specialist</option>
                  <option>Security Manager</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Assign Counter ID</label>
                <input type="text" className="form-input" placeholder="e.g. Counter 03" value={newStaff.counter} onChange={(e) => setNewStaff({...newStaff, counter: e.target.value})} />
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button type="button" className="btn btn-secondary" onClick={() => setShowAddStaff(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Add Staff</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default OwnerDashboard;
