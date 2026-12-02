import { MessageCircle } from "lucide-react";

const SendMessage = () => (
  <button
    type="button"
    aria-label="Send a message"
    title="Send a message"
    className="fixed bottom-6 right-6 z-40 flex size-14 items-center cursor-pointer justify-center rounded-full bg-green-600 text-white shadow-lg transition-colors hover:bg-green-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
  >
    <MessageCircle size={24} aria-hidden="true" />
  </button>
);

export default SendMessage;
