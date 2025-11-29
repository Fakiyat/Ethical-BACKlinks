# Lead Form Component Setup

This directory contains a popup lead form component that uses EmailJS to send form submissions to your Gmail.

## Components

1. **LeadForm.js** - Main popup form component with beautiful styling
2. **LeadFormTrigger.js** - Floating action button that triggers the form
3. **index.js** - Export file for easy imports

## Setup Instructions

### 1. EmailJS Configuration

1. Go to [EmailJS.com](https://www.emailjs.com/) and create a free account
2. Create a new service:
   - Choose Gmail as your email service
   - Connect your Gmail account
   - Note down your **Service ID**

3. Create an email template:
   - Go to Email Templates
   - Create a new template with these variables:
     ```
     Subject: New Lead from {{from_name}} - {{company}}
     
     Hello {{to_name}},
     
     You have received a new lead from your website:
     
     Name: {{from_name}}
     Email: {{from_email}}
     Company: {{company}}
     Website: {{website}}
     
     Message:
     {{message}}
     
     Best regards,
     EthicalBacklinks Lead Form
     ```
   - Note down your **Template ID**

4. Get your Public Key:
   - Go to Account → General
   - Copy your **Public Key**

### 2. Update Component Configuration

In `LeadForm.js`, replace the placeholders with your actual EmailJS credentials:

```javascript
// Replace these with your EmailJS credentials
const SERVICE_ID = 'your_service_id'; // Replace with your EmailJS service ID
const TEMPLATE_ID = 'your_template_id'; // Replace with your EmailJS template ID
const PUBLIC_KEY = 'your_public_key'; // Replace with your EmailJS public key
```

### 3. Usage

#### Option 1: Floating Trigger Button (Recommended)
Add this to your main layout or pages where you want the floating button to appear:

```javascript
import { LeadFormTrigger } from '../components/common/LeadForm';

function App() {
  return (
    <div>
      {/* Your page content */}
      
      {/* Floating trigger button */}
      <LeadFormTrigger 
        showAfterSeconds={30}      // Show after 30 seconds
        showNotification={true}    // Show red notification dot
        triggerOnScroll={true}     // Also trigger on scroll
        scrollPercentage={70}      // Show when user scrolls 70% of page
      />
    </div>
  );
}
```

#### Option 2: Manual Trigger
Use the form component directly with your own trigger:

```javascript
import React, { useState } from 'react';
import { LeadForm } from '../components/common/LeadForm';
import { Button } from '@mui/material';

function YourComponent() {
  const [formOpen, setFormOpen] = useState(false);

  return (
    <div>
      <Button onClick={() => setFormOpen(true)}>
        Contact Us
      </Button>
      
      <LeadForm 
        open={formOpen} 
        onClose={() => setFormOpen(false)} 
      />
    </div>
  );
}
```

## Features

- **Beautiful Design**: Glass-morphism design with animations matching your site
- **Smart Triggers**: Time-based and scroll-based triggers for better conversions
- **Form Validation**: Built-in validation for required fields
- **Success/Error Handling**: User-friendly feedback messages
- **Responsive**: Works perfectly on all devices
- **Loading States**: Shows loading spinner during form submission
- **EmailJS Integration**: Sends emails directly to your Gmail

## Customization

You can customize the trigger behavior by passing props to `LeadFormTrigger`:

- `showAfterSeconds` (default: 30) - Seconds to wait before showing the button
- `showNotification` (default: true) - Whether to show the red notification dot
- `triggerOnScroll` (default: true) - Whether to trigger on scroll percentage
- `scrollPercentage` (default: 70) - Percentage of page scroll to trigger

## Email Template Variables

The following variables are available in your EmailJS template:

- `{{to_name}}` - Recipient name (set in code)
- `{{from_name}}` - Form submitter's name
- `{{from_email}}` - Form submitter's email
- `{{company}}` - Company name
- `{{website}}` - Website URL
- `{{message}}` - Custom message
- `{{reply_to}}` - Reply-to email address

## Troubleshooting

1. **Emails not sending**: Check your EmailJS credentials and make sure your service is active
2. **Template errors**: Ensure all variables in your EmailJS template match the ones being sent
3. **Gmail blocking**: Make sure to authorize EmailJS in your Gmail security settings
4. **CORS errors**: EmailJS should work from any domain, but check their documentation if you encounter issues

## Security Notes

- EmailJS public key is safe to expose in frontend code
- All form data is sent directly to EmailJS servers
- No sensitive data is stored in your frontend application