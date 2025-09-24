import React, { createContext, useState, useContext, useMemo } from 'react';

const AppContext = createContext();

export const useAppContext = () => {
  return useContext(AppContext);
};

export const AppProvider = ({ children }) => {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [user, setUser] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [appointments, setAppointments] = useState([]);

  // Dummy data for doctors
  const doctors = useMemo(() => [
    {
      id: 'doc1',
      name: 'Dr. Sarah Johnson',
      email: 'sarah.johnson@example.com',
      specialization: 'Cardiologist',
      available: true,
      phone: '+1 (555) 123-4567',
      experience: '10 years',
      rating: 4.8,
      image: 'https://randomuser.me/api/portraits/women/32.jpg'
    },
    {
      id: 'doc2',
      name: 'Dr. Michael Chen',
      email: 'michael.chen@example.com',
      specialization: 'Neurologist',
      available: false,
      phone: '+1 (555) 987-6543',
      experience: '8 years',
      rating: 4.6,
      image: 'https://randomuser.me/api/portraits/men/45.jpg'
    },
    {
      id: 'doc3',
      name: 'Dr. Emily Wilson',
      email: 'emily.wilson@example.com',
      specialization: 'Pediatrician',
      available: true,
      phone: '+1 (555) 234-5678',
      experience: '12 years',
      rating: 4.9,
      image: 'https://randomuser.me/api/portraits/women/51.jpg'
    }
  ], []);

  // Dummy data for administrators
  const administrators = useMemo(() => [
    {
      id: 'admin1',
      name: 'Admin User',
      email: 'admin@example.com',
      role: 'admin',
      phone: '+1 (555) 000-0001'
    },
    {
      id: 'admin2',
      name: 'Clinic Manager',
      email: 'manager@example.com',
      role: 'admin',
      phone: '+1 (555) 000-0002'
    }
  ], []);

  // Sample appointments data
  const sampleAppointments = useMemo(() => [
    {
      id: 'apt1',
      patientId: 'patient1',
      patientName: 'John Smith',
      doctorId: 'doc1',
      doctorName: 'Dr. Sarah Johnson',
      date: '2025-10-05',
      time: '10:00 AM',
      type: 'General Checkup',
      status: 'pending',
      notes: 'Routine checkup and blood work'
    },
    {
      id: 'apt2',
      patientId: 'patient2',
      patientName: 'Emma Wilson',
      doctorId: 'doc2',
      doctorName: 'Dr. Michael Chen',
      date: '2025-10-06',
      time: '02:30 PM',
      type: 'Consultation',
      status: 'accepted',
      notes: 'Follow-up on MRI results'
    },
    {
      id: 'apt3',
      patientId: 'patient3',
      patientName: 'Robert Johnson',
      doctorId: 'doc3',
      doctorName: 'Dr. Emily Wilson',
      date: '2025-10-07',
      time: '11:15 AM',
      type: 'Vaccination',
      status: 'completed',
      notes: 'Annual flu shot'
    }
  ], []);

  // Initialize with sample data if empty
  React.useEffect(() => {
    if (appointments.length === 0) {
      setAppointments(sampleAppointments);
    }
  }, [appointments.length, sampleAppointments]);

  // Mock login function
  const login = (credentials) => {
    // Check if it's an admin login
    const admin = administrators.find(a => a.email === credentials.email);
    if (admin) {
      setUser({
        ...admin,
        role: 'admin'
      });
      setShowLogin(false);
      return;
    }

    // Check if it's a doctor login
    const doctor = doctors.find(d => d.email === credentials.email);
    if (doctor) {
      setUser({
        ...doctor,
        role: 'doctor'
      });
      setShowLogin(false);
      return;
    }

    // Default to patient login (for demo purposes)
    setUser({
      id: 'patient1',
      name: 'John Smith',
      email: credentials.email,
      role: 'patient',
      phone: '+1 (555) 123-4567'
    });
    setShowLogin(false);
  };

  // Mock register function
  const register = (userData) => {
    // In a real app, you would make an API call here
    console.log('Register with:', userData);
    setUser({
      id: `user-${Date.now()}`,
      name: userData.name,
      email: userData.email,
      role: 'patient',
      phone: userData.phone || ''
    });
    setShowRegister(false);
  };

  // Logout function
  const logout = () => {
    setUser(null);
  };

  // Toggle dark/light mode
  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    localStorage.setItem('darkMode', newMode);
  };

  // Update appointment status
  const updateAppointmentStatus = (id, status) => {
    setAppointments(prev => 
      prev.map(apt => apt.id === id ? { ...apt, status } : apt)
    );
  };

  const value = {
    showLogin,
    setShowLogin,
    showRegister,
    setShowRegister,
    user,
    setUser,
    login,
    register,
    logout,
    isDarkMode,
    toggleDarkMode,
    doctors,
    appointments,
    setAppointments,
    updateAppointmentStatus
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContext;
