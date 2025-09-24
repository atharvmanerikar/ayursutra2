import React from 'react';
import styled from 'styled-components';
import { X, Clock, MapPin, Phone, Mail } from 'react-feather';

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  padding: 1rem;
  box-sizing: border-box;
`;

const ModalContent = styled.div`
  background: white;
  border-radius: 20px;
  width: 100%;
  max-width: 400px;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  margin: auto;
  display: flex;
  flex-direction: column;
`;

const ModalHeader = styled.div`
  background: #4CAF50;
  color: white;
  padding: 1.5rem;
  text-align: center;
  position: relative;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: rgba(255, 255, 255, 0.2);
  border: none;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: white;
  
  &:hover {
    background: rgba(255, 255, 255, 0.3);
  }
`;

const ModalTitle = styled.h2`
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
`;

const ModalBody = styled.div`
  padding: 1.5rem;
`;

const InfoItem = styled.div`
  display: flex;
  align-items: flex-start;
  margin-bottom: 1.5rem;
  
  &:last-child {
    margin-bottom: 0;
  }
  
  svg {
    color: #4CAF50;
    margin-right: 1rem;
    margin-top: 0.25rem;
    flex-shrink: 0;
  }
`;

const InfoContent = styled.div`
  h3 {
    margin: 0 0 0.5rem 0;
    font-size: 1.1rem;
    color: #333;
  }
  
  p {
    margin: 0;
    color: #666;
    line-height: 1.5;
    font-size: 0.95rem;
  }
`;

const InfoModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={e => e.stopPropagation()}>
        <ModalHeader>
          <ModalTitle>AyurSutra - Partnered with AYUSH</ModalTitle>
          <CloseButton onClick={onClose}>
            <X size={20} />
          </CloseButton>
        </ModalHeader>
        
        <ModalBody>
          <InfoItem>
            <InfoContent>
              <h3>About AYUSH Ministry</h3>
              <p>AyurSutra is proud to be associated with the Ministry of AYUSH, Government of India, which is committed to promoting and propagating the Indian systems of medicine and holistic healthcare.</p>
            </InfoContent>
          </InfoItem>

          <InfoItem>
            <InfoContent>
              <h3>AYUSH Hospitals & Centers</h3>
              <p>• National Institute of Ayurveda, Jaipur<br />
              • All India Institute of Ayurveda, Delhi<br />
              • Institute of Post Graduate Teaching & Research in Ayurveda, Gujarat<br />
              • National Institute of Siddha, Chennai</p>
            </InfoContent>
          </InfoItem>

          <InfoItem>
            <InfoContent>
              <h3>Our Ayurveda Services</h3>
              <p>• Panchakarma Therapies<br />
              • Kayakalpa Treatments<br />
              • Rejuvenation Therapies<br />
              • Disease Management</p>
            </InfoContent>
          </InfoItem>
          
          <InfoItem>
            <Clock size={24} />
            <InfoContent>
              <h3>Opening Hours</h3>
              <p>Monday - Saturday: 8:00 AM - 8:00 PM<br />
              Sunday: 10:00 AM - 4:00 PM</p>
            </InfoContent>
          </InfoItem>
          
          <InfoItem>
            <MapPin size={24} />
            <InfoContent>
              <h3>Location</h3>
              <p>123 Wellness Lane, Serene City, 100001, India</p>
            </InfoContent>
          </InfoItem>
          
          <InfoItem>
            <Phone size={24} />
            <InfoContent>
              <h3>Contact</h3>
              <p>+91 98765 43210<br />
              +91 11 2345 6789</p>
            </InfoContent>
          </InfoItem>
          
          <InfoItem>
            <Mail size={24} />
            <InfoContent>
              <h3>Email</h3>
              <p>info@ayursutra.com<br />
              support@ayursutra.com</p>
            </InfoContent>
          </InfoItem>
        </ModalBody>
      </ModalContent>
    </ModalOverlay>
  );
};

export default InfoModal;
