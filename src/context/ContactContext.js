import { createContext, useContext, useReducer, useEffect } from 'react';
import { createElement } from 'react';

const ContactContext = createContext();

const contactReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_CONTACTS':
      return { ...state, contacts: action.payload, loading: false };
    case 'ADD_CONTACT':
      return { ...state, contacts: [...state.contacts, action.payload] };
    case 'UPDATE_CONTACT':
      return {
        ...state,
        contacts: state.contacts.map(contact =>
          contact.id === action.payload.id ? action.payload : contact
        )
      };
    case 'DELETE_CONTACT':
      return {
        ...state,
        contacts: state.contacts.filter(contact => contact.id !== action.payload)
      };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
};

const initialState = {
  contacts: [],
  loading: false,
  error: null
};

export const ContactProvider = ({ children }) => {
  const [state, dispatch] = useReducer(contactReducer, initialState);

  const API_BASE = 'https://playground.4geeks.com/contact';
  const AGENDA_SLUG = 'react-contact-app';

  // Initialize agenda
  const initializeAgenda = async () => {
    try {
      await fetch(`${API_BASE}/agendas/${AGENDA_SLUG}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      });
    } catch (error) {
      console.log('Agenda might already exist');
    }
  };

  // Get all contacts
  const getContacts = async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      await initializeAgenda();
      const response = await fetch(`${API_BASE}/agendas/${AGENDA_SLUG}/contacts`);
      
      if (response.ok) {
        const data = await response.json();
        dispatch({ type: 'SET_CONTACTS', payload: data.contacts || [] });
      } else {
        dispatch({ type: 'SET_CONTACTS', payload: [] });
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Error loading contacts' });
    }
  };

  // Create contact
  const createContact = async (contactData) => {
    try {
      const response = await fetch(`${API_BASE}/agendas/${AGENDA_SLUG}/contacts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(contactData)
      });

      if (response.ok) {
        const newContact = await response.json();
        dispatch({ type: 'ADD_CONTACT', payload: newContact });
        return true;
      }
      return false;
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Error creating contact' });
      return false;
    }
  };

  // Update contact
  const updateContact = async (id, contactData) => {
    try {
      const response = await fetch(`${API_BASE}/agendas/${AGENDA_SLUG}/contacts/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(contactData)
      });

      if (response.ok) {
        const updatedContact = await response.json();
        dispatch({ type: 'UPDATE_CONTACT', payload: updatedContact });
        return true;
      }
      return false;
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Error updating contact' });
      return false;
    }
  };

  // Delete contact
  const deleteContact = async (id) => {
    try {
      const response = await fetch(`${API_BASE}/agendas/${AGENDA_SLUG}/contacts/${id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        dispatch({ type: 'DELETE_CONTACT', payload: id });
        return true;
      }
      return false;
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Error deleting contact' });
      return false;
    }
  };

  // Load contacts on mount
  useEffect(() => {
    getContacts();
  }, []);

  const value = {
    ...state,
    getContacts,
    createContact,
    updateContact,
    deleteContact
  };

  return createElement(ContactContext.Provider, { value }, children);
};

export const useContacts = () => {
  const context = useContext(ContactContext);
  if (!context) {
    throw new Error('useContacts must be used within a ContactProvider');
  }
  return context;
};