import { useState, useEffect, createElement } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useContacts } from '../context/ContactContext.js';

const AddContact = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { contacts, createContact, updateContact } = useContacts();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });

  const isEditing = Boolean(id);

  useEffect(() => {
    if (isEditing && contacts.length > 0) {
      const contact = contacts.find(c => c.id === parseInt(id));
      if (contact) {
        setFormData({
          name: contact.name || '',
          email: contact.email || '',
          phone: contact.phone || '',
          address: contact.address || ''
        });
      }
    }
  }, [id, contacts, isEditing]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const success = isEditing 
      ? await updateContact(parseInt(id), formData)
      : await createContact(formData);

    if (success) {
      navigate('/');
    }
    setLoading(false);
  };

  const isFormValid = formData.name.trim() && formData.email.trim() && 
                     formData.phone.trim() && formData.address.trim();

  return createElement('div', { className: 'add-contact-view' }, [
    createElement('div', { 
      key: 'header',
      className: 'form-header' 
    }, [
      createElement(Link, {
        key: 'back',
        to: '/',
        className: 'back-link'
      }, '← Back to Contacts'),
      createElement('h1', { key: 'title' }, 
        isEditing ? 'Edit Contact' : 'Add New Contact'
      )
    ]),

    createElement('form', {
      key: 'form',
      onSubmit: handleSubmit,
      className: 'contact-form'
    }, [
      createElement('div', { 
        key: 'name-group',
        className: 'form-group' 
      }, [
        createElement('label', { 
          key: 'name-label',
          htmlFor: 'name' 
        }, 'Full Name *'),
        createElement('input', {
          key: 'name-input',
          type: 'text',
          id: 'name',
          name: 'name',
          value: formData.name,
          onChange: handleChange,
          placeholder: 'Enter full name',
          required: true
        })
      ]),

      createElement('div', { 
        key: 'email-group',
        className: 'form-group' 
      }, [
        createElement('label', { 
          key: 'email-label',
          htmlFor: 'email' 
        }, 'Email Address *'),
        createElement('input', {
          key: 'email-input',
          type: 'email',
          id: 'email',
          name: 'email',
          value: formData.email,
          onChange: handleChange,
          placeholder: 'Enter email address',
          required: true
        })
      ]),

      createElement('div', { 
        key: 'phone-group',
        className: 'form-group' 
      }, [
        createElement('label', { 
          key: 'phone-label',
          htmlFor: 'phone' 
        }, 'Phone Number *'),
        createElement('input', {
          key: 'phone-input',
          type: 'tel',
          id: 'phone',
          name: 'phone',
          value: formData.phone,
          onChange: handleChange,
          placeholder: 'Enter phone number',
          required: true
        })
      ]),

      createElement('div', { 
        key: 'address-group',
        className: 'form-group' 
      }, [
        createElement('label', { 
          key: 'address-label',
          htmlFor: 'address' 
        }, 'Address *'),
        createElement('textarea', {
          key: 'address-input',
          id: 'address',
          name: 'address',
          value: formData.address,
          onChange: handleChange,
          placeholder: 'Enter address',
          rows: 3,
          required: true
        })
      ]),

      createElement('div', { 
        key: 'actions',
        className: 'form-actions' 
      }, [
        createElement(Link, {
          key: 'cancel',
          to: '/',
          className: 'btn btn-secondary'
        }, 'Cancel'),
        createElement('button', {
          key: 'submit',
          type: 'submit',
          className: 'btn btn-primary',
          disabled: !isFormValid || loading
        }, loading ? 'Saving...' : (isEditing ? 'Update Contact' : 'Save Contact'))
      ])
    ])
  ]);
};

export default AddContact;