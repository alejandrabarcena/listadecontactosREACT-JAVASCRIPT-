import { useState, createElement } from 'react';
import { Link } from 'react-router-dom';
import { useContacts } from '../context/ContactContext.js';
import ContactCard from '../components/ContactCard.js';

const Contact = () => {
  const { contacts, loading, error } = useContacts();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.phone.includes(searchTerm)
  );

  if (loading) {
    return createElement('div', { className: 'loading-container' }, [
      createElement('div', { 
        key: 'spinner',
        className: 'loading-spinner' 
      }),
      createElement('p', { key: 'text' }, 'Loading contacts...')
    ]);
  }

  if (error) {
    return createElement('div', { className: 'error-container' },
      createElement('p', { className: 'error-message' }, error)
    );
  }

  return createElement('div', { className: 'contact-view' }, [
    createElement('div', { 
      key: 'header',
      className: 'contact-header' 
    }, [
      createElement('h1', { key: 'title' }, 'My Contacts'),
      createElement(Link, {
        key: 'add-btn',
        to: '/add-contact',
        className: 'btn btn-primary'
      }, 'Add New Contact')
    ]),

    createElement('div', { 
      key: 'search',
      className: 'search-container' 
    },
      createElement('input', {
        type: 'text',
        placeholder: 'Search contacts...',
        value: searchTerm,
        onChange: (e) => setSearchTerm(e.target.value),
        className: 'search-input'
      })
    ),

    filteredContacts.length === 0 ? 
      createElement('div', { 
        key: 'empty',
        className: 'empty-state' 
      }, [
        createElement('div', { 
          key: 'icon',
          className: 'empty-icon' 
        }, '📋'),
        createElement('h3', { key: 'title' }, 
          searchTerm ? 'No contacts found' : 'No contacts yet'
        ),
        createElement('p', { key: 'description' },
          searchTerm 
            ? 'Try adjusting your search terms'
            : 'Start by adding your first contact'
        ),
        !searchTerm && createElement(Link, {
          key: 'add-first',
          to: '/add-contact',
          className: 'btn btn-primary'
        }, 'Add First Contact')
      ]) :
      createElement('div', { 
        key: 'grid',
        className: 'contacts-grid' 
      },
        filteredContacts.map(contact => 
          createElement(ContactCard, { 
            key: contact.id, 
            contact 
          })
        )
      ),

    createElement('div', { 
      key: 'stats',
      className: 'contact-stats' 
    },
      createElement('p', null, `${filteredContacts.length} of ${contacts.length} contacts`)
    )
  ]);
};

export default Contact;