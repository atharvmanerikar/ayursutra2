import React, { useContext, useMemo, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AppContext from '../context/AppContext';
import DoctorCard from '../components/DoctorCard';
import MedicalHistory from '../components/MedicalHistory';
import { 
  Calendar, 
  MapPin, 
  Search as SearchIcon, 
  ChevronDown, 
  FileText, 
  Download, 
  CheckCircle, 
  Clock 
} from 'react-feather';

const styles = `
  .dashboard-container {
    display: grid;
    grid-template-columns: 1fr;
    gap: 2rem;
    padding: 2rem 5%;
    max-width: 1400px;
    margin: 0 auto;
  }
  
  .summary-cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
  }
  
  .summary-card {
    background: var(--surface-elevated, #ffffff);
    border-radius: 12px;
    padding: 1.5rem;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    position: relative;
  }
  
  .summary-card.primary { border-left: 4px solid var(--primary, #4CAF50); }
  .summary-card.success { border-left: 4px solid var(--success, #28a745); }
  .summary-card.warning { border-left: 4px solid var(--warning, #ffc107); }
  
  .card-header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 0.5rem;
  }
  
  .card-icon {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
  }
  
  .card-icon.primary { background: var(--primary, #4CAF50); }
  .card-icon.success { background: var(--success, #28a745); }
  .card-icon.warning { background: var(--warning, #ffc107); }
  
  .card-value {
    fontSize: 1.75rem;
    fontWeight: 700;
    color: var(--text-primary, #333);
  }
  
  .card-subtitle {
    fontSize: 0.875rem;
    color: var(--text-secondary, #666);
  }
  
  .search-section {
    background: white;
    border-radius: 12px;
    padding: 2rem;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    margin-bottom: 2rem;
  }
  
  .search-title {
    font-size: 1.5rem;
    margin-bottom: 1.5rem;
    color: #333;
  }
  
  .search-form {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr auto;
    gap: 1rem;
  }
  
  .search-field {
    position: relative;
  }
  
  .search-field input, 
  .search-field select {
    width: 100%;
    padding: 0.8rem 1rem 0.8rem 3rem;
    border: 1px solid #ddd;
    border-radius: 8px;
    font-size: 1rem;
    box-sizing: border-box;
  }
  
  .search-field svg {
    position: absolute;
    left: 1rem;
    top: 50%;
    transform: translateY(-50%);
    color: #666;
    z-index: 1;
  }
  
  .search-button {
    background: #4CAF50;
    color: white;
    border: none;
    padding: 0 1.5rem;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    transition: all 0.3s;
    height: 100%;
    min-height: 48px;
  }
  
  .search-button:hover {
    background: #43a047;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }
  
  .dashboard-section {
    background: var(--surface-elevated, #ffffff);
    border-radius: 16px;
    padding: 2rem;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    border: 1px solid var(--border, #e0e0e0);
  }
  
  .dashboard-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
    padding-bottom: 1.5rem;
    border-bottom: 2px solid var(--border, #e0e0e0);
  }
  
  .welcome-message h1 {
    margin: 0;
    color: var(--text-primary, #333);
  }
  
  .welcome-message p {
    margin: 0.5rem 0 0;
    color: var(--text-secondary, #666);
  }
  
  .tabs {
    display: flex;
    border-bottom: 2px solid var(--border, #e0e0e0);
    margin-bottom: 1.5rem;
  }
  
  .tab-btn {
    padding: 0.75rem 1.5rem;
    border: none;
    background: none;
    cursor: pointer;
    font-size: 1rem;
    color: var(--text-secondary, #666);
    border-bottom: 3px solid transparent;
    transition: all 0.2s ease;
    font-weight: 500;
  }
  
  .tab-btn.active {
    color: var(--primary, #4CAF50);
    border-bottom-color: var(--primary, #4CAF50);
    font-weight: 600;
  }
  
  .tab-content {
    animation: fadeIn 0.3s ease;
  }
  
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  
  .appointments-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 1.5rem;
    margin-top: 1rem;
  }
  
  .appointment-card {
    background: var(--surface-elevated, #ffffff);
    border-radius: 12px;
    padding: 1.25rem;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    border-left: 4px solid var(--primary, #4CAF50);
    transition: all 0.2s ease;
  }
  
  .appointment-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  }
  
  .appointment-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 0.75rem;
  }
  
  .appointment-title {
    margin: 0;
    color: var(--text-primary, #333);
    font-size: 1.1rem;
  }
  
  .appointment-status {
    padding: 0.25rem 0.5rem;
    border-radius: 4px;
    font-size: 0.75rem;
    font-weight: 500;
  }
  
  .status-accepted { background: var(--success-10, #e8f5e8); color: var(--success, #28a745); }
  .status-pending { background: var(--warning-10, #fff3cd); color: var(--warning, #856404); }
  .status-completed { background: var(--success-10, #e8f5e8); color: var(--success, #28a745); }
  
  .appointment-info {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin: 0.5rem 0;
    color: var(--text-secondary, #666);
    font-size: 0.9rem;
  }
  
  .appointment-footer {
    margin-top: 1rem;
    padding-top: 0.75rem;
    border-top: 1px solid var(--border, #e0e0e0);
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .doctor-name {
    font-size: 0.875rem;
    color: var(--text-secondary, #666);
  }
  
  .view-details-btn {
    background: transparent;
    border: 1px solid var(--primary, #4CAF50);
    color: var(--primary, #4CAF50);
    padding: 0.25rem 0.75rem;
    border-radius: 4px;
    font-size: 0.8rem;
    cursor: pointer;
    transition: all 0.2s;
  }
  
  .view-details-btn:hover {
    background: var(--primary-10, #e8f5e8);
  }
  
  .empty-state {
    background: var(--surface-elevated, #ffffff);
    border-radius: 8px;
    padding: 2rem;
    text-align: center;
    color: var(--text-secondary, #666);
  }
  
  .btn {
    padding: 0.5rem 1.5rem;
    border-radius: 6px;
    cursor: pointer;
    font-size: 0.9rem;
    transition: all 0.2s;
    border: none;
    font-weight: 500;
  }
  
  .btn-primary {
    background: var(--primary, #4CAF50);
    color: white;
  }
  
  .btn-primary:hover {
    background: var(--primary-dark, #43a047);
  }
  
  .modal {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    display: none;
    align-items: center;
    justify-content: center;
    z-index: 1000;
  }
  
  .modal.show {
    display: flex;
  }
  
  .modal-content {
    background: white;
    border-radius: 12px;
    padding: 2rem;
    max-width: 500px;
    width: 90%;
    max-height: 90vh;
    overflow-y: auto;
  }
  
  .close {
    position: absolute;
    top: 1rem;
    right: 1rem;
    font-size: 1.5rem;
    cursor: pointer;
    color: #666;
  }
  
  .form-group {
    margin-bottom: 1.5rem;
  }
  
  .form-group label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
    color: var(--text-primary, #333);
  }
  
  .form-group input,
  .form-group select {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid #ddd;
    border-radius: 6px;
    font-size: 1rem;
    box-sizing: border-box;
  }
  
  .form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }
  
  .form-actions {
    display: flex;
    gap: 1rem;
    justify-content: flex-end;
    margin-top: 2rem;
  }
  
  .btn-secondary {
    background: #6c757d;
    color: white;
  }
  
  .btn-secondary:hover {
    background: #5a6268;
  }
  
  @media (max-width: 768px) {
    .search-form {
      grid-template-columns: 1fr;
    }
    
    .form-row {
      grid-template-columns: 1fr;
    }
    
    .dashboard-container {
      padding: 1rem;
    }
  }
`;

export default function PatientDashboard() {
  const { 
    doctors, 
    appointments, 
    setAppointments, 
    medicalHistory, 
    setMedicalHistory,
    currentUser,
    getAppointmentsWithDoctor,
    suggestedDoctors
  } = useContext(AppContext);
  
  const [activeTab, setActiveTab] = useState('appointments');
  const [form, setForm] = useState({ 
    doctorId: '', 
    date: '', 
    time: '', 
    type: 'Consultation', 
    patientName: currentUser?.name || '' 
  });
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [showBooking, setShowBooking] = useState(false);
  const [searchFilters, setSearchFilters] = useState({
    query: '',
    location: '',
    date: ''
  });
  const navigate = useNavigate();

  const doctorList = useMemo(() => {
    if (!doctors) return [];
    
    return doctors.map(doctor => ({
      ...doctor,
      appointments: getAppointmentsWithDoctor ? getAppointmentsWithDoctor(doctor.id) : []
    }));
  }, [doctors, getAppointmentsWithDoctor]);
  
  useEffect(() => {
    if (currentUser?.name) {
      setForm(prev => ({
        ...prev,
        patientName: currentUser.name
      }));
    }
  }, [currentUser]);

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const handleSearchChange = (e) => {
    const { name, value } = e.target;
    setSearchFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    console.log('Search filters:', searchFilters);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.doctorId || !form.date || !form.time || !form.patientName) {
      alert('Please fill in all required fields');
      return;
    }
    
    const doctor = doctors.find(d => d.id === Number(form.doctorId));
    if (!doctor?.available) {
      alert('Selected doctor is currently busy. Please choose an available doctor.');
      return;
    }
    
    const nextId = (appointments?.[appointments.length - 1]?.id || 0) + 1;
    const newAppointment = {
      id: nextId,
      patientId: currentUser?.id || 1,
      patientName: form.patientName,
      doctorId: Number(form.doctorId),
      doctorName: doctor.name,
      date: form.date,
      time: form.time,
      type: form.type,
      status: 'pending',
      notes: `Appointment requested for ${form.type}`,
      prescription: null
    };
    
    setAppointments([...(appointments || []), newAppointment]);
    setShowBooking(false);
    alert('Appointment requested! A doctor will accept it soon.');
    
    setForm({
      ...form,
      date: '',
      time: '',
      type: 'Consultation'
    });
    
    setActiveTab('appointments');
  };

  const upcomingAppointments = appointments?.filter(a => 
    (a.status === 'accepted' || a.status === 'pending') && 
    new Date(a.date) >= new Date()
  ) || [];

  const completedAppointments = appointments?.filter(a => 
    a.status === 'completed' || 
    (a.status === 'accepted' && new Date(a.date) < new Date())
  ) || [];

  const pendingAppointments = appointments?.filter(a => a.status === 'pending') || [];

  return (
    <div className="patient-dashboard">
      <style>{styles}</style>
      
      <div className="dashboard-container">
        {/* Summary Cards */}
        <div className="summary-cards">
          <div className="summary-card primary">
            <div className="card-header">
              <div className="card-icon primary">
                <Calendar size={20} />
              </div>
              <span className="card-subtitle">Upcoming Appointments</span>
            </div>
            <div className="card-value">{upcomingAppointments.length}</div>
            {upcomingAppointments.length > 0 && (
              <div className="card-subtitle">
                Next: {formatDate(upcomingAppointments
                  .sort((a, b) => new Date(a.date) - new Date(b.date))[0]?.date)}
              </div>
            )}
          </div>

          <div className="summary-card success">
            <div className="card-header">
              <div className="card-icon success">
                <CheckCircle size={20} />
              </div>
              <span className="card-subtitle">Completed Appointments</span>
            </div>
            <div className="card-value">{completedAppointments.length}</div>
            {completedAppointments.length > 0 && (
              <div className="card-subtitle">
                Last: {formatDate(completedAppointments
                  .sort((a, b) => new Date(b.date) - new Date(a.date))[0]?.date)}
              </div>
            )}
          </div>

          <div className="summary-card warning">
            <div className="card-header">
              <div className="card-icon warning">
                <Clock size={20} />
              </div>
              <span className="card-subtitle">Pending Approval</span>
            </div>
            <div className="card-value">{pendingAppointments.length}</div>
            <div className="card-subtitle">Waiting for doctor's confirmation</div>
          </div>
        </div>

        {/* Search Section */}
        <div className="search-section">
          <h2 className="search-title">Find & Book Appointment</h2>
          <form className="search-form" onSubmit={handleSearchSubmit}>
            <div className="search-field">
              <SearchIcon size={20} />
              <input 
                type="text" 
                name="query"
                value={searchFilters.query}
                onChange={handleSearchChange}
                placeholder="Search by doctor, specialty, or condition" 
              />
            </div>
            
            <div className="search-field">
              <MapPin size={20} />
              <select 
                name="location"
                value={searchFilters.location}
                onChange={handleSearchChange}
              >
                <option value="">All Locations</option>
                <option value="delhi">Delhi</option>
                <option value="mumbai">Mumbai</option>
                <option value="bangalore">Bangalore</option>
              </select>
            </div>
            
            <div className="search-field">
              <Calendar size={20} />
              <input 
                type="date" 
                name="date"
                value={searchFilters.date}
                onChange={handleSearchChange}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
            
            <button type="submit" className="search-button">
              <SearchIcon size={20} />
              Search
            </button>
          </form>
        </div>

        {/* Main Dashboard */}
        <div className="dashboard-section">
          <div className="dashboard-header">
            <div className="welcome-message">
              <h1>Welcome back, {currentUser?.name || 'Patient'}</h1>
              <p>Manage your health journey with AyurSutra</p>
            </div>
          </div>

          <div className="tabs">
            <button 
              className={`tab-btn ${activeTab === 'appointments' ? 'active' : ''}`}
              onClick={() => setActiveTab('appointments')}
            >
              Appointments
            </button>
            <button 
              className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
              onClick={() => setActiveTab('history')}
            >
              Medical History
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'appointments' && (
              <div>
                {/* Upcoming Appointments */}
                <div style={{ marginBottom: '2.5rem' }}>
                  <h3 style={{ 
                    fontSize: '1.25rem',
                    color: 'var(--text-primary, #333)',
                    marginBottom: '1rem',
                    paddingBottom: '0.5rem',
                    borderBottom: '1px solid var(--border, #e0e0e0)'
                  }}>
                    Upcoming Appointments
                  </h3>
                  
                  {upcomingAppointments.length > 0 ? (
                    <div className="appointments-grid">
                      {upcomingAppointments
                        .sort((a, b) => new Date(a.date) - new Date(b.date))
                        .map(appointment => (
                          <div key={appointment.id} className="appointment-card">
                            <div className="appointment-header">
                              <h4 className="appointment-title">{appointment.type}</h4>
                              <span className={`appointment-status status-${appointment.status}`}>
                                {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                              </span>
                            </div>
                            
                            <div className="appointment-info">
                              <Calendar size={16} />
                              <span>{formatDate(appointment.date)}</span>
                            </div>
                            
                            <div className="appointment-info">
                              <Clock size={16} />
                              <span>{appointment.time}</span>
                            </div>
                            
                            <div className="appointment-footer">
                              <span className="doctor-name">
                                With Dr. {appointment.doctorName}
                              </span>
                              <button className="view-details-btn">
                                View Details
                              </button>
                            </div>
                          </div>
                      ))}
                    </div>
                  ) : (
                    <div className="empty-state">
                      <p>No upcoming appointments scheduled.</p>
                      <button 
                        className="btn btn-primary"
                        onClick={() => setShowBooking(true)}
                        style={{ marginTop: '1rem' }}
                      >
                        Book an Appointment
                      </button>
                    </div>
                  )}
                </div>
                
                {/* Past Appointments */}
                <div>
                  <h3 style={{ 
                    fontSize: '1.25rem',
                    color: 'var(--text-primary, #333)',
                    marginBottom: '1rem',
                    paddingBottom: '0.5rem',
                    borderBottom: '1px solid var(--border, #e0e0e0)'
                  }}>
                    Past Appointments
                  </h3>
                  
                  {completedAppointments.length > 0 ? (
                    <div className="appointments-grid">
                      {completedAppointments
                        .sort((a, b) => new Date(b.date) - new Date(a.date))
                        .slice(0, 6)
                        .map(appointment => (
                          <div key={appointment.id} className="appointment-card" style={{opacity: '0.9'}}>
                            <div className="appointment-header">
                              <h4 className="appointment-title">{appointment.type}</h4>
                              <span className="appointment-status status-completed">
                                Completed
                              </span>
                            </div>
                            
                            <div className="appointment-info">
                              <Calendar size={16} />
                              <span>{formatDate(appointment.date)}</span>
                            </div>
                            
                            <div className="appointment-footer">
                              <span className="doctor-name">
                                With Dr. {appointment.doctorName}
                              </span>
                              <button className="view-details-btn">
                                View Details
                              </button>
                            </div>
                            
                            {appointment.prescription && (
                              <div style={{
                                marginTop: '0.75rem',
                                padding: '0.75rem',
                                background: 'var(--surface, #f8f9fa)',
                                borderRadius: '8px',
                                fontSize: '0.85rem'
                              }}>
                                <div style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '0.5rem',
                                  marginBottom: '0.5rem',
                                  color: 'var(--success, #28a745)'
                                }}>
                                  <FileText size={16} />
                                  <span>Prescription Available</span>
                                </div>
                                <button 
                                  style={{
                                    background: 'var(--success, #28a745)',
                                    color: 'white',
                                    border: 'none',
                                    padding: '0.25rem 0.75rem',
                                    borderRadius: '4px',
                                    fontSize: '0.8rem',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.25rem'
                                  }}
                                >
                                  <Download size={14} />
                                  Download
                                </button>
                              </div>
                            )}
                          </div>
                      ))}
                    </div>
                  ) : (
                    <div className="empty-state">
                      <p>No past appointments found.</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'history' && (
              <MedicalHistory 
                medicalHistory={medicalHistory}
                setMedicalHistory={setMedicalHistory}
              />
            )}
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      <div className={`modal ${showBooking ? 'show' : ''}`} onClick={() => setShowBooking(false)}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <span className="close" onClick={() => setShowBooking(false)}>×</span>
          <h2>Book Appointment {selectedDoctor ? `with ${selectedDoctor.name}` : ''}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Your Name</label>
              <input 
                type="text" 
                value={form.patientName}
                onChange={(e) => setForm({ ...form, patientName: e.target.value })}
                placeholder="Enter your name"
                required
              />
            </div>
            
            <div className="form-group">
              <label>Doctor</label>
              <select 
                value={form.doctorId} 
                onChange={(e) => {
                  const doc = doctors?.find(d => d.id === Number(e.target.value));
                  setSelectedDoctor(doc || null);
                  setForm({ ...form, doctorId: e.target.value });
                }} 
                required
              >
                <option value="">Select a doctor</option>
                {doctorList.map(d => (
                  <option key={d.id} value={d.id} disabled={!d.available}>
                    {d.name} - {d.specialization} {d.available ? '' : '(Not Available)'}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>Date</label>
                <input 
                  type="date" 
                  value={form.date} 
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setForm({ ...form, date: e.target.value })} 
                  required 
                />
              </div>
              
              <div className="form-group">
                <label>Time</label>
                <input 
                  type="time" 
                  value={form.time} 
                  onChange={(e) => setForm({ ...form, time: e.target.value })} 
                  required 
                />
              </div>
            </div>
            
            <div className="form-group">
              <label>Appointment Type</label>
              <select 
                value={form.type} 
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                required
              >
                <option value="Consultation">Consultation</option>
                <option value="Follow-up">Follow-up</option>
                <option value="Panchakarma">Panchakarma Therapy</option>
                <option value="Abhyanga">Abhyanga Therapy</option>
                <option value="Shirodhara">Shirodhara</option>
              </select>
            </div>
            
            <div className="form-actions">
              <button className="btn btn-primary" type="submit">
                Request Appointment
              </button>
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={() => setShowBooking(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}