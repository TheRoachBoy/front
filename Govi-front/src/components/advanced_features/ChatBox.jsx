import React, { useState, useEffect, useRef } from "react";
import { FiArrowLeft, FiSend } from "react-icons/fi";

export default function ChatBox() {
  const [selectedChat, setSelectedChat] = useState(null);
  const [newMessage, setNewMessage] = useState("");
  const [view, setView] = useState("list");
  const messagesContainerRef = useRef(null);

  const [conversations, setConversations] = useState([
    {
      id: 1,
      name: "Sathma",
      avatar: "/avatars/Piyumal.png",
      lastMessage: "The tomatoes are ready for harvest. When can you plan?",
      time: "2 mins ago",
      unread: 2,
      online: true,
      messages: [
        {
          id: 1,
          content: "Hello! I'm interested in your organic tomatoes.",
          time: "10:30 AM",
          isOwn: false,
        },
        {
          id: 2,
          content: "Yes, they are available! How much do you need?",
          time: "10:32 AM",
          isOwn: true,
        },
        {
          id: 3,
          content: "The tomatoes are ready for harvest. When can you plan?",
          time: "2 mins ago",
          isOwn: false,
        },
      ],
    },
    {
      id: 2,
      name: "Sahan",
      avatar: "/avatars/Danushka.png",
      lastMessage: "Thank you for the order! Will dispatch tomorrow morning.",
      time: "1 hour ago",
      unread: 0,
      online: false,
      messages: [
        { id: 4, content: "Thanks for the update!", time: "1:05 PM", isOwn: true },
        { id: 5, content: "You're welcome!", time: "1:10 PM", isOwn: false },
      ],
    },
    {
      id: 3,
      name: "Arno Dorian",
      avatar: "/avatars/Arno.jpg",
      lastMessage: "Do you need organic certification for the vegetables?",
      time: "3 hours ago",
      unread: 1,
      online: false,
      messages: [
        {
          id: 6,
          content: "Do you need organic certification for the vegetables?",
          time: "3 hours ago",
          isOwn: false,
        },
      ],
    },
    {
      id: 4,
      name: "Ezio Auditore da Firenze",
      avatar: "/avatars/Ezio.jpg",
      lastMessage: "Can I deliver the items by tomorrow morning?",
      time: "3 hours ago",
      unread: 1,
      online: true,
      messages: [
        {
          id: 7,
          content: "Can I deliver the items by tomorrow morning?",
          time: "3 hours ago",
          isOwn: false,
        },
      ],
    },
    {
      id: 5,
      name: "Albert Einstein",
      avatar: "/avatars/Albert.jpg",
      lastMessage: "Do you have more mangoes available?",
      time: "5 hours ago",
      unread: 0,
      online: false,
      messages: [
        {
          id: 8,
          content: "Do you have more mangoes available?",
          time: "5 hours ago",
          isOwn: false,
        },
      ],
    },
    {
      id: 6,
      name: "Edward Kenway",
      avatar: "/avatars/Kenway.jpg",
      lastMessage: "Hi! I'm new to GoviMart.",
      time: "1 day ago",
      unread: 0,
      online: false,
      messages: [
        {
          id: 9,
          content: "Hi! I'm new to GoviMart.",
          time: "1 day ago",
          isOwn: false,
        },
      ],
    },
  ]);

  const messages =
    selectedChat !== null ? conversations[selectedChat].messages : [];

  // ✅ Auto-scroll inside chat box only
  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTo({
        top: messagesContainerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  const handleSendMessage = () => {
    if (!newMessage.trim() || selectedChat === null) return;

    const newMsg = {
      id: Date.now(),
      content: newMessage,
      time: "Now",
      isOwn: true,
    };

    setConversations((prev) =>
      prev.map((conv, index) =>
        index === selectedChat
          ? {
              ...conv,
              messages: [...conv.messages, newMsg],
              lastMessage: newMsg.content,
              time: newMsg.time,
            }
          : conv
      )
    );
    setNewMessage("");
  };

  return (
    <div className="min-h-screen bg-gray-50 w-full px-4 md:px-0 pb-10 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <h1
          className={`text-3xl md:text-4xl font-semibold text-gray-800 mb-6 text-left ${
            view === "chat" ? "hidden md:block" : ""
          }`}
        >
          Messages
        </h1>

        {/* Layout */}
        <div className="flex flex-col md:flex-row gap-6 h-[calc(100dvh-120px)] md:h-[calc(100vh-180px)]">
          {/* LEFT PANEL */}
          <div
            className={`${
              view === "chat" ? "hidden md:flex" : "flex"
            } md:w-1/3 bg-white rounded-xl border border-gray-200 flex-col overflow-hidden h-full shadow-sm`}
          >
            <div className="p-4 border-b border-gray-200 bg-gray-50">
              <h2 className="font-semibold text-gray-700">Conversations</h2>
            </div>

            <div className="flex-1 overflow-y-auto">
              {conversations.map((conv, index) => (
                <div
                  key={conv.id}
                  onClick={() => {
                    setSelectedChat(index);
                    setView("chat");
                  }}
                  className={`flex items-center gap-3 p-4 cursor-pointer border-b border-gray-100 transition-all ${
                    selectedChat === index
                      ? "bg-green-50 border-l-4 border-green-600"
                      : "hover:bg-gray-50"
                  }`}
                >
                  <div className="relative w-11 h-11 rounded-full overflow-hidden flex-shrink-0 border border-gray-200">
                    <img
                      src={conv.avatar}
                      alt={conv.name}
                      className="w-full h-full object-cover"
                    />
                    {conv.online && (
                      <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center">
                      <h3 className="font-semibold text-gray-800 truncate">
                        {conv.name}
                      </h3>
                      {conv.unread > 0 && (
                        <span className="text-xs bg-red-500 text-white px-2 py-0.5 rounded-full">
                          {conv.unread}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 truncate">
                      {conv.lastMessage}
                    </p>
                    <p className="text-xs text-gray-400">{conv.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div
            className={`${
              view === "list" ? "hidden md:flex" : "flex"
            } flex-1 flex-col bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden h-full`}
          >
            {selectedChat !== null ? (
              <>
                {/* HEADER */}
                <div className="flex items-center gap-3 p-4 border-b border-gray-200 bg-gray-50">
                  <button
                    onClick={() => setView("list")}
                    className="md:hidden text-gray-600 hover:text-green-600"
                  >
                    <FiArrowLeft size={20} />
                  </button>
                  <img
                    src={conversations[selectedChat].avatar}
                    alt={conversations[selectedChat].name}
                    className="w-10 h-10 rounded-full object-cover border border-gray-200"
                  />
                  <div>
                    <h2 className="font-semibold text-gray-800">
                      {conversations[selectedChat].name}
                    </h2>
                    <p className="text-sm text-gray-500">
                      {conversations[selectedChat].online
                        ? "Online"
                        : "Offline"}
                    </p>
                  </div>
                </div>

                {/* MESSAGES */}
                <div
                  ref={messagesContainerRef}
                  className="flex-1 overflow-y-auto p-6 space-y-4 bg-white"
                >
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${
                        msg.isOwn ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-sm px-4 py-2 rounded-2xl break-words whitespace-pre-wrap ${
                          msg.isOwn
                            ? "bg-green-600 text-white rounded-br-none"
                            : "bg-gray-100 text-gray-800 rounded-bl-none"
                        }`}
                      >
                        <p className="text-sm">{msg.content}</p>
                        <p
                          className={`text-xs mt-1 ${
                            msg.isOwn ? "text-green-100" : "text-gray-500"
                          }`}
                        >
                          {msg.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* INPUT */}
                <div className="border-t border-gray-200 bg-gray-50 p-3 flex items-center gap-3 sticky bottom-0">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                    placeholder="Type your message..."
                    className="flex-1 px-4 py-2 bg-white border border-gray-300 rounded-full focus:outline-none focus:border-green-500"
                  />
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      handleSendMessage();
                    }}
                    className="bg-green-600 text-white p-2 rounded-full hover:bg-green-700 transition"
                  >
                    <FiSend size={18} />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-gray-400 text-center">
                Select a conversation to start chatting 💬
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
