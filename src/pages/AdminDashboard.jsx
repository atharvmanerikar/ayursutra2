import React, { useContext, useState, useEffect } from 'react';
import AppContext from '../context/AppContext';
import { Check, X, Clock, User, Calendar, Phone, Mail, Activity } from 'react-feather';

// Dummy data generator
const generateDummyData = () => {
  const doctors = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      specialization: "Cardiology",
      experience: "8 years",
      rating: 4.8,
      available: true,
      email: "sarah.johnson@hospital.com",
      phone: "+1 (555) 0123"
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      specialization: "Dermatology",
      experience: "12 years",
      rating: 4.9,
      available: false,
      email: "michael.chen@hospital.com",
      phone: "+1 (555) 0124"
    },
    {
      id: 3,
      name: "Dr. Emily Rodriguez",
      specialization: "Pediatrics",
      experience: "6 years",
      rating: 4.7,
      available: true,
      email: "emily.rodriguez@hospital.com",
      phone: "+1 (555) 0125"
    },
    {
      id: 4,
      name: "Dr. James Wilson",
      specialization: "Orthopedics",
      experience: "15 years",
      rating: 4.6,
      available: true,
      email: "james.wilson@hospital.com",
      phone: "+1 (555) 0126"
    },
    {
      id: 5,
      name: "Dr. Lisa Thompson",
      specialization: "Neurology",
      experience: "10 years",
      rating: 4.9,
      available: false,
      email: "lisa.thompson@hospital.com",
      phone: "+1 (555) 0127"
    }
  ];

  const appointments = [
    {
      id: 1,
      patientName: "John Smith",
      doctorId: 1,
      date: "2025-09-25",
      time: "09:00",
      type: "Consultation",
      status: "pending",
      patientPhone: "+1 (555) 1001",
      reason: "Chest pain follow-up"
    },
    {
      id: 2,
      patientName: "Maria Garcia",
      doctorId: 2,
      date: "2025-09-25",
      time: "10:30",
      type: "Check-up",
      status: "accepted",
      patientPhone: "+1 (555) 1002",
      reason: "Skin rash examination"
    },
    {
      id: 3,
      patientName: "Robert Johnson",
      doctorId: 3,
      date: "2025-09-26",
      time: "14:00",
      type: "Vaccination",
      status: "pending",
      patientPhone: "+1 (555) 1003",
      reason: "Annual flu shot"
    },
    {
      id: 4,
      patientName: "Emma Davis",
      doctorId: 1,
      date: "2025-09-26",
      time: "11:15",
      type: "Emergency",
      status: "rejected",
      patientPhone: "+1 (555) 1004",
      reason: "Severe headache"
    },
    {
      id: 5,
      patientName: "David Wilson",
      doctorId: 4,
      date: "2025-09-27",
      time: "16:00",
      type: "Surgery Consultation",
      status: "accepted",
      patientPhone: "+1 (555) 1005",
      reason: "Knee replacement consultation"
    },
    {
      id: 6,
      patientName: "Sarah Brown",
      doctorId: 5,
      date: "2025-09-27",
      time: "13:30",
      type: "Follow-up",
      status: "completed",
      patientPhone: "+1 (555) 1006",
      reason: "Post-surgery check"
    }
  ];

  return { doctors, appointments };
};

