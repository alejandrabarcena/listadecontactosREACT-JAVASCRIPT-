import { useState, createElement } from 'react';
import { useNavigate } from 'react-router-dom';
import { useContacts } from '../context/ContactContext.js';
import Modal from './Modal.js';

const ContactCard = ({ contact }) => {
  const navigate = useNavigate();
  const { deleteContact } = useContacts();
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleEdit = () => {
    navigate(`/add-contact/${contact.id}`);
  };

  const handleDelete = () => {
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    const success = await deleteContact(contact.id);
    if (success) {
      setShowDeleteModal(false);
    }
  };

  return createElement('div', null, [
    createElement('div', { 
      key: 'card',
      className: 'contact-card' 
    }, [
      createElement('div', { 
        key: 'avatar',
        className: 'contact-avatar' 
      }, 
        createElement('img', {
          src: `https://ui-avatars.com/api/?name=${contact.name}&background=3B82F6&color=fff&size=80`,
          alt: contact.name
        })
      ),
      
      createElement('div', { 
        key: 'info',
        className: 'contact-info' 
      }, [
        createElement('h3', { 
          key: 'name',
          className: 'contact-name' 
        }, contact.name),
        createElement('div', { 
          key: 'details',
          className: 'contact-details' 
        }, [
          createElement('div', { 
            key: 'email',
            className: 'contact-detail' 
          }, [
            createElement('span', { 
              key: 'email-icon',
              className: 'icon' 
            }, '📧'),
            createElement('span', { key: 'email-text' }, contact.email)
          ]),
          createElement('div', { 
            key: 'phone',
            className: 'contact-detail' 
          }, [
            createElement('span', { 
              key: 'phone-icon',
              className: 'icon' 
            }, '📱'),
            createElement('span', { key: 'phone-text' }, contact.phone)
          ]),
          createElement('div', { 
            key: 'address',
            className: 'contact-detail' 
          }, [
            createElement('span', { 
              key: 'address-icon',
              className: 'icon' 
            }, '📍'),
            createElement('span', { key: 'address-text' }, contact.address)
          ])
        ])
      ]),

      createElement('div', { 
        key: 'actions',
        className: 'contact-actions' 
      }, [
        createElement('button', {
          key: 'edit',
          className: 'btn btn-secondary',
          onClick: handleEdit,
          title: 'Edit contact'
        }, '✏️'),
        createElement('button', {
          key: 'delete',
          className: 'btn btn-danger',
          onClick: handleDelete,
          title: 'Delete contact'
        }, '🗑️')
      ])
    ]),

    showDeleteModal && createElement(Modal, {
      key: 'modal',
      isOpen: showDeleteModal,
      onClose: () => setShowDeleteModal(false),
      title: 'Delete Contact'
    }, 
      createElement('div', { className: 'modal-content' }, [
        createElement('p', { key: 'confirm-text' }, [
          'Are you sure you want to delete ',
          createElement('strong', { key: 'name' }, contact.name),
          '?'
        ]),
        createElement('p', { key: 'warning' }, 'This action cannot be undone.'),
        createElement('div', { 
          key: 'actions',
          className: 'modal-actions' 
        }, [
          createElement('button', {
            key: 'cancel',
            className: 'btn btn-secondary',
            onClick: () => setShowDeleteModal(false)
          }, 'Cancel'),
          createElement('button', {
            key: 'confirm',
            className: 'btn btn-danger',
            onClick: confirmDelete
          }, 'Delete')
        ])
      ])
    )
  ]);
};

export default ContactCard;