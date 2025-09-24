import React, { useContext, useMemo, useState, useEffect } from 'react';
import styled from 'styled-components';
import { Calendar, Clock, User, CheckCircle, XCircle, Clock as ClockIcon } from 'react-feather';
import AppContext from '../context/AppContext';

const DashboardContainer = styled.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;
`;

const Title = styled.h1`
  font-size: 2rem;
  color: ${props => props.theme.colors.textPrimary};
  margin: 0;
`;

const Section = styled.section`
  background: ${props => props.theme.colors.surfaceElevated};
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  box-shadow: ${props => props.theme.shadows.small};
`;

const SectionTitle = styled.h2`
  font-size: 1.25rem;
  color: ${props => props.theme.colors.textPrimary};
  margin-top: 0;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const AppointmentsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
`;

const AppointmentCard = styled.div`
  background: ${props => props.theme.colors.surface};
  border-radius: 8px;
  padding: 1.25rem;
  border: 1px solid ${props => props.theme.colors.border};
  transition: all 0.2s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: ${props => props.theme.shadows.medium};
  }
`;

const PatientInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
`;

const PatientAvatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: ${props => props.theme.colors.primary}20;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${props => props.theme.colors.primary};
`;

const PatientName = styled.h3`
  margin: 0;
  font-size: 1rem;
  color: ${props => props.theme.colors.textPrimary};
`;

const AppointmentMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: ${props => props.theme.colors.textSecondary};
  font-size: 0.875rem;
  margin: 0.5rem 0;
`;

const StatusBadge = styled.span`
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: capitalize;
  background: ${props => {
    switch (props.$status) {
      case 'pending': return props.theme.colors.warning + '20';
      case 'accepted': return props.theme.colors.success + '20';
      case 'declined': return props.theme.colors.error + '20';
      case 'completed': return props.theme.colors.info + '20';
      default: return props.theme.colors.border;
    }
  }};
  color: ${props => {
    switch (props.$status) {
      case 'pending': return props.theme.colors.warning;
      case 'accepted': return props.theme.colors.success;
      case 'declined': return props.theme.colors.error;
      case 'completed': return props.theme.colors.info;
      default: return props.theme.colors.textSecondary;
    }
  }};
`;

const ActionButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  border: none;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  margin-right: 0.5rem;
  margin-top: 1rem;
  
  &.accept {
    background: ${props => props.theme.colors.success};
    color: white;
    
    &:hover {
      background: ${props => props.theme.colors.successDark};
    }
  }
  
  &.decline {
    background: ${props => props.theme.colors.error};
    color: white;
    
    &:hover {
      background: ${props => props.theme.colors.errorDark};
    }
  }
  
  &.complete {
    background: ${props => props.theme.colors.primary};
    color: white;
    
    &:hover {
      background: ${props => props.theme.colors.primaryDark};
    }
  }
`;

const NoAppointments = styled.div`
  text-align: center;
  padding: 2rem;
  color: ${props => props.theme.colors.textSecondary};
  grid-column: 1 / -1;