// CSS Styles
const adminStyles = `
  .admin-dashboard {
    padding: 2rem;
    background: #f8f9fa;
    min-height: 100vh;
  }

  .dashboard-header {
    background: white;
    padding: 2rem;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    margin-bottom: 2rem;
  }

  .dashboard-header h1 {
    margin: 0 0 0.5rem 0;
    color: #2c3e50;
    font-size: 2rem;
  }

  .welcome-text {
    color: #7f8c8d;
    margin: 0;
    font-size: 1.1rem;
  }

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1rem;
    margin-bottom: 2rem;
  }

  .stat-card {
    background: white;
    padding: 1.5rem;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .stat-icon {
    width: 50px;
    height: 50px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
  }

  .stat-icon.doctors { background: #3498db; }
  .stat-icon.pending { background: #f39c12; }
  .stat-icon.accepted { background: #27ae60; }
  .stat-icon.rejected { background: #e74c3c; }

  .stat-info h3 {
    margin: 0;
    font-size: 1.8rem;
    color: #2c3e50;
  }

  .stat-info p {
    margin: 0;
    color: #7f8c8d;
    font-size: 0.9rem;
  }

  .section {
    background: white;
    border-radius: 12px;
    padding: 2rem;
    margin-bottom: 2rem;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  }

  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
    padding-bottom: 1rem;
    border-bottom: 2px solid #ecf0f1;
  }

  .section-header h3 {
    margin: 0;
    color: #2c3e50;
    font-size: 1.4rem;
  }

  .data-table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 1rem;
  }

  .data-table th,
  .data-table td {
    padding: 1rem;
    text-align: left;
    border-bottom: 1px solid #ecf0f1;
  }

  .data-table th {
    background: #f8f9fa;
    font-weight: 600;
    color: #2c3e50;
    border-top: 1px solid #ecf0f1;
  }

  .data-table tr:hover {
    background: #f8f9fa;
  }

  .status {
    padding: 0.4rem 0.8rem;
    border-radius: 20px;
    font-size: 0.8rem;
    font-weight: 600;
    text-transform: uppercase;
  }

  .status.available {
    background: #d4edda;
    color: #155724;
  }

  .status.busy {
    background: #f8d7da;
    color: #721c24;
  }

  .status.pending {
    background: #fff3cd;
    color: #856404;
  }

  .status.accepted {
    background: #d4edda;
    color: #155724;
  }

  .status.rejected {
    background: #f8d7da;
    color: #721c24;
  }

  .status.completed {
    background: #e2e3e5;
    color: #383d41;
  }

  .btn {
    padding: 0.5rem 1rem;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-weight: 600;
    font-size: 0.9rem;
    transition: all 0.2s;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    margin: 0 0.25rem;
  }

  .btn:hover {
    transform: translateY(-1px);
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  }

  .btn-primary {
    background: #3498db;
    color: white;
  }

  .btn-success {
    background: #27ae60;
    color: white;
  }

  .btn-danger {
    background: #e74c3c;
    color: white;
  }

  .btn-warning {
    background: #f39c12;
    color: white;
  }

  .btn-small {
    padding: 0.4rem 0.8rem;
    font-size: 0.8rem;
  }

  .patient-info {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .patient-name {
    font-weight: 600;
    color: #2c3e50;
  }

  .patient-phone {
    font-size: 0.8rem;
    color: #7f8c8d;
  }

  .appointment-reason {
    font-size: 0.85rem;
    color: #7f8c8d;
    font-style: italic;
  }

  @media (max-width: 768px) {
    .admin-dashboard {
      padding: 1rem;
    }

    .data-table {
      font-size: 0.9rem;
    }

    .data-table th,
    .data-table td {
      padding: 0.5rem;
    }
  }
`;

