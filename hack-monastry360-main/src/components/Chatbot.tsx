import React, { useState, useRef, useEffect } from "react";
import { MessageCircle } from "lucide-react";
import "./Chatbot.css";

const Chatbot = () => {
    const [open, setOpen] = useState(false);
    type Message = { text: string; sender: string; isHtml?: boolean };
    const [messages, setMessages] = useState<Message[]>([
        { text: "Hi! Ask about a monastery or Sikkim's heritage.", sender: "bot" },
    ]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const chatRef = useRef(null);
    const [history, setHistory] = useState([]);

    useEffect(() => {
        if (chatRef.current) {
            chatRef.current.scrollTop = chatRef.current.scrollHeight;
        }
    }, [messages, open]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;
        const question = input.trim();
        setMessages((msgs) => [...msgs, { text: question, sender: "user" }]);
        setInput("");
        setLoading(true);
        const thinkingMsg = { text: "<div class='thinking'><span></span><span></span><span></span></div>", sender: "bot", isHtml: true };
        setMessages((msgs) => [...msgs, thinkingMsg]);
        try {
            const res = await fetch("http://localhost:3000/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ question, history }),
            });
            let data;
            try {
                data = await res.json();
            } catch (jsonErr) {
                console.error("Failed to parse JSON response:", jsonErr);
                throw new Error("Invalid server response");
            }
            if (!res.ok || !data || typeof data.answer !== "string") {
                throw new Error("Invalid response from server");
            }
            setMessages((msgs) => [
                ...msgs.slice(0, -1),
                { text: data.answer, sender: "bot", isHtml: true },
            ]);
            setHistory((h) => [
                ...h,
                { role: "user", parts: [{ text: question }] },
                { role: "model", parts: [{ text: data.answer }] },
            ]);
        } catch (err) {
            console.error("Chatbot error:", err);
            setMessages((msgs) => [
                ...msgs.slice(0, -1),
                { text: "Sorry, something went wrong. Please try again.", sender: "bot" },
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <button
                className="chatbot-fab"
                onClick={() => setOpen((o) => !o)}
                aria-label="Open chat"
            >
                <MessageCircle size={32} />
            </button>
            {open && (
                <div className="chatbot-modal">
                    <div className="chatbot-header">
                        <span className="chatbot-logo">M</span>
                        <div>
                            <h1>Monastery360 AI Guide</h1>
                            <p>Your guide to Sikkim's sacred heritage</p>
                        </div>
                        <button className="chatbot-close" onClick={() => setOpen(false)}>&times;</button>
                    </div>
                    <div className="chatbot-messages" ref={chatRef}>
                        {messages.map((msg, i) => (
                            msg.isHtml ? (
                                <div
                                    key={i}
                                    className={`chatbot-message ${msg.sender}`}
                                    dangerouslySetInnerHTML={{ __html: msg.text }}
                                />
                            ) : (
                                <div
                                    key={i}
                                    className={`chatbot-message ${msg.sender}`}
                                >
                                    {msg.text}
                                </div>
                            )
                        ))}
                    </div>
                    <form className="chatbot-form" onSubmit={handleSend}>
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask about a monastery..."
                            disabled={loading}
                            autoFocus
                        />
                        <button type="submit" disabled={loading || !input.trim()}>
                            Send
                        </button>
                    </form>
                </div>
            )}
        </>
    );
};

export default Chatbot;
