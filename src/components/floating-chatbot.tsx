"use client";

import { useState } from "react";
import { Bot, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Chatbot from "@/components/chatbot";
import { Card } from "@/components/ui/card";
import { AnimatePresence, motion } from "framer-motion";
import type { ChatMessage } from "@/types";

export default function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <AnimatePresence>
          {!isOpen && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Button
                size="icon"
                className="rounded-full w-16 h-16 shadow-lg"
                onClick={() => setIsOpen(true)}
                aria-label="Open chatbot"
              >
                <Bot className="h-14 w-14" />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/50"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              transition={{ duration: 0.3 }}
              className="fixed bottom-6 right-6 z-50 w-[calc(100vw-2rem)] max-w-md"
            >
              <Card className="h-[70vh] shadow-xl flex flex-col relative">
                <Chatbot messages={messages} setMessages={setMessages} setIsOpen={setIsOpen} />
              </Card>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
