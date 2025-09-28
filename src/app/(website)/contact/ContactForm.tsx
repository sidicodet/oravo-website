import { Select, Form, FormField, FormSubmitButton, TextArea, TextField } from '@umami/react-zen';
import { useState } from 'react';

const items = ['Less than 20', '20-49', '50-499', '500+'];

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const handleSubmit = async (data: any) => {
    await fetch('/api/contact', { method: 'POST', body: JSON.stringify(data) });
    setSent(true);
  };

  if (sent) {
    return (
      <div style={{ 
        textAlign: 'center', 
        padding: '3rem 1rem',
        background: 'var(--glass-bg)',
        border: '1px solid var(--glass-border)',
        borderRadius: '12px',
        boxShadow: 'var(--shadow-soft)'
      }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
        <h2 style={{ marginBottom: '1rem', fontSize: '1.5rem', fontWeight: '600' }}>
          Message Sent Successfully!
        </h2>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '1rem', margin: 0 }}>
          Thank you for reaching out. We'll get back to you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
        <FormField label="Full name" name="name" rules={{ required: 'Required' }}>
          <TextField placeholder="John Smith" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px' }} />
        </FormField>
        <FormField label="Work email" name="email" rules={{ required: 'Required' }}>
          <TextField placeholder="john@company.com" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px' }} />
        </FormField>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
        <FormField label="Title" name="title">
          <TextField placeholder="Software Engineer" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px' }} />
        </FormField>
        <FormField label="Company" name="company">
          <TextField placeholder="Company, Inc." style={{ width: '100%', padding: '0.75rem', borderRadius: '8px' }} />
        </FormField>
      </div>
      <FormField label="Company size" name="size" style={{ marginBottom: '1rem' }}>
        <Select placeholder="Select company size" items={items} style={{ width: '100%', padding: '0.75rem', borderRadius: '8px' }} />
      </FormField>
      <FormField
        label="Tell us about your use case"
        name="comment"
        rules={{ required: 'Required' }}
        style={{ marginBottom: '2rem' }}
      >
        <TextArea 
          placeholder="Describe your analytics needs, current challenges, or any specific questions you have..."
          style={{ 
            height: 120, 
            width: '100%', 
            padding: '0.75rem', 
            borderRadius: '8px',
            resize: 'vertical',
            minHeight: '120px'
          }} 
        />
      </FormField>
      <FormSubmitButton 
        variant="primary" 
        style={{ 
          width: '100%', 
          padding: '0.875rem 2rem', 
          fontSize: '1rem', 
          fontWeight: '600',
          borderRadius: '8px'
        }}
      >
        Send Message
      </FormSubmitButton>
    </Form>
  );
}
