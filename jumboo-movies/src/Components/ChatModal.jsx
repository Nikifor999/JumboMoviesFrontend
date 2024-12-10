import React from "react";
import "../styles/ChatModal.css" // Создайте отдельный файл для стилей модального окна

const ChatModal = ({
    isOpen,
    newChatName,
    newChatUsers,
    onClose,
    onChatNameChange,
    onChatUsersChange,
    onCreate,
}) => {
    if (!isOpen) return null; // Если модальное окно закрыто, ничего не рендерим

    return (
        <div className="modal-overlay">
            <div className="modal">
                <h2>Create New Chat</h2>
                <input
                    type="text"
                    placeholder="Enter chat name"
                    value={newChatName}
                    onChange={onChatNameChange}
                />
                <input
                    type="text"
                    placeholder="Enter usernames (comma separated)"
                    value={newChatUsers}
                    onChange={onChatUsersChange}
                />
                <div className="modal-buttons">
                    <button onClick={onCreate}>Create</button>
                    <button onClick={onClose}>Cancel</button>
                </div>
            </div>
        </div>
    );
};

export default ChatModal;
