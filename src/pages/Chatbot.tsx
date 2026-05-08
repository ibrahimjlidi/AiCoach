import { useState } from 'react';
import { Send, Sparkles } from 'lucide-react';

interface Message {
  id: number;
  type: 'user' | 'ai';
  content: string;
}

const suggestedPrompts = [
  'What career suits me?',
  'Analyze my CV',
  'What skills should I learn?',
  'Create a learning plan',
];

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      type: 'ai',
      content: "Hi! I'm your AI Career Coach. I'm here to help you navigate your career journey. Feel free to ask me anything about your skills, career paths, or learning recommendations!",
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = (text?: string) => {
    const messageText = text || inputValue.trim();
    if (!messageText) return;

    // Add user message
    const newUserMessage: Message = {
      id: messages.length + 1,
      type: 'user',
      content: messageText,
    };
    setMessages([...messages, newUserMessage]);
    setInputValue('');
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: messages.length + 2,
        type: 'ai',
        content: `That's a great question! Based on your profile and skills, I recommend focusing on TypeScript and system design. You're already strong in React, so deepening your backend knowledge will make you a valuable full-stack engineer. Would you like me to create a detailed learning roadmap for you?`,
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="p-8 h-full flex flex-col">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">AI Career Assistant</h1>
        <p className="text-gray-600 mt-1">Chat with your personal career coach</p>
      </div>

      <div className="flex-1 flex flex-col bg-white rounded-lg border border-gray-200 overflow-hidden">
        {/* Messages Container */}
        <div className="flex-1 overflow-auto p-6 space-y-4">
          {messages.length === 1 && (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <Sparkles className="mx-auto mb-4 text-indigo-500" size={40} />
                <p className="text-gray-600 mb-6">Ask me anything about your career!</p>
                <div className="grid grid-cols-2 gap-3">
                  {suggestedPrompts.map((prompt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(prompt)}
                      className="px-4 py-3 bg-indigo-50 text-indigo-700 rounded-lg hover:bg-indigo-100 transition-colors text-sm font-medium text-left"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-md px-4 py-3 rounded-lg ${
                  message.type === 'user'
                    ? 'bg-indigo-500 text-white rounded-bl-lg'
                    : 'bg-gray-100 text-gray-900 rounded-br-lg'
                }`}
              >
                <p className="text-sm">{message.content}</p>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gray-100 text-gray-900 px-4 py-3 rounded-lg rounded-br-lg">
                <div className="flex gap-2">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="border-t border-gray-200 p-4">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Ask me something..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              className="flex-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white"
            />
            <button
              onClick={() => handleSendMessage()}
              className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors flex items-center gap-2"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