export default function AdminDashboard() {
  const { doctors, setDoctors, appointments, setAppointments } = useContext(AppContext);
  const [localDoctors, setLocalDoctors] = useState([]);
  const [localAppointments, setLocalAppointments] = useState([]);

  // Initialize with dummy data if context is empty
  useEffect(() => {
    const dummyData = generateDummyData();
    
    if (!doctors || doctors.length === 0) {
      setLocalDoctors(dummyData.doctors);
      if (setDoctors) setDoctors(dummyData.doctors);
    } else {
      setLocalDoctors(doctors);
    }

    if (!appointments || appointments.length === 0) {
      setLocalAppointments(dummyData.appointments);
      if (setAppointments) setAppointments(dummyData.appointments);
    } else {
      setLocalAppointments(appointments);
    }

    // Inject styles
    const styleSheet = document.createElement("style");
    styleSheet.innerText = adminStyles;
    document.head.appendChild(styleSheet);
    
    return () => {
      if (document.head.contains(styleSheet)) {
        document.head.removeChild(styleSheet);
      }
    };
  }, [doctors, appointments, setDoctors, setAppointments]);

  function toggleAvailability(id) {
    const newDoctors = localDoctors.map(d => 
      d.id === id ? { ...d, available: !d.available } : d
    );
    setLocalDoctors(newDoctors);
    if (setDoctors) setDoctors(newDoctors);
  }

  function updateAppointmentStatus(appointmentId, newStatus) {
    const newAppointments = localAppointments.map(a =>
      a.id === appointmentId ? { ...a, status: newStatus } : a
    );
    setLocalAppointments(newAppointments);
    if (setAppointments) setAppointments(newAppointments);
  }

  function removeAppointment(id) {
    if (!window.confirm('Delete this appointment?')) return;
    const newAppointments = localAppointments.filter(a => a.id !== id);
    setLocalAppointments(newAppointments);
    if (setAppointments) setAppointments(newAppointments);
  }

  // Calculate statistics
  const stats = {
    totalDoctors: localDoctors.length,
    availableDoctors: localDoctors.filter(d => d.available).length,
    pendingAppointments: localAppointments.filter(a => a.status === 'pending').length,
    acceptedAppointments: localAppointments.filter(a => a.status === 'accepted').length,
    rejectedAppointments: localAppointments.filter(a => a.status === 'rejected').length
  };

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <p className="welcome-text">Manage doctors and appointments efficiently</p>
      </div>

      {/* Statistics Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon doctors">
            <User size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats.totalDoctors}</h3>
            <p>Total Doctors</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon pending">
            <Clock size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats.pendingAppointments}</h3>
            <p>Pending Appointments</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon accepted">
            <Check size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats.acceptedAppointments}</h3>
            <p>Accepted Today</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon rejected">
            <X size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats.rejectedAppointments}</h3>
            <p>Rejected</p>
          </div>
        </div>
      </div>

      {/* Doctors Management */}
      <section className="section">
        <div className="section-header">
          <h3>Doctors Management</h3>
          <span className="welcome-text">
            {stats.availableDoctors} of {stats.totalDoctors} doctors available
          </span>
        </div>
        
        <table className="data-table">
          <thead>
            <tr>
              <th>Doctor</th>
              <th>Specialization</th>
              <th>Experience</th>
              <th>Rating</th>
              <th>Contact</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {localDoctors.map(doctor => (
              <tr key={doctor.id}>
                <td>
                  <div className="patient-info">
                    <span className="patient-name">{doctor.name}</span>
                  </div>
                </td>
                <td>{doctor.specialization}</td>
                <td>{doctor.experience}</td>
                <td>⭐ {doctor.rating}</td>
                <td>
                  <div className="patient-info">
                    <span className="patient-phone">📧 {doctor.email}</span>
                    <span className="patient-phone">📞 {doctor.phone}</span>
                  </div>
                </td>
                <td>
                  <span className={`status ${doctor.available ? 'available' : 'busy'}`}>
                    {doctor.available ? 'Available' : 'Busy'}
                  </span>
                </td>
                <td>
                  <button 
                    className={`btn btn-small ${doctor.available ? 'btn-warning' : 'btn-success'}`}
                    onClick={() => toggleAvailability(doctor.id)}
                  >
                    {doctor.available ? (
                      <>
                        <Clock size={14} />
                        Mark Busy
                      </>
                    ) : (
                      <>
                        <Activity size={14} />
                        Mark Available
                      </>
                    )}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Appointments Management */}
      <section className="section">
        <div className="section-header">
          <h3>Appointment Management</h3>
          <span className="welcome-text">
            {stats.pendingAppointments} pending appointments
          </span>
        </div>
        
        <table className="data-table">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Date & Time</th>
              <th>Type</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {localAppointments.map(appointment => {
              const doctor = localDoctors.find(d => d.id === appointment.doctorId);
              return (
                <tr key={appointment.id}>
                  <td>
                    <div className="patient-info">
                      <span className="patient-name">{appointment.patientName}</span>
                      <span className="patient-phone">{appointment.patientPhone}</span>
                    </div>
                  </td>
                  <td>{doctor ? doctor.name : `Doctor ID: ${appointment.doctorId}`}</td>
                  <td>
                    <div className="patient-info">
                      <span className="patient-name">{appointment.date}</span>
                      <span className="patient-phone">{appointment.time}</span>
                    </div>
                  </td>
                  <td>{appointment.type}</td>
                  <td>
                    <span className="appointment-reason">{appointment.reason}</span>
                  </td>
                  <td>
                    <span className={`status ${appointment.status}`}>
                      {appointment.status}
                    </span>
                  </td>
                  <td>
                    {appointment.status === 'pending' && (
                      <>
                        <button 
                          className="btn btn-small btn-success"
                          onClick={() => updateAppointmentStatus(appointment.id, 'accepted')}
                        >
                          <Check size={14} />
                          Accept
                        </button>
                        <button 
                          className="btn btn-small btn-danger"
                          onClick={() => updateAppointmentStatus(appointment.id, 'rejected')}
                        >
                          <X size={14} />
                          Reject
                        </button>
                      </>
                    )}
                    {appointment.status === 'accepted' && (
                      <button 
                        className="btn btn-small btn-primary"
                        onClick={() => updateAppointmentStatus(appointment.id, 'completed')}
                      >
                        <Check size={14} />
                        Complete
                      </button>
                    )}
                    <button 
                      className="btn btn-small btn-danger"
                      onClick={() => removeAppointment(appointment.id)}
                    >
                      <X size={14} />
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </div>
  );
}
