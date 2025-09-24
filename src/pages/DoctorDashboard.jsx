import React, { useContext, useMemo, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AppContext from '../context/AppContext';
import { 
  Calendar, 
  Clock, 
  CheckCircle, 
  XCircle,
  Clock as ClockIcon,
  CheckCircle as CheckCircleIcon,
  X as XIcon
} from 'react-feather';
import styled from 'styled-components';

// Styled Components
const StatsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const StatCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  border-left: 4px solid ${props => props.color || '#4CAF50'};
`;

const StatHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 0.5rem;
`;

const StatIcon = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: ${props => props.bgColor || '#e8f5e9'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${props => props.color || '#4CAF50'};
`;

const StatValue = styled.div`
  font-size: 1.75rem;
  font-weight: 700;
  color: #333;
`;

const StatLabel = styled.div`
  font-size: 0.9rem;
  color: #666;
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  color: #333;
  margin: 2rem 0 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

// CSS styles - moved to a proper CSS-in-JS object or separate CSS file
const dashboardStyles = `
  .dashboard-container {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
    padding: 2rem 5%;
    position: relative;
    z-index: 1;
  }
  
  .search-section {
    grid-column: 1 / -1;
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
  }
  
  .search-field svg {
    position: absolute;
    left: 1rem;
    top: 50%;
    transform: translateY(-50%);
    color: #666;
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
  
  .no-results {
    grid-column: 1 / -1;
    text-align: center;
    padding: 2rem;
    color: #666;
    font-size: 1.1rem;
  }
  
  .no-results p {
    margin-bottom: 1rem;
  }
  
  @media (max-width: 1024px) {
    .dashboard-container {
      grid-template-columns: 1fr;
    }
  }
  
  .dashboard-section {
    background: var(--surface-elevated, #ffffff);
    border-radius: 16px;
    padding: 2rem;
    box-shadow: var(--shadow, 0 4px 12px rgba(0, 0, 0, 0.1));
    border: 1px solid var(--border, #e0e0e0);
    margin-bottom: 2rem;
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
    color: var(--text-primary, #333333);
  }
  
  .welcome-message p {
    margin: 0.5rem 0 0;
    color: var(--text-secondary, #666666);
  }
  
  .doctors-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 1.5rem;
    margin-top: 1.5rem;
  }
  
  .doctor-card {
    background: var(--surface, #ffffff);
    border-radius: 12px;
    padding: 1.5rem;
    box-shadow: var(--shadow, 0 4px 12px rgba(0, 0, 0, 0.1));
    transition: all 0.3s ease;
    border: 1px solid var(--border, #e0e0e0);
  }
  
  .doctor-card:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-lg, 0 8px 24px rgba(0, 0, 0, 0.15));
  }
  
  .section-title {
    font-size: 1.5rem;
    margin-bottom: 1.5rem;
    color: var(--text-primary, #333333);
    position: relative;
    padding-bottom: 0.75rem;
  }
  
  .section-title::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 60px;
    height: 4px;
    background: var(--gradient-primary, linear-gradient(90deg, #4CAF50, #45a049));
    border-radius: 2px;
  }
  
  .tabs {
    display: flex;
    border-bottom: 2px solid var(--border, #e0e0e0);
    margin-bottom: 1.5rem;
  }
  
  .tab {
    padding: 0.75rem 1.5rem;
    cursor: pointer;
    font-weight: 600;
    color: var(--text-secondary, #666666);
    border-bottom: 3px solid transparent;
    transition: all 0.3s ease;
  }
  
  .tab:hover {
    color: var(--text-primary, #333333);
  }
  
  .tab.active {
    color: var(--primary-color, #4CAF50);
    border-bottom-color: var(--primary-color, #4CAF50);
  }
`;

// Dummy data for development/testing
const dummyData = {
  user: {
    id: 1,
    name: "Sarah Johnson",
    email: "dr.sarah.johnson@medicenter.com",
    specialty: "Cardiology",
    phone: "+1 (555) 123-4567"
  },
  appointments: [
    {
      id: 1,
      patientName: "John Smith",
      type: "Consultation",
      date: "2024-12-25",
      time: "10:00 AM",
      status: "accepted",
      notes: "",
      patientId: 101
    },
    {
      id: 2,
      patientName: "Emily Davis",
      type: "Follow-up",
      date: "2024-12-26",
      time: "2:30 PM",
      status: "pending",
      notes: "",
      patientId: 102
    },
    {
      id: 3,
      patientName: "Michael Brown",
      type: "Consultation",
      date: "2024-12-20",
      time: "11:15 AM",
      status: "completed",
      notes: "Patient responded well to treatment. Blood pressure normalized. Recommend continuing current medication for another 3 months.",
      patientId: 103
    },
    {
      id: 4,
      patientName: "Lisa Wilson",
      type: "Check-up",
      date: "2024-12-18",
      time: "9:00 AM",
      status: "completed",
      notes: "Routine check-up completed. All vitals normal. Scheduled next appointment for 6 months.",
      patientId: 104
    },
    {
      id: 5,
      patientName: "David Martinez",
      type: "Consultation",
      date: "2024-12-27",
      time: "3:45 PM",
      status: "accepted",
      notes: "",
      patientId: 105
    },
    {
      id: 6,
      patientName: "Jennifer Lee",
      type: "Follow-up",
      date: "2024-12-15",
      time: "1:00 PM",
      status: "completed",
      notes: "Follow-up after surgery. Healing progressing well. Patient can resume light activities.",
      patientId: 106
    },
    {
      id: 7,
      patientName: "Robert Taylor",
      type: "Emergency",
      date: "2024-12-28",
      time: "8:00 AM",
      status: "pending",
      notes: "",
      patientId: 107
    }
  ],
  doctors: [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      specialty: "Cardiology",
      location: "New York, NY",
      rating: 4.8,
      experience: "12 years",
      image: "/api/placeholder/150/150"
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      specialty: "Neurology",
      location: "Los Angeles, CA",
      rating: 4.9,
      experience: "15 years",
      image: "/api/placeholder/150/150"
    },
    {
      id: 3,
      name: "Dr. Emily Rodriguez",
      specialty: "Pediatrics",
      location: "Chicago, IL",
      rating: 4.7,
      experience: "8 years",
      image: "/api/placeholder/150/150"
    }
  ]
};

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('upcoming');
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [specialtyFilter, setSpecialtyFilter] = useState('');
  
  // Error boundary for context - fallback to dummy data if context fails
  let contextData;
  try {
    contextData = useContext(AppContext);
    // If context is empty or undefined, use dummy data
    if (!contextData || (!contextData.appointments && !contextData.user && !contextData.doctors)) {
      contextData = dummyData;
    }
  } catch (error) {
    console.error('AppContext error, using dummy data:', error);
    contextData = dummyData;
  }
  
  const { appointments = [], user, doctors = [] } = contextData || dummyData;
  
  // Debug logs
  console.log('Context Data:', contextData);
  console.log('Appointments:', appointments);
  console.log('Upcoming Appointments:', upcomingAppointments);
  console.log('Completed Appointments:', completedAppointments);
  console.log('Pending Appointments:', pendingAppointments);
  
  // Filter appointments
  const upcomingAppointments = useMemo(() => 
    appointments.filter(a => 
      (a.status === 'accepted' || a.status === 'pending') && 
      new Date(a.date) >= new Date()
    ).sort((a, b) => new Date(a.date) - new Date(b.date)),
    [appointments]
  );
  
  const completedAppointments = useMemo(() => 
    appointments.filter(a => 
      a.status === 'completed' || 
      (a.status === 'accepted' && new Date(a.date) < new Date())
    ).sort((a, b) => new Date(b.date) - new Date(a.date)),
    [appointments]
  );
  
  const pendingAppointments = useMemo(() => 
    appointments.filter(a => a.status === 'pending'),
    [appointments]
  );
  
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Inject styles
  useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.innerText = dashboardStyles;
    document.head.appendChild(styleSheet);
    
    return () => {
      if (document.head.contains(styleSheet)) {
        document.head.removeChild(styleSheet);
      }
    };
  }, []);

  // Tabs for switching between upcoming and completed appointments
  const renderTabs = () => (
    <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', borderBottom: '1px solid #eee' }}>
      <button 
        onClick={() => setActiveTab('upcoming')}
        style={{
          padding: '0.75rem 1.5rem',
          background: 'none',
          border: 'none',
          borderBottom: `3px solid ${activeTab === 'upcoming' ? '#4CAF50' : 'transparent'}`,
          color: activeTab === 'upcoming' ? '#4CAF50' : '#666',
          fontWeight: activeTab === 'upcoming' ? '600' : '400',
          cursor: 'pointer',
          transition: 'all 0.2s'
        }}
      >
        Upcoming Appointments
      </button>
      <button 
        onClick={() => setActiveTab('completed')}
        style={{
          padding: '0.75rem 1.5rem',
          background: 'none',
          border: 'none',
          borderBottom: `3px solid ${activeTab === 'completed' ? '#4CAF50' : 'transparent'}`,
          color: activeTab === 'completed' ? '#4CAF50' : '#666',
          fontWeight: activeTab === 'completed' ? '600' : '400',
          cursor: 'pointer',
          transition: 'all 0.2s'
        }}
      >
        Completed Sessions
      </button>
    </div>
  );


  // Render appointment details modal
  const renderAppointmentDetails = () => {
    if (!selectedAppointment) return null;
    
    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '1rem'
      }}>
        <div style={{
          background: 'white',
          borderRadius: '12px',
          padding: '2rem',
          maxWidth: '600px',
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
          position: 'relative'
        }}>
          <button 
            onClick={() => setShowDetails(false)}
            style={{
              position: 'absolute',
              top: '1rem',
              right: '1rem',
              background: 'none',
              border: 'none',
              fontSize: '1.5rem',
              cursor: 'pointer',
              color: '#666'
            }}
          >
            &times;
          </button>
          
          <h2 style={{ marginTop: 0 }}>Appointment Details</h2>
          
          <div style={{ margin: '1.5rem 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <div>
                <div style={{ fontSize: '0.9rem', color: '#666', marginBottom: '0.25rem' }}>Patient</div>
                <div style={{ fontSize: '1.1rem', fontWeight: '500' }}>{selectedAppointment.patientName}</div>
              </div>
              <div>
                <div style={{ fontSize: '0.9rem', color: '#666', marginBottom: '0.25rem' }}>Status</div>
                <div>
                  <span style={{
                    padding: '0.25rem 0.5rem',
                    borderRadius: '4px',
                    fontSize: '0.75rem',
                    fontWeight: '500',
                    background: selectedAppointment.status === 'completed' ? '#e8f5e9' : 
                               selectedAppointment.status === 'accepted' ? '#e3f2fd' : '#fff3e0',
                    color: selectedAppointment.status === 'completed' ? '#4CAF50' : 
                           selectedAppointment.status === 'accepted' ? '#2196F3' : '#FFA000',
                    textTransform: 'capitalize'
                  }}>
                    {selectedAppointment.status}
                  </span>
                </div>
              </div>
            </div>
            
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: '1fr 1fr', 
              gap: '1rem',
              marginBottom: '1.5rem'
            }}>
              <div>
                <div style={{ fontSize: '0.9rem', color: '#666', marginBottom: '0.25rem' }}>Date</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Calendar size={16} />
                  <span>{formatDate(selectedAppointment.date)}</span>
                </div>
              </div>
              <div>
                <div style={{ fontSize: '0.9rem', color: '#666', marginBottom: '0.25rem' }}>Time</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Clock size={16} />
                  <span>{selectedAppointment.time}</span>
                </div>
              </div>
              <div>
                <div style={{ fontSize: '0.9rem', color: '#666', marginBottom: '0.25rem' }}>Type</div>
                <div>{selectedAppointment.type}</div>
              </div>
              <div>
                <div style={{ fontSize: '0.9rem', color: '#666', marginBottom: '0.25rem' }}>Duration</div>
                <div>30 minutes</div>
              </div>
            </div>
            
            {selectedAppointment.notes && (
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ fontSize: '0.9rem', color: '#666', marginBottom: '0.5rem' }}>Notes</div>
                <div style={{ 
                  background: '#f9f9f9', 
                  padding: '1rem', 
                  borderRadius: '8px',
                  whiteSpace: 'pre-wrap'
                }}>
                  {selectedAppointment.notes}
                </div>
              </div>
            )}
            
            {selectedAppointment.status !== 'completed' && (
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                <button 
                  onClick={() => {
                    // Handle complete appointment
                    setShowDetails(false);
                  }}
                  style={{
                    padding: '0.5rem 1.5rem',
                    background: '#4CAF50',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontWeight: '500',
                    transition: 'all 0.2s'
                  }}
                >
                  Mark as Completed
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // Memoized filtered doctors
  const filteredDoctors = useMemo(() => {
    if (!doctors || doctors.length === 0) return [];
    
    return doctors.filter(doctor => {
      const matchesSearch = !searchQuery || 
        doctor.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doctor.specialty?.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesLocation = !locationFilter || 
        doctor.location?.toLowerCase().includes(locationFilter.toLowerCase());
      
      const matchesSpecialty = !specialtyFilter || 
        doctor.specialty?.toLowerCase() === specialtyFilter.toLowerCase();
      
      return matchesSearch && matchesLocation && matchesSpecialty;
    });
  }, [doctors, searchQuery, locationFilter, specialtyFilter]);

  const handleSearch = (e) => {
    e.preventDefault();
    // Search is handled by the filteredDoctors memo
  };

  const handleDoctorSelect = (doctorId) => {
    navigate(`/doctor/${doctorId}`); // Fixed template literal syntax
  };

  // No need for this check anymore since we have dummy data fallback

  // Render appointment cards
  const renderAppointmentCard = (appointment) => (
    <div 
      key={appointment.id}
      style={{
        background: 'white',
        borderRadius: '8px',
        padding: '1.25rem',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        borderLeft: `4px solid ${appointment.status === 'completed' ? '#9E9E9E' : '#4CAF50'}`,
        cursor: 'pointer',
        transition: 'transform 0.2s',
        marginBottom: '1rem'
      }}
      onClick={() => {
        setSelectedAppointment(appointment);
        setShowDetails(true);
      }}
      onMouseEnter={(e) => {
        e.target.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = 'translateY(0)';
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ margin: '0 0 0.5rem 0', color: '#333' }}>
          {appointment.patientName}'s {appointment.type}
        </h3>
        <span style={{
          padding: '0.25rem 0.5rem',
          borderRadius: '4px',
          fontSize: '0.75rem',
          fontWeight: '500',
          background: appointment.status === 'completed' ? '#e8f5e9' : 
                     appointment.status === 'accepted' ? '#e3f2fd' : '#fff3e0',
          color: appointment.status === 'completed' ? '#4CAF50' : 
                 appointment.status === 'accepted' ? '#2196F3' : '#FFA000',
          textTransform: 'capitalize'
        }}>
          {appointment.status}
        </span>
      </div>
      <div style={{ display: 'flex', gap: '1rem', color: '#666', fontSize: '0.9rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Calendar size={16} />
          <span>{formatDate(appointment.date)}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Clock size={16} />
          <span>{appointment.time}</span>
        </div>
      </div>
      {appointment.status === 'completed' && appointment.notes && (
        <div style={{ marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid #eee' }}>
          <p style={{ margin: '0.25rem 0 0', fontSize: '0.9rem', color: '#666' }}>
            <strong>Notes:</strong> {appointment.notes}
          </p>
        </div>
      )}
    </div>
  );

  // Render empty state
  const renderEmptyState = (message) => (
    <div style={{
      background: 'white',
      borderRadius: '8px',
      padding: '2rem',
      textAlign: 'center',
      color: '#666',
      marginTop: '1rem'
    }}>
      <p>{message}</p>
    </div>
  );

  // Check if we have data
  if (appointments.length === 0) {
    return (
      <div className="dashboard-container">
        <div className="search-section">
          <h2 className="search-title">Doctor Dashboard</h2>
          <p>Welcome, Dr. {user?.name || 'User'}!</p>
          <div style={{ color: 'red', padding: '1rem', background: '#ffebee', borderRadius: '8px', marginTop: '1rem' }}>
            No appointment data found. Please check the console for more details.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Search Section */}
      <div className="search-section">
        <h2 className="search-title">Doctor Dashboard</h2>
        <p>Welcome, Dr. {user?.name || 'User'}!</p>
        
        {/* Stats Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.5rem',
          margin: '2rem 0'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '1.5rem',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
            borderLeft: '4px solid #4CAF50'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: '#e8f5e9',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#4CAF50'
              }}>
                <CheckCircle size={24} />
              </div>
              <div>
                <div style={{ fontSize: '1.75rem', fontWeight: '700', color: '#333' }}>
                  {completedAppointments.length}
                </div>
                <div style={{ fontSize: '0.9rem', color: '#666' }}>Completed Sessions</div>
              </div>
            </div>
          </div>
          
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '1.5rem',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
            borderLeft: '4px solid #2196F3'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: '#e3f2fd',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#2196F3'
              }}>
                <ClockIcon size={24} />
              </div>
              <div>
                <div style={{ fontSize: '1.75rem', fontWeight: '700', color: '#333' }}>
                  {upcomingAppointments.length}
                </div>
                <div style={{ fontSize: '0.9rem', color: '#666' }}>Upcoming Appointments</div>
              </div>
            </div>
          </div>
          
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '1.5rem',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
            borderLeft: '4px solid #FF9800'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: '#fff3e0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FF9800'
              }}>
                <Clock size={24} />
              </div>
              <div>
                <div style={{ fontSize: '1.75rem', fontWeight: '700', color: '#333' }}>
                  {pendingAppointments.length}
                </div>
                <div style={{ fontSize: '0.9rem', color: '#666' }}>Pending Approvals</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="dashboard-section">
        <div className="dashboard-header">
          <div className="welcome-message">
            <h1>Appointments</h1>
            <p>Manage your patient appointments</p>
          </div>
        </div>

        {renderTabs()}
        
        {activeTab === 'upcoming' ? (
          <>
            {upcomingAppointments.length > 0 ? (
              <div style={{ display: 'grid', gap: '1rem' }}>
                {upcomingAppointments.map(appointment => renderAppointmentCard(appointment))}
              </div>
            ) : (
              renderEmptyState('No upcoming appointments scheduled.')
            )}
          </>
        ) : (
          <>
            {completedAppointments.length > 0 ? (
              <div style={{ display: 'grid', gap: '1rem' }}>
                {completedAppointments.map(appointment => renderAppointmentCard(appointment))}
              </div>
            ) : (
              renderEmptyState('No completed sessions yet.')
            )}
          </>
        )}
      </div>
      
      {/* Appointment Details Modal */}
      {showDetails && renderAppointmentDetails()}
    </div>
  );
};

export default Dashboard;