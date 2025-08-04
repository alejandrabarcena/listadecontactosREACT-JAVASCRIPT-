import { useEffect, createElement } from 'react';

const Modal = ({ isOpen, onClose, title, children }) => {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createElement('div', {
    className: 'modal-overlay',
    onClick: onClose
  },
    createElement('div', {
      className: 'modal',
      onClick: (e) => e.stopPropagation()
    }, [
      createElement('div', {
        key: 'header',
        className: 'modal-header'
      }, [
        createElement('h2', { key: 'title' }, title),
        createElement('button', {
          key: 'close',
          className: 'modal-close',
          onClick: onClose
        }, '×')
      ]),
      children
    ])
  );
};

export default Modal;