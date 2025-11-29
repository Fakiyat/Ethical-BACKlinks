# EmailJS Setup Instructions for Contact Form

## Overview
The contact form in `src/components/contact/formSection.js` is configured to send emails via EmailJS. Follow these steps to complete the setup.

## 1. Create EmailJS Account
1. Go to [EmailJS.com](https://www.emailjs.com/) and create a free account
2. Verify your email address

## 2. Setup Email Service
1. In your EmailJS dashboard, click "Email Services"
2. Click "Add New Service"
3. Choose Gmail (or your preferred email provider)
4. Connect your Gmail account and authorize EmailJS
5. Note down your **Service ID**

## 3. Create Email Template
1. Go to "Email Templates" in your dashboard
2. Click "Create New Template"
3. Use this template structure:

```
Subject: New Contact Form Submission from {{from_name}}

Hello {{to_name}},

You have received a new contact form submission from your website:

Name: {{from_name}}
Email: {{from_email}}
Company: {{company}}
Website: {{website}}
Service Needed: {{service}}
Monthly Budget: {{budget}}
Newsletter Subscription: {{newsletter}}

Message:
{{message}}

Reply directly to this email to respond to {{from_name}}.

Best regards,
EthicalBacklinks Contact Form
```

4. Save the template and note down your **Template ID**

## 4. Get Public Key
1. Go to "Account" → "General" in your EmailJS dashboard
2. Copy your **Public Key**

## 5. Update the Code
In `src/components/contact/formSection.js`, replace these placeholders with your actual credentials:

```javascript
const SERVICE_ID = 'your_service_id'; // Replace with your Service ID
const TEMPLATE_ID = 'your_template_id'; // Replace with your Template ID  
const PUBLIC_KEY = 'your_public_key'; // Replace with your Public Key
```

## 6. Template Variables Used
The form sends these variables to your email template:

- `{{to_name}}` - Recipient name (EthicalBacklinks Team)
- `{{from_name}}` - Sender's name from the form
- `{{from_email}}` - Sender's email address
- `{{company}}` - Company name
- `{{website}}` - Website URL
- `{{service}}` - Selected service type
- `{{budget}}` - Selected budget range
- `{{message}}` - Custom message from user
- `{{newsletter}}` - Newsletter subscription preference
- `{{reply_to}}` - Email address for replies

## 7. Test the Form
1. Fill out the contact form on your website
2. Check your email inbox for the submission
3. Verify all fields are displaying correctly

## Troubleshooting
- **Emails not sending**: Check your EmailJS credentials and service status
- **Template errors**: Ensure all variables in your template match the ones being sent
- **Gmail blocking**: Check your Gmail security settings and authorize EmailJS
- **Console errors**: Open browser dev tools to see detailed error messages

## Security Notes
- EmailJS public key is safe to expose in frontend code
- All form data is sent directly to EmailJS servers
- No sensitive data is stored in your frontend application
- EmailJS handles all email delivery and security