`;

export default function DoctorDashboard() {
  const { user, doctors, appointments = [], setAppointments } = useContext(AppContext);
  const [doctorId, setDoctorId] = useState(() => (doctors && doctors[0] ? doctors[0].id : ''));
  const [activeTab, setActiveTab] = useState('upcoming');
  const today = new Date().toISOString().split('T')[0];

  // Get appointments for the selected doctor
  const myAppointments = useMemo(() => {
    if (!doctorId) return [];
    return appointments.filter(a => a.doctorId === Number(doctorId));
  }, [appointments, doctorId]);

  // Filter appointments based on status
  const upcomingAppointments = useMemo(() => {
    return myAppointments.filter(a => 
      a.status === 'accepted' && 
      new Date(a.date) >= new Date(today)
    ).sort((a, b) => new Date(a.date) - new Date(b.date));
  }, [myAppointments, today]);

  const pendingAppointments = useMemo(() => {
    return myAppointments.filter(a => a.status === 'pending');
  }, [myAppointments]);

  const pastAppointments = useMemo(() => {
    return myAppointments.filter(a => 
      a.status === 'completed' || 
      (a.status === 'accepted' && new Date(a.date) < new Date(today))
    ).sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [myAppointments, today]);

  // Update appointment status
  const updateAppointmentStatus = (id, status) => {
    setAppointments(prev => 
      prev.map(a => a.id === id ? { ...a, status } : a)
    );
  };

  const currentAppointments = 
    activeTab === 'upcoming' ? upcomingAppointments :
    activeTab === 'pending' ? pendingAppointments :
    pastAppointments;

  return (
    <DashboardContainer>
      <Header>
        <div>
          <Title>Doctor Dashboard</Title>
          <p>Manage your appointments and patient care</p>
        </div>
        
        {doctors?.length > 0 && (
          <div style={{ minWidth: 280 }}>
            <label style={{ display: 'block', marginBottom: 8, color: 'var(--text-secondary)' }}>
              Select Doctor
            </label>
            <select 
              value={doctorId}
              onChange={(e) => setDoctorId(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                backgroundColor: 'var(--surface-elevated)',
                color: 'var(--text-primary)'
              }}
            >
              {doctors.map(d => (
                <option key={d.id} value={d.id}>
                  Dr. {d.name} {d.available ? '(Available)' : '(Busy)'}
                </option>
              ))}
            </select>
          </div>
        )}
      </Header>

      <div style={{ marginBottom: '2rem', display: 'flex', gap: '1rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
        <button 
          onClick={() => setActiveTab('upcoming')} 
          style={{
            padding: '0.5rem 1rem',
            border: 'none',
            background: activeTab === 'upcoming' ? 'var(--primary)' : 'transparent',
            color: activeTab === 'upcoming' ? 'white' : 'var(--text-secondary)',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 500
          }}
        >
          Upcoming ({upcomingAppointments.length})
        </button>
        <button 
          onClick={() => setActiveTab('pending')} 
          style={{
            padding: '0.5rem 1rem',
            border: 'none',
            background: activeTab === 'pending' ? 'var(--primary)' : 'transparent',
            color: activeTab === 'pending' ? 'white' : 'var(--text-secondary)',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 500
          }}
        >
          Pending Review ({pendingAppointments.length})
        </button>
        <button 
          onClick={() => setActiveTab('past')} 
          style={{
            padding: '0.5rem 1rem',
            border: 'none',
            background: activeTab === 'past' ? 'var(--primary)' : 'transparent',
            color: activeTab === 'past' ? 'white' : 'var(--text-secondary)',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 500
          }}
        >
          Past Appointments ({pastAppointments.length})
        </button>
      </div>

      <Section>
        <SectionTitle>
          {activeTab === 'upcoming' && <ClockIcon size={20} />}
          {activeTab === 'pending' && <ClockIcon size={20} />}
          {activeTab === 'past' && <CheckCircle size={20} />}
          {activeTab === 'upcoming' ? 'Upcoming Appointments' : 
           activeTab === 'pending' ? 'Pending Approval' : 'Appointment History'}
        </SectionTitle>
        
        <AppointmentsGrid>
          {currentAppointments.length === 0 ? (
            <NoAppointments>
              <p>No {activeTab} appointments found.</p>
            </NoAppointments>
          ) : (
            currentAppointments.map(appointment => (
              <AppointmentCard key={appointment.id}>
                <PatientInfo>
                  <PatientAvatar>
                    <User size={20} />
                  </PatientAvatar>
                  <div>
                    <PatientName>{appointment.patientName}</PatientName>
                    <StatusBadge $status={appointment.status}>
                      {appointment.status}
                    </StatusBadge>
                  </div>
                </PatientInfo>
                
                <AppointmentMeta>
                  <Calendar size={16} />
                  <span>{new Date(appointment.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    weekday: 'short'
                  })}</span>
                </AppointmentMeta>
                
                <AppointmentMeta>
                  <Clock size={16} />
                  <span>{appointment.time}</span>
                </AppointmentMeta>
                
                <AppointmentMeta>
                  <span>Type:</span>
                  <span style={{ fontWeight: 500 }}>{appointment.type}</span>
                </AppointmentMeta>
                
                {appointment.notes && (
                  <div style={{ marginTop: '0.75rem' }}>
                    <p style={{ margin: '0.5rem 0 0', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                      {appointment.notes}
                    </p>
                  </div>
                )}
                
                {appointment.status === 'pending' && user?.role === 'admin' && (
                  <div>
                    <ActionButton 
                      className="accept" 
                      onClick={() => updateAppointmentStatus(appointment.id, 'accepted')}
                    >
                      <CheckCircle size={16} /> Accept
                    </ActionButton>
                    <ActionButton 
                      className="decline" 
                      onClick={() => updateAppointmentStatus(appointment.id, 'declined')}
                    >
                      <XCircle size={16} /> Decline
                    </ActionButton>
                  </div>
                )}
                
                {appointment.status === 'accepted' && new Date(appointment.date) >= new Date(today) && (
                  <ActionButton 
                    className="complete" 
                    onClick={() => updateAppointmentStatus(appointment.id, 'completed')}
                  >
                    Mark as Completed
                  </ActionButton>
                )}
              </AppointmentCard>
            ))
          )}
        </AppointmentsGrid>
      </Section>
    </DashboardContainer>
  );
}
