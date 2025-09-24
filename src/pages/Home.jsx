import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import AppContext from '../context/AppContext';
import { Calendar, MapPin, Search, ChevronDown, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin as MapPinIcon } from 'react-feather';

const HomeContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), 
              url('https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80') no-repeat center center/cover;
  color: white;
  display: flex;
  flex-direction: column;
`;


const HeroContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 2rem 5%;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
`;

const Title = styled.h1`
  font-size: 3.5rem;
  margin-bottom: 1.5rem;
  line-height: 1.2;
  max-width: 600px;
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  margin-bottom: 2.5rem;
  max-width: 600px;
  opacity: 0.9;
  line-height: 1.6;
`;

const SearchContainer = styled.div`
  background: white;
  border-radius: 8px;
  padding: 2rem;
  max-width: 900px;
  margin-top: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
`;

const SearchTitle = styled.h3`
  color: #333;
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
`;

const SearchForm = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr auto;
  gap: 1rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const SearchField = styled.div`
  position: relative;
  
  input, select {
    width: 100%;
    padding: 0.8rem 1rem 0.8rem 3rem;
    border: 1px solid #ddd;
    border-radius: 6px;
    font-size: 1rem;
    
    &:focus {
      outline: none;
      border-color: #4CAF50;
    }
  }
  
  svg {
    position: absolute;
    left: 1rem;
    top: 50%;
    transform: translateY(-50%);
    color: #666;
  }
`;

const SearchButton = styled.button`
  background: #4CAF50;
  color: white;
  border: none;
  padding: 0 2rem;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    background: #43a047;
  }
  
  @media (max-width: 768px) {
    width: 100%;
    padding: 1rem;
  }
`;

// Footer Styles
const Footer = styled.footer`
  background: #1a1a1a;
  color: #fff;
  padding: 4rem 5% 2rem;
  margin-top: auto;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const FooterSection = styled.div`
  h4 {
    color: #4CAF50;
    margin-bottom: 1.5rem;
    font-size: 1.2rem;
    position: relative;
    padding-bottom: 0.5rem;
    
    &::after {
      content: '';
      position: absolute;
      left: 0;
      bottom: 0;
      width: 50px;
      height: 2px;
      background: #4CAF50;
    }
  }
  
  p {
    margin: 0.8rem 0;
    color: #b3b3b3;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    
    svg {
      color: #4CAF50;
      width: 18px;
      height: 18px;
    }
  }
`;

const FooterLink = styled.a`
  display: block;
  color: #b3b3b3;
  margin-bottom: 0.8rem;
  text-decoration: none;
  transition: color 0.3s, padding-left 0.3s;
  
  &:hover {
    color: #4CAF50;
    padding-left: 5px;
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
  
  a {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    background: #333;
    color: white;
    border-radius: 50%;
    transition: all 0.3s;
    
    &:hover {
      background: #4CAF50;
      transform: translateY(-3px);
    }
  }
`;

const FooterBottom = styled.div`
  text-align: center;
  padding-top: 2rem;
  border-top: 1px solid #333;
  margin-top: 2rem;
  
  p {
    color: #b3b3b3;
    font-size: 0.9rem;
    margin: 0;
  }
`;

export default function Home() {
  const navigate = useNavigate();
  const { setShowLogin, setShowRegister } = useContext(AppContext) || {};

  return (
    <HomeContainer>
      <HeroContent>
        <Title>Welcome to <span style={{color: '#4CAF50'}}>AyurSutra</span></Title>
        <Subtitle>Your trusted partner in holistic healthcare and wellness through the ancient wisdom of Ayurveda. Discover personalized treatments and expert care for your well-being.</Subtitle>
      </HeroContent>
      
      <Footer>
        <FooterContent>
          <FooterSection>
            <h4>Quick Links</h4>
            <FooterLink href="#">Home</FooterLink>
            <FooterLink href="#">Doctors</FooterLink>
            <FooterLink href="#">Services</FooterLink>
            <FooterLink href="#">About Us</FooterLink>
            <FooterLink href="#">Contact</FooterLink>
          </FooterSection>
          
          <FooterSection>
            <h4>Our Services</h4>
            <FooterLink href="#">Panchakarma Therapy</FooterLink>
            <FooterLink href="#">Ayurvedic Consultation</FooterLink>
            <FooterLink href="#">Yoga & Meditation</FooterLink>
            <FooterLink href="#">Diet & Nutrition</FooterLink>
            <FooterLink href="#">Wellness Programs</FooterLink>
          </FooterSection>
          
          <FooterSection>
            <h4>Contact Info</h4>
            <p><MapPinIcon size={16} /> 123 Wellness Street, Healing City, 100001</p>
            <p><Phone size={16} /> +1 234 567 8900</p>
            <p><Mail size={16} /> info@ayursutra.com</p>
          </FooterSection>
          
          <FooterSection>
            <h4>Follow Us</h4>
            <p>Connect with us on social media for the latest updates and health tips.</p>
            <SocialLinks>
              <a href="#" aria-label="Facebook"><Facebook size={18} /></a>
              <a href="#" aria-label="Twitter"><Twitter size={18} /></a>
              <a href="#" aria-label="Instagram"><Instagram size={18} /></a>
              <a href="#" aria-label="LinkedIn"><Linkedin size={18} /></a>
            </SocialLinks>
          </FooterSection>
        </FooterContent>
        
        <FooterBottom>
          <p>© {new Date().getFullYear()} AyurSutra. All rights reserved.</p>
        </FooterBottom>
      </Footer>
    </HomeContainer>
  );
}
