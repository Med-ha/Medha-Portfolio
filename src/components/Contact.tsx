import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import TextField from '@mui/material/TextField';

function Contact() {

  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');

  const [nameError, setNameError] = useState<boolean>(false);
  const [emailError, setEmailError] = useState<boolean>(false);
  const [messageError, setMessageError] = useState<boolean>(false);

  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;

    const senderName = name.trim();
    const senderEmail = email.trim();
    const senderMessage = message.trim();
    const invalidEmail = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail);
    setNameError(!senderName);
    setEmailError(invalidEmail);
    setMessageError(!senderMessage);
    setStatus('idle');
    setFeedback('');
    if (!senderName || invalidEmail || !senderMessage) return;

    const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID;
    const templateId = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;
    if (!serviceId || !templateId || !publicKey) {
      setStatus('error');
      setFeedback('The contact form is temporarily unavailable. Please connect with me on LinkedIn.');
      return;
    }

    setStatus('sending');
    try {
      await emailjs.send(serviceId, templateId, {
        name: senderName,
        email: senderEmail,
        message: senderMessage
      }, publicKey);
      setName('');
      setEmail('');
      setMessage('');
      setStatus('success');
      setFeedback('Thanks for reaching out! Your message was sent.');
    } catch {
      setStatus('error');
      setFeedback('Your message could not be sent. Please try again or connect with me on LinkedIn.');
    }
  };

  return (
    <div id="contact">
      <div className="items-container">
        <div className="contact_wrapper">
          <h1>Let’s connect</h1>
          <p>Reach out about robotics, engineering opportunities or collaborations.</p>

          <Box
            component="form"
            onSubmit={sendEmail}
            noValidate
            autoComplete="off"
            className='contact-form'
          >
            <div className='form-flex'>
              <TextField
                required
                disabled={status === 'sending'}
                label="Your Name"
                placeholder="What's your name?"
                value={name}
                onChange={(e) => setName(e.target.value)}
                error={nameError}
                helperText={nameError ? "Please enter your name" : ""}
                InputProps={{
                  style: { color: 'black', backgroundColor: 'white' }
                }}
                InputLabelProps={{
                  style: { color: '#5000ca' }
                }}
              />
              <TextField
                required
                disabled={status === 'sending'}
                label="Email"
                type="email"
                placeholder="How can I reach you?"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={emailError}
                helperText={emailError ? "Please enter a valid email address" : ""}
                InputProps={{
                  style: { color: 'black', backgroundColor: 'white' }
                }}
                InputLabelProps={{
                  style: { color: '#5000ca' }
                }}
              />
            </div>
            <TextField
              required
                disabled={status === 'sending'}
              label="Message"
              placeholder="Send me any inquiries or questions"
              multiline
              rows={10}
              className="body-form"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              error={messageError}
              helperText={messageError ? "Please enter the message" : ""}
              InputProps={{
                style: { color: 'black', backgroundColor: 'white' }
              }}
              InputLabelProps={{
                style: { color: '#5000ca' }
              }}
            />
            <div className="contact-submit-row">
              {feedback && <p className={'contact-feedback ' + (status === 'error' ? 'error' : 'success')} role={status === 'error' ? 'alert' : 'status'}>{feedback}{status === 'error' && <> <a href="https://www.linkedin.com/in/medha-patil/" target="_blank" rel="noreferrer">LinkedIn</a></>}</p>}
              <Button type="submit" variant="contained" endIcon={<SendIcon />} disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send'}
              </Button>
            </div>
          </Box>
        </div>
      </div>
    </div>
  );
}

export default Contact;
