import React from 'react';

const AddUserModal = ({ isOpen, onClose, newUserLogin, onUserLoginChange, onAddUser }) => {
    if (!isOpen) return null;

    return (
        <div className="modal">
            <div className="modal-content">
                <h3>Add User to Chat</h3>
                <input
                    type="text"
                    placeholder="Enter user login"
                    value={newUserLogin}
                    onChange={onUserLoginChange}
                />
                <button onClick={() => onAddUser(newUserLogin)}>Add</button>
                <button onClick={onClose}>Close</button>
            </div>
        </div>
    );
};

export default AddUserModal;
