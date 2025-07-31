const chatbotData = {
    // General responses
    default: "Sorry, I didn't get that. How can I help you?",
    greeting: "Hello! You can ask about departments, appointments, parking, visiting hours, and more.",
    
    // Department locations
    departments: {
      radiology: "Radiology is on 2nd Floor, near Reception. Operating hours: 8 AM - 6 PM.",
      lab: "The Lab is open 8 AM - 6 PM. It's on Floor 1, next to Diagnostics.",
      pharmacy: "Pharmacy is near the exit gate, Ground Floor. Open 7 AM - 9 PM.",
      emergency: "Emergency Department is on Ground Floor, near the main entrance. Available 24/7.",
      cardiology: "Cardiology is on 3rd Floor, East Wing. Dr. Rajesh Kumar and Dr. Priya Sharma are available today.",
      pediatrics: "Pediatrics is on 2nd Floor, West Wing."
    },
    
    // Services
    services: {
      appointment: "To book an appointment, please visit the Reception or type the doctor's name. For urgent cases, please visit the Emergency Department.",
      billing: "Billing department is on Ground Floor, near the main entrance.",
      insurance: "Insurance queries can be handled at the billing counter on Ground Floor.",
      visiting_hours: "General visiting hours are 10 AM - 8 PM. ICU visiting hours are 11 AM - 12 PM and 5 PM - 6 PM.",
      help: "For immediate assistance, please contact the Help Desk on Ground Floor or call our emergency number."
    },
    
    // Common questions
    questions: {
      parking: "Parking is available in the basement. First 2 hours are free.",
      wifi: "Free WiFi is available throughout the hospital. Network: Hospital_Guest, Password: Welcome2024",
      food: "Cafeteria is on Ground Floor, open 7 AM - 9 PM.",
      atm: "ATM is located near the main entrance on Ground Floor."
    }
  };

  // Function to get department options for the frontend
  const getDepartmentOptions = () => {
    return [
      { text: "🏥 Radiology", value: "radiology" },
      { text: "🔬 Laboratory", value: "lab" },
      { text: "💊 Pharmacy", value: "pharmacy" },
      { text: "🚨 Emergency", value: "emergency" },
      { text: "❤️ Cardiology", value: "cardiology" },
      { text: "👶 Pediatrics", value: "pediatrics" }
    ];
  };

  // Function to get services options
  const getServicesOptions = () => {
    return [
      { text: "📅 Book Appointment", value: "appointment" },
      { text: "💰 Billing Information", value: "billing" },
      { text: "🛡️ Insurance Queries", value: "insurance" },
      { text: "⏰ Visiting Hours", value: "visiting_hours" },
      { text: "❓ General Help", value: "help" }
    ];
  };

  // Function to get facilities options
  const getFacilitiesOptions = () => {
    return [
      { text: "🚗 Parking Information", value: "parking" },
      { text: "📶 WiFi Access", value: "wifi" },
      { text: "🍽️ Cafeteria", value: "food" },
      { text: "🏧 ATM Location", value: "atm" }
    ];
  };

  // Function to get emergency options
  const getEmergencyOptions = () => {
    return [
      { text: "🚨 Emergency Department", value: "emergency" },
      { text: "📞 Emergency Contact", value: "emergency_contact" },
      { text: "🏥 Urgent Care", value: "urgent_care" }
    ];
  };

  // Function to get billing options
  const getBillingOptions = () => {
    return [
      { text: "💰 Payment Methods", value: "payment_methods" },
      { text: "🛡️ Insurance Claims", value: "insurance_claims" },
      { text: "📋 Bill Inquiry", value: "bill_inquiry" },
      { text: "💳 Online Payment", value: "online_payment" }
    ];
  };
  
  // Function to process user message and return appropriate response
  const processMessage = (message) => {
    const msg = message.toLowerCase();
    
    // Check for greetings
    if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
      return chatbotData.greeting;
    }
    
    // Check departments
    for (const [dept, response] of Object.entries(chatbotData.departments)) {
      if (msg.includes(dept)) {
        return response;
      }
    }
    
    // Check services
    for (const [service, response] of Object.entries(chatbotData.services)) {
      if (msg.includes(service)) {
        return response;
      }
    }
    
    // Check common questions
    for (const [question, response] of Object.entries(chatbotData.questions)) {
      if (msg.includes(question)) {
        return response;
      }
    }
    
    // Check for appointment-related keywords
    if (msg.includes('book') || msg.includes('schedule') || msg.includes('appointment')) {
      return chatbotData.services.appointment;
    }
    
    // Check for location-related keywords
    if (msg.includes('where') || msg.includes('location') || msg.includes('floor')) {
      if (msg.includes('radiology')) return chatbotData.departments.radiology;
      if (msg.includes('lab') || msg.includes('laboratory')) return chatbotData.departments.lab;
      if (msg.includes('pharmacy')) return chatbotData.departments.pharmacy;
      if (msg.includes('emergency')) return chatbotData.departments.emergency;
      if (msg.includes('cardiology')) return chatbotData.departments.cardiology;
    }
    
    // Check for timing-related keywords
    if (msg.includes('time') || msg.includes('hours') || msg.includes('open')) {
      if (msg.includes('lab')) return chatbotData.departments.lab;
      if (msg.includes('visiting')) return chatbotData.services.visiting_hours;
      if (msg.includes('radiology')) return chatbotData.departments.radiology;
      if (msg.includes('pharmacy')) return chatbotData.departments.pharmacy;
    }
    
    // Check for help-related keywords
    if (msg.includes('help') || msg.includes('assistance') || msg.includes('support')) {
      return chatbotData.services.help;
    }
    
    return chatbotData.default;
  };
  
  module.exports = {
    chatbotData,
    processMessage,
    getDepartmentOptions,
    getServicesOptions,
    getFacilitiesOptions,
    getEmergencyOptions,
    getBillingOptions
  }; 