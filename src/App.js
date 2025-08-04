import { createElement } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ContactProvider } from './context/ContactContext.js';
import Contact from './views/Contact.js';
import AddContact from './views/AddContact.js';
import './App.css';

function App() {
  return createElement(ContactProvider, null,
    createElement(Router, null,
      createElement('div', { className: 'app' },
        createElement(Routes, null, [
          createElement(Route, { 
            key: 'home',
            path: '/', 
            element: createElement(Contact) 
          }),
          createElement(Route, { 
            key: 'add',
            path: '/add-contact', 
            element: createElement(AddContact) 
          }),
          createElement(Route, { 
            key: 'edit',
            path: '/add-contact/:id', 
            element: createElement(AddContact) 
          })
        ])
      )
    )
  );
}

export default App;