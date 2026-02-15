import React from 'react'
import { createPortal } from 'react-dom'
import "./CustomModal.css"

function CustomModal({ open, onClose, children }) {
  const portalRoot = document.getElementById("portal-root")
  if (!open) return null
  return createPortal(
    <div className='modal-overlay' onClick={onClose}>
      <div className='custom-modal' onClick={(e) => e.stopPropagation()} >
        <p aria-label='close-button' onClick={onClose}>Close X</p>

        {children}
      </div>
    </div>,
    portalRoot
  )
}

export default CustomModal