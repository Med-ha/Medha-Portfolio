import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import emailjs from '@emailjs/browser';
import Contact from './Contact';

jest.mock('@emailjs/browser', () => ({ __esModule: true, default: { send: jest.fn() } }));
const send = emailjs.send as jest.Mock;
const env = process.env;

beforeEach(() => {
  process.env = { ...env, REACT_APP_EMAILJS_SERVICE_ID:'test-service', REACT_APP_EMAILJS_TEMPLATE_ID:'test-template', REACT_APP_EMAILJS_PUBLIC_KEY:'test-public' };
  send.mockReset();
});
afterEach(() => { process.env = env; });

function fill(email='visitor@example.com') {
  fireEvent.change(screen.getByLabelText(/Your Name/), {target:{value:'Test Visitor'}});
  fireEvent.change(screen.getByLabelText(/Email/), {target:{value:email}});
  fireEvent.change(screen.getByLabelText(/Message/), {target:{value:'Hello!'}});
}

test('contact form sends through configured service without displaying a recipient', async () => {
  send.mockResolvedValue({status:200,text:'OK'});
  const {container}=render(<Contact/>);
  expect(container.querySelector('a[href^="mailto:"]')).toBeNull();
  fill();
  fireEvent.click(screen.getByRole('button',{name:'Send'}));
  await waitFor(()=>expect(screen.getByRole('status')).toHaveTextContent('Your message was sent.'));
  expect(send).toHaveBeenCalledWith('test-service','test-template',{name:'Test Visitor',email:'visitor@example.com',message:'Hello!'},'test-public');
  expect(screen.getByLabelText(/Message/)).toHaveValue('');
});

test('failed requests preserve the message and show a fallback', async () => {
  send.mockRejectedValue(new Error('unavailable'));
  render(<Contact/>);
  fill();
  fireEvent.click(screen.getByRole('button',{name:'Send'}));
  expect(await screen.findByRole('alert')).toHaveTextContent('Your message could not be sent');
  expect(screen.getByLabelText(/Message/)).toHaveValue('Hello!');
  expect(screen.getByRole('link',{name:'LinkedIn'})).toHaveAttribute('href','https://www.linkedin.com/in/medha-patil/');
});

test('rejects invalid email addresses and reports missing configuration', async () => {
  delete process.env.REACT_APP_EMAILJS_PUBLIC_KEY;
  render(<Contact/>);
  fill('invalid');
  fireEvent.click(screen.getByRole('button',{name:'Send'}));
  expect(screen.getByText('Please enter a valid email address')).toBeInTheDocument();
  fill();
  fireEvent.click(screen.getByRole('button',{name:'Send'}));
  expect(await screen.findByRole('alert')).toHaveTextContent('temporarily unavailable');
  expect(send).not.toHaveBeenCalled();
});
