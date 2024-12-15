import React, { useEffect, useState, useRef, useCallback } from 'react';
import { Stomp } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import "../styles/Chat.css";
import Cookies from 'js-cookie';
import ChatModal from './ChatModal';
import AddUserModal from './AddUserModal'; // Новый компонент для добавления пользователя

let stompClient = null;

const Chat = () => {
    const [privateChats, setPrivateChats] = useState(new Map());
    const [tab, setTab] = useState("");
    const [searchTerm, setSearchTerm] = useState('');
    const [userData, setUserData] = useState({
        userLogin: Cookies.get('userLogin') || '',
        connected: false,
        message: ''
    });

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newChatName, setNewChatName] = useState("");
    const [newChatUsers, setNewChatUsers] = useState("");
    const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false); // Модальное окно для добавления пользователя
    const [newUserLogin, setNewUserLogin] = useState(""); // Логин нового пользователя

    const toggleModal = () => {
        setIsModalOpen((prev) => !prev);
    };

    const toggleAddUserModal = () => {
        setIsAddUserModalOpen((prev) => !prev);
    };

    const handleNewChatNameChange = (e) => setNewChatName(e.target.value);
    const handleNewChatUsersChange = (e) => setNewChatUsers(e.target.value);

    const handleNewUserLoginChange = (e) => setNewUserLogin(e.target.value);

    const createChat = () => {
        if (newChatName && newChatUsers) {
            const usersList = newChatUsers.split(',').map(user => user.trim());

            const newChat = { chatName: newChatName, users: usersList, messages: [] };

            // Отправка данных на сервер
            stompClient.send('/app/create-chat', {}, JSON.stringify({
                chatName: newChatName,
                users: usersList
            }));

            // Обновление состояния для отображения чатов в UI
            setPrivateChats((prevChats) => {
                const updatedChats = new Map(prevChats);
                updatedChats.set(newChatName, newChat.messages);
                return updatedChats;
            });

            setIsModalOpen(false);
        }
    };

    const addUserToChat = (userLogin) => {
        if (userLogin) {
            // Добавление пользователя в чат на сервере
            stompClient.send('/app/add-to-chat', {}, JSON.stringify({
                chatName: tab,
                userLogin: userLogin
            }));

            // Обновление состояния чатов
            setPrivateChats((prevChats) => {
                const updatedChats = new Map(prevChats);
                if (updatedChats.has(tab)) {
                    updatedChats.get(tab).push({ senderLogin: 'System', message: `${userLogin} has joined the chat.` });
                }
                return updatedChats;
            });

            setIsAddUserModalOpen(false);
        }
    };

    const messagesEndRef = useRef(null);

    useEffect(() => {
        if (userData.userLogin) {
            connect();
        } else {
            alert("User is not logged in. Please log in first.");
        }

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setTab("");
                setUserData((prev) => ({ ...prev, message: "" }));
            }
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [userData.userLogin]);

    const connect = useCallback(() => {
        const socket = new SockJS('http://localhost:8080/ws');
        stompClient = Stomp.over(socket);
        stompClient.connect({}, onConnected, onError);
    }, []);

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    const onConnected = () => {
        setUserData((prev) => ({ ...prev, connected: true }));
        stompClient.subscribe(`/user/${userData.userLogin}/queue/chats`, onChatsReceived);
        stompClient.subscribe('/chat/public', (payload) => {
            const message = JSON.parse(payload.body);
            onMessageReceived(message);
        });
        stompClient.subscribe(`/user/${userData.userLogin}/queue/messages`, onChatMessagesReceived);
        fetchUserChats();
    };

    const fetchUserChats = () => {
        if (stompClient) {
            stompClient.send('/app/user-chats', {}, JSON.stringify({}));
        }
    };

    const onChatsReceived = (payload) => {
        const chats = JSON.parse(payload.body);
        handleChats(chats);
    };

    const handleChats = (chats) => {
        setPrivateChats((prevChats) => {
            const updatedChats = new Map(prevChats);
            chats.forEach((chat) => {
                if (!updatedChats.has(chat.chatName)) {
                    updatedChats.set(chat.chatName, []);
                }
            });
            return updatedChats;
        });
        if (chats.length > 0) {
            setTab((prevTab) => (prevTab === "CHAT" ? chats[0].chatName : prevTab));
        }
    };

    const onError = (err) => {
        console.error("WebSocket error:", err);
    };

    const handleMessageChange = (e) => {
        setUserData((prev) => ({ ...prev, message: e.target.value }));
    };

    const sendPublicMessage = () => {
        if (stompClient && userData.message.trim()) {
            const chatMessage = {
                senderLogin: userData.userLogin,
                message: userData.message,
                receiverChat: tab,
            };
            stompClient.send('/app/message', {}, JSON.stringify(chatMessage));
            setUserData((prevState) => ({ ...prevState, message: "" }));
        }
    };

    const isSendDisabled = !userData.message.trim() || !tab;

    const handleKeyPress = (e) => {
        if (e.key === "Enter") {
            sendPublicMessage();
        }
    };

    const onMessageReceived = (message) => {
        message.dateTime = new Date(message.dateTime);
        setPrivateChats((prevChats) => {
            const updatedChats = new Map(prevChats);
            if (updatedChats.has(message.receiverChat)) {
                updatedChats.get(message.receiverChat).push(message);
            } else {
                updatedChats.set(message.receiverChat, [message]);
            }
            return updatedChats;
        });
        scrollToBottom();
    };

    const handleTabChange = (chatName) => {
        console.log("ok lets go", chatName)
        setTab(chatName);
        setPrivateChats((prevChats) => {
            const updatedChats = new Map(prevChats);
            if (updatedChats.has(chatName)) {
                updatedChats.set(chatName, []);
            }
            return updatedChats;
        });
        fetchMessagesForChat(chatName);
    };

    const fetchMessagesForChat = (chatName) => {
        if (stompClient) {
            stompClient.send('/app/chat-messages', {}, chatName);
        }
    };

    const formatTime = (dateTime) => {
        const date = new Date(dateTime);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const scrollToBottom = () => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    };

    useEffect(() => {
        scrollToBottom();
    }, [privateChats, tab]);

    const onChatMessagesReceived = (payload) => {
        const messages = JSON.parse(payload.body);
        if (Array.isArray(messages)) {
            messages.forEach((message) => {
                onMessageReceived(message);
            });
        } else {
            console.error('Messages is not an array or is undefined:', messages);
        }
    };

    const filterChats = (searchTerm) => {
        return Array.from(privateChats.keys()).filter((chatName) =>
            chatName.toLowerCase().includes(searchTerm.toLowerCase())
        );
    };

    const filteredChats = filterChats(searchTerm);

    return (
        <div className="container">
            {userData.connected ? (
                <div className="chat-box">

                    {/* Список пользователей с поиском */}
                    <div className="member-list">
                        <div className="search-container">
                            <input
                                type="text"
                                className="search-input"
                                placeholder="Search chats..."
                                value={searchTerm}
                                onChange={handleSearchChange}
                            />
                        </div>

                        <ul>
                            {filteredChats.map((chatName, index) => (
                                <li
                                    key={index}
                                    onClick={() => handleTabChange(chatName)}
                                    className={`member ${tab === chatName ? "active" : ""}`}
                                >
                                    {chatName}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Кнопка для создания чатов */}
                    <div className="create-chat-container">
                        <button className="create-chat-button" onClick={toggleModal}>
                            +
                        </button>
                    </div>

                    {/* Кнопка для добавления пользователя */}
                    <div className="add-user-container">
                        <button
                            className="add-user-button"
                            onClick={toggleAddUserModal}
                            disabled={!tab} // Деактивируем кнопку, если чат не выбран
                        >
                            Add User
                        </button>
                    </div>



                    {/* Модал для создания чатов */}
                    <ChatModal
                        isOpen={isModalOpen}
                        newChatName={newChatName}
                        newChatUsers={newChatUsers}
                        onClose={toggleModal}
                        onChatNameChange={handleNewChatNameChange}
                        onChatUsersChange={handleNewChatUsersChange}
                        onCreate={createChat}
                    />

                    {/* Модал для добавления пользователя */}
                    <AddUserModal
                        isOpen={isAddUserModalOpen}
                        newUserLogin={newUserLogin}
                        onClose={toggleAddUserModal}
                        onUserLoginChange={handleNewUserLoginChange}
                        onAddUser={addUserToChat}
                    />

                    {/* Основной контент чата */}
                    <div className="chat-content">
                        <ul className="chat-messages">
                            {[...(privateChats.get(tab) || [])].map((chat, index, messages) => {
                                const currentDate = new Date(chat.dateTime).toLocaleDateString();
                                const previousDate = index > 0 ? new Date(messages[index - 1].dateTime).toLocaleDateString() : null;

                                return (
                                    <React.Fragment key={index}>
                                        {currentDate !== previousDate && (
                                            <div className="message-date">{currentDate}</div>
                                        )}
                                        <li
                                            className={`message ${chat.senderLogin === userData.userLogin ? "self" : ""}`}
                                        >
                                            <div className="message-data">
                                                <div className="sender-name">{chat.senderLogin}</div>
                                                <div className="message-text">{chat.message}</div>
                                                <div className="message-time">{formatTime(chat.dateTime)}</div>
                                            </div>
                                        </li>
                                    </React.Fragment>
                                );
                            })}
                            <div ref={messagesEndRef} />
                        </ul>

                        {/* Поле ввода сообщения */}
                        <div className="send-message">
                            <input
                                type="text"
                                className="input-message"
                                placeholder="Enter your message"
                                value={userData.message}
                                onChange={handleMessageChange}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" && !isSendDisabled) {
                                        sendPublicMessage();
                                    }
                                }}
                            />
                            <button
                                type="button"
                                className="send-button"
                                onClick={sendPublicMessage}
                                disabled={isSendDisabled}
                            >
                                Send
                            </button>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="register">
                    <p>Connecting to chat...</p>
                </div>
            )}
        </div>
    );
};

export default Chat;
