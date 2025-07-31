const express = require('express');
const router = express.Router();
const { 
  processMessage, 
  getDepartmentOptions, 
  getServicesOptions, 
  getFacilitiesOptions, 
  getEmergencyOptions, 
  getBillingOptions 
} = require('../data/chatbotData');

router.post('/', (req, res) => {
  const { message, isOption } = req.body;
  
  if (isOption) {
    let response = "";
    let options = null;
    
    switch (message) {
      case 'departments':
        response = "Here are the available departments. Click on any department to get more information:";
        options = getDepartmentOptions();
        break;
      case 'services':
        response = "Here are our available services. What would you like to know about?";
        options = getServicesOptions();
        break;
      case 'facilities':
        response = "Here are our facilities and amenities. What would you like to know about?";
        options = getFacilitiesOptions();
        break;
      case 'emergency':
        response = "Emergency services information. How can we help you?";
        options = getEmergencyOptions();
        break;
      case 'billing':
        response = "Billing and insurance information. What would you like to know?";
        options = getBillingOptions();
        break;
      case 'help':
        response = "For immediate assistance, please contact the Help Desk on Ground Floor or call our emergency number: 911. You can also visit the Reception for general inquiries.";
        break;
      case 'visiting_hours':
        response = "General visiting hours are 10 AM - 8 PM. ICU visiting hours are 11 AM - 12 PM and 5 PM - 6 PM. Special arrangements can be made for critical patients.";
        break;
      default:
        // For individual department/facility selections, use the existing processMessage
        const reply = processMessage(message);
        response = reply;
    }
    
    res.json({ response, options });
  } else {
    const reply = processMessage(message);
    res.json({ response: reply });
  }
});

module.exports = router;
