export const departments = {
  en: [
    { id: 'cardiology', name: 'Cardiology', icon: '🫀' },
    { id: 'orthopedics', name: 'Orthopedics', icon: '🦴' },
    { id: 'ent', name: 'ENT', icon: '👂' },
    { id: 'emergency', name: 'Emergency', icon: '🚑' },
    { id: 'pediatrics', name: 'Pediatrics', icon: '👶' },
    { id: 'gynecology', name: 'Gynecology', icon: '👩‍⚕' },
    { id: 'neurology', name: 'Neurology', icon: '🧠' },
    { id: 'dermatology', name: 'Dermatology', icon: '🩺' }
  ],
  hi: [
    { id: 'cardiology', name: 'हृदयरोग विभाग', icon: '🫀' },
    { id: 'orthopedics', name: 'हड्डी रोग विभाग', icon: '🦴' },
    { id: 'ent', name: 'नाक कान गला विभाग', icon: '👂' },
    { id: 'emergency', name: 'आपातकालीन विभाग', icon: '🚑' },
    { id: 'pediatrics', name: 'बाल रोग विभाग', icon: '👶' },
    { id: 'gynecology', name: 'स्त्री रोग विभाग', icon: '👩‍⚕' },
    { id: 'neurology', name: 'न्यूरोलॉजी विभाग', icon: '🧠' },
    { id: 'dermatology', name: 'चर्म रोग विभाग', icon: '🩺' }
  ]
};

export const doctorsData = {
  cardiology: {
    en: [
      { name: 'Dr. Rajesh Kumar', room: '201A', timing: '9:00 AM - 2:00 PM', status: 'available' },
      { name: 'Dr. Priya Sharma', room: '201B', timing: '2:00 PM - 6:00 PM', status: 'available' },
      { name: 'Dr. Amit Singh', room: '201C', timing: '9:00 AM - 1:00 PM', status: 'leave' },
    ],
    hi: [
      { name: 'डॉ. राजेश कुमार', room: '201A', timing: '9:00 सुबह - 2:00 दोपहर', status: 'available' },
      { name: 'डॉ. प्रिया शर्मा', room: '201B', timing: '2:00 दोपहर - 6:00 शाम', status: 'available' },
      { name: 'डॉ. अमित सिंह', room: '201C', timing: '9:00 सुबह - 1:00 दोपहर', status: 'leave' },
    ],
  },
  orthopedics: {
    en: [
      { name: 'Dr. Suresh Patel', room: '105A', timing: '8:00 AM - 1:00 PM', status: 'available' },
      { name: 'Dr. Kavita Jain', room: '105B', timing: '1:00 PM - 5:00 PM', status: 'closed' },
      { name: 'Dr. Ravi Gupta', room: '105C', timing: '9:00 AM - 12:00 PM', status: 'available' },
    ],
    hi: [
      { name: 'डॉ. सुरेश पटेल', room: '105A', timing: '8:00 सुबह - 1:00 दोपहर', status: 'available' },
      { name: 'डॉ. कविता जैन', room: '105B', timing: '1:00 दोपहर - 5:00 शाम', status: 'closed' },
      { name: 'डॉ. रवि गुप्ता', room: '105C', timing: '9:00 सुबह - 12:00 दोपहर', status: 'available' },
    ],
  },
  ent: {
    en: [
      { name: 'Dr. Anil Verma', room: '301A', timing: '10:00 AM - 3:00 PM', status: 'available' },
      { name: 'Dr. Neha Gupta', room: '301B', timing: '3:00 PM - 7:00 PM', status: 'closed' },
    ],
    hi: [
      { name: 'डॉ. अनिल वर्मा', room: '301A', timing: '10:00 सुबह - 3:00 दोपहर', status: 'available' },
      { name: 'डॉ. नेहा गुप्ता', room: '301B', timing: '3:00 दोपहर - 7:00 शाम', status: 'closed' },
    ],
  },
  emergency: {
    en: [
      { name: 'Dr. Emergency Duty Officer', room: 'ER-1', timing: '24/7 Available', status: 'available' },
    ],
    hi: [
      { name: 'डॉ. आपातकालीन ड्यूटी ऑफिसर', room: 'ER-1', timing: '24/7 उपलब्ध', status: 'available' },
    ],
  },
  pediatrics: {
    en: [
      { name: 'Dr. Meena Rao', room: '401A', timing: '9:00 AM - 2:00 PM', status: 'available' },
      { name: 'Dr. Vikram Shah', room: '401B', timing: '2:00 PM - 6:00 PM', status: 'available' },
    ],
    hi: [
      { name: 'डॉ. मीना राव', room: '401A', timing: '9:00 सुबह - 2:00 दोपहर', status: 'available' },
      { name: 'डॉ. विक्रम शाह', room: '401B', timing: '2:00 दोपहर - 6:00 शाम', status: 'available' },
    ],
  },
  gynecology: {
    en: [
      { name: 'Dr. Sunita Mehra', room: '501A', timing: '10:00 AM - 3:00 PM', status: 'available' },
      { name: 'Dr. Anjali Desai', room: '501B', timing: '3:00 PM - 7:00 PM', status: 'closed' },
    ],
    hi: [
      { name: 'डॉ. सुनीता मेहरा', room: '501A', timing: '10:00 सुबह - 3:00 दोपहर', status: 'available' },
      { name: 'डॉ. अंजलि देसाई', room: '501B', timing: '3:00 दोपहर - 7:00 शाम', status: 'closed' },
    ],
  },
  neurology: {
    en: [
      { name: 'Dr. Sanjay Gupta', room: '601A', timing: '9:00 AM - 1:00 PM', status: 'available' },
      { name: 'Dr. Ritu Sharma', room: '601B', timing: '1:00 PM - 5:00 PM', status: 'leave' },
    ],
    hi: [
      { name: 'डॉ. संजय गुप्ता', room: '601A', timing: '9:00 सुबह - 1:00 दोपहर', status: 'available' },
      { name: 'डॉ. रितु शर्मा', room: '601B', timing: '1:00 दोपहर - 5:00 शाम', status: 'leave' },
    ],
  },
  dermatology: {
    en: [
      { name: 'Dr. Kiran Patel', room: '701A', timing: '10:00 AM - 2:00 PM', status: 'available' },
      { name: 'Dr. Pooja Vyas', room: '701B', timing: '2:00 PM - 6:00 PM', status: 'available' },
    ],
    hi: [
      { name: 'डॉ. किरण पटेल', room: '701A', timing: '10:00 सुबह - 2:00 दोपहर', status: 'available' },
      { name: 'डॉ. पूजा व्यास', room: '701B', timing: '2:00 दोपहर - 6:00 शाम', status: 'available' },
    ],
  }
};
export const emergencyContacts = {
  en: {
    title: 'Emergency Contacts',
    subtitle: 'For immediate assistance, please contact:',
    contacts: [
      { name: 'Local Emergency Services', number: '911' },
      { name: 'Poison Control Center', number: '1-800-222-1222' },  
    ]
    },
    hi: {
    title: 'आपातकालीन संपर्क',
    subtitle: 'तत्काल सहायता के लिए कृपया संपर्क करें:',
    contacts: [
      { name: 'स्थानीय आपातकालीन सेवाएं', number: '112' },
      { name: 'जहर नियंत्रण केंद्र', number: '1800-222-1222' },  
    ]
    }
};