import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LogOut, 
  Key, 
  Briefcase, 
  Plus, 
  X, 
  Sparkles,
  Building,
  Database,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Calendar,
  Lock,
  Globe
} from 'lucide-react';
import '../Dashboard.css';

const MasterDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('clients');
  const [showAddClient, setShowAddClient] = useState(false);

  // Read logged-in user from localStorage
  const storedUser = (() => {
    try { return JSON.parse(localStorage.getItem('gemsys_user') || '{}'); } catch { return {}; }
  })();
  const loggedInName = storedUser.username || 'Super Admin';

  // Stateful Clients list
  const [clients, setClients] = useState([
    { id: 1, shopName: 'Diamond Haven', owner: 'Alice Smith', phone: '9876543201', city: 'Mumbai', status: 'Active', expiry: '2026-12-31', databaseSize: '1.2 GB' },
    { id: 2, shopName: 'Golden Heritage Jewellers', owner: 'Vikram Mehta', phone: '9988776655', city: 'Delhi', status: 'Active', expiry: '2026-08-15', databaseSize: '4.8 GB' },
    { id: 3, shopName: 'Royal Ornaments', owner: 'Sanjay Dutt', phone: '9123456789', city: 'Jaipur', status: 'Expired', expiry: '2026-05-10', databaseSize: '820 MB' },
    { id: 4, shopName: 'Zaveri & Sons', owner: 'Rajesh Zaveri', phone: '9898989898', city: 'Mumbai', status: 'Active', expiry: '2027-01-01', databaseSize: '12.4 GB' },
  ]);

  // Form state
  const [newClient, setNewClient] = useState({
    shopName: '',
    ownerName: '',
    phone: '',
    city: 'Mumbai',
    licenseExpiry: '',
  });

  // Toggle status
  const toggleClientStatus = (id) => {
    setClients(clients.map(c => {
      if (c.id === id) {
        return {
          ...c,
          status: c.status === 'Active' ? 'Expired' : 'Active'
        };
      }
      return c;
    }));
  };

  const handleAddClientSubmit = (e) => {
    e.preventDefault();
    const clientRecord = {
      id: Date.now(),
      shopName: newClient.shopName,
      owner: newClient.ownerName,
      phone: newClient.phone,
      city: newClient.city,
      status: 'Active',
      expiry: newClient.licenseExpiry || '2027-12-31',
      databaseSize: '10 MB'
    };

    setClients([...clients, clientRecord]);
    setShowAddClient(false);
    setNewClient({ shopName: '', ownerName: '', phone: '', city: 'Mumbai', licenseExpiry: '' });
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo-icon" style={{ width: 36, height: 36, margin: 0 }}>
            <Sparkles size={20} color="var(--primary)" />
          </div>
          <h2 className="brand-title">Gemsys Master</h2>
        </div>
        <nav className="sidebar-nav">
          <button onClick={() => setActiveTab('clients')} className={`nav-item ${activeTab === 'clients' ? 'active' : ''}`}>
            <Briefcase size={18} /> Client Tenants
          </button>
          <button onClick={() => setActiveTab('licenses')} className={`nav-item ${activeTab === 'licenses' ? 'active' : ''}`}>
            <Key size={18} /> License Management
          </button>
        </nav>
        <div className="sidebar-footer">
          <div className="flex items-center gap-3 mb-4">
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: 'var(--primary-light)', display: 'flex',
              alignItems: 'center', justifyContent: 'center'
            }}>
              <ShieldCheck size={18} color="var(--primary)" />
            </div>
            <div>
              <div className="text-sm font-semibold">{loggedInName}</div>
              <div className="text-xs text-muted">Global Operations</div>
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
          <h3>SaaS Control Panel</h3>
          <div className="user-profile">
            <span className="badge badge-gold">Global Admin</span>
            <span>{loggedInName}</span>
          </div>
        </header>

        <div className="content-area">
          {/* Cover Banner */}
          <div className="cover-banner">
            <div className="cover-content">
              <h2 className="cover-title">Welcome, {loggedInName}!</h2>
              <p className="cover-subtitle">
                Operational status: all database shards and API gateways are healthy. <strong>{clients.filter(c => c.status === 'Active').length} out of {clients.length}</strong> tenant nodes are online.
              </p>
            </div>
            <div className="cover-stats">
              <div className="cover-stat-item">
                <div className="cover-stat-val">100%</div>
                <div className="cover-stat-lbl">API Uptime</div>
              </div>
              <div className="cover-divider"></div>
              <div className="cover-stat-item">
                <div className="cover-stat-val">{clients.length}</div>
                <div className="cover-stat-lbl">Total Tenants</div>
              </div>
              <div className="cover-divider"></div>
              <div className="cover-stat-item">
                <div className="cover-stat-val">₹3,42,000</div>
                <div className="cover-stat-lbl">Monthly SaaS ARR</div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="stats-grid">
            <div className="stat-card glass-panel">
              <div className="stat-card-info">
                <span className="stat-card-title">Database Nodes</span>
                <span className="stat-card-value">12 Shards</span>
                <span className="stat-card-change text-success"><Database size={12}/> Connected & Backed Up</span>
              </div>
              <div className="stat-card-icon"><Database size={20} /></div>
            </div>

            <div className="stat-card glass-panel">
              <div className="stat-card-info">
                <span className="stat-card-title">Pending Renewals</span>
                <span className="stat-card-value">{clients.filter(c => c.status === 'Expired').length}</span>
                <span className="stat-card-change text-danger"><AlertCircle size={12}/> Needs attention</span>
              </div>
              <div className="stat-card-icon text-danger" style={{ color: 'var(--danger)' }}><AlertCircle size={20} /></div>
            </div>

            <div className="stat-card glass-panel">
              <div className="stat-card-info">
                <span className="stat-card-title">System Regions</span>
                <span className="stat-card-value">2 Nodes</span>
                <span className="stat-card-change text-muted">Asia South (Mumbai)</span>
              </div>
              <div className="stat-card-icon"><Globe size={20} /></div>
            </div>
          </div>

          {/* ────────────────── CLIENT TENANTS TAB ────────────────── */}
          {activeTab === 'clients' && (
            <div className="glass-panel p-6 border-radius-lg">
              <div className="flex justify-between items-center border-b pb-4 border-muted">
                <div>
                  <h4 className="text-md font-semibold">Tenant Account Management</h4>
                  <p className="text-xs text-muted mt-1">Register new jewellery showrooms, update their tenant properties, and toggle license limits.</p>
                </div>
                <button className="btn btn-primary" onClick={() => setShowAddClient(true)}>
                  <Plus size={16} /> Add Tenant Client
                </button>
              </div>

              <div className="table-responsive mt-4">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-muted border-b border-muted">
                      <th className="py-3">Showroom / Tenant</th>
                      <th className="py-3">Owner Contact</th>
                      <th className="py-3">Location</th>
                      <th className="py-3">Db Storage Size</th>
                      <th className="py-3">License Expiry</th>
                      <th className="py-3 text-center">License Status</th>
                      <th className="py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {clients.map((client) => (
                      <tr key={client.id}>
                        <td className="py-3">
                          <div className="flex items-center gap-2">
                            <Building size={16} className="text-primary" />
                            <div>
                              <div className="font-semibold">{client.shopName}</div>
                              <div className="text-xs text-muted">ID: Tenant-{client.id}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3">
                          <div>
                            <div className="font-medium">{client.owner}</div>
                            <div className="text-xs text-muted">{client.phone}</div>
                          </div>
                        </td>
                        <td className="py-3 text-muted">{client.city}</td>
                        <td className="py-3">{client.databaseSize}</td>
                        <td className="py-3">
                          <div className="flex items-center gap-1">
                            <Calendar size={13} className="text-muted" />
                            <span>{client.expiry}</span>
                          </div>
                        </td>
                        <td className="py-3 text-center">
                          <span className={`badge ${client.status === 'Active' ? 'badge-success' : 'badge-danger'}`}>
                            {client.status}
                          </span>
                        </td>
                        <td className="py-3 text-right">
                          <button 
                            className={`btn btn-sm ${client.status === 'Active' ? 'btn-danger' : 'btn-success'}`}
                            onClick={() => toggleClientStatus(client.id)}
                          >
                            {client.status === 'Active' ? 'Suspend' : 'Activate'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ────────────────── LICENSE MANAGEMENT TAB ────────────────── */}
          {activeTab === 'licenses' && (
            <div className="glass-panel p-6 border-radius-lg">
              <div className="border-b pb-4 border-muted">
                <h4 className="text-md font-semibold">License Keys & Token Vault</h4>
                <p className="text-xs text-muted mt-1">Generate system activation keys for offline and cloud client stores.</p>
              </div>

              <div className="space-y-4 mt-6">
                <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                  <h5 className="font-semibold text-primary mb-2 flex items-center gap-2">
                    <Lock size={15}/> Generate New Token License
                  </h5>
                  <p className="text-xs text-muted mb-4">Generates a cryptographically secure 256-bit activation token.</p>
                  <button className="btn btn-primary btn-sm" onClick={() => alert('Generated License Key:\nGEMSYS-KEY-A48E-77FF-BC92-D8D1')}>
                    Generate License Key
                  </button>
                </div>

                <div className="table-responsive">
                  <h5 className="font-semibold text-sm mb-3">Recently Issued System Licenses</h5>
                  <table className="w-full text-left">
                    <thead>
                      <tr className="text-muted border-b border-muted">
                        <th className="py-2">Key ID</th>
                        <th className="py-2">License Class</th>
                        <th className="py-2">Showroom</th>
                        <th className="py-2">Issued</th>
                        <th className="py-2 text-center">Auth Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="py-2 font-semibold text-primary">GEMSYS-KEY-A48E-...</td>
                        <td className="py-2">Showroom Multi-Counter</td>
                        <td className="py-2">Diamond Haven</td>
                        <td className="py-2">June 18, 2026</td>
                        <td className="py-2 text-center"><span className="badge badge-success">Valid</span></td>
                      </tr>
                      <tr>
                        <td className="py-2 font-semibold text-primary">GEMSYS-KEY-B90C-...</td>
                        <td className="py-2">Single Counter POS</td>
                        <td className="py-2">Royal Ornaments</td>
                        <td className="py-2">May 10, 2026</td>
                        <td className="py-2 text-center"><span className="badge badge-danger">Revoked</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Add Client Modal */}
      {showAddClient && (
        <div className="modal-overlay">
          <div className="modal-content glass-panel">
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-md font-semibold">Register New Tenant</h4>
              <button className="btn-icon" onClick={() => setShowAddClient(false)}><X size={20} /></button>
            </div>
            <form className="space-y-4" onSubmit={handleAddClientSubmit}>
              <div className="form-group">
                <label className="form-label">Shop / Showroom Name</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. Tanishq Jaipur" 
                  value={newClient.shopName}
                  onChange={(e) => setNewClient({ ...newClient, shopName: e.target.value })}
                  required 
                />
              </div>
              <div className="form-group">
                <label className="form-label">Owner Name</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. Rajvardhan Rathore" 
                  value={newClient.ownerName}
                  onChange={(e) => setNewClient({ ...newClient, ownerName: e.target.value })}
                  required 
                />
              </div>
              <div className="flex gap-4">
                <div className="form-group w-full">
                  <label className="form-label">Phone Number</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="9998887776" 
                    value={newClient.phone}
                    onChange={(e) => setNewClient({ ...newClient, phone: e.target.value })}
                    required 
                  />
                </div>
                <div className="form-group w-full">
                  <label className="form-label">City</label>
                  <select 
                    className="form-input" 
                    value={newClient.city}
                    onChange={(e) => setNewClient({ ...newClient, city: e.target.value })}
                  >
                    <option>Mumbai</option>
                    <option>Delhi</option>
                    <option>Jaipur</option>
                    <option>Chennai</option>
                    <option>Bangalore</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">License Expiry Date</label>
                <input 
                  type="date" 
                  className="form-input" 
                  value={newClient.licenseExpiry}
                  onChange={(e) => setNewClient({ ...newClient, licenseExpiry: e.target.value })}
                  required 
                />
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button type="button" className="btn btn-secondary" onClick={() => setShowAddClient(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Client Tenant</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MasterDashboard;
