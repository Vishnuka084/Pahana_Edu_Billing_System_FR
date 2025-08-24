import { useEffect } from "react";
import { RiCloseCircleFill } from "react-icons/ri";
import {
  AiOutlineCheckCircle,
  AiOutlineInfoCircle,
  AiOutlineWarning,
  AiOutlineCloseCircle,
} from "react-icons/ai";

interface Props {
  open: boolean;
  onClose: () => void;
  type: string;
  message?: string;
}

function Alert(props: Props) {
  // Auto-close after 4 seconds
  useEffect(
    () => {
      if (props.open) {
        const timer = setTimeout(() => {
          props.onClose();
        }, 4000);
        return () => clearTimeout(timer);
      }
    },
    [props.open]
  );

  // Determine icon based on type
  const getIcon = () => {
    switch (props.type) {
      case "success":
        return <AiOutlineCheckCircle size={28} className="text-white" />;
      case "error":
      case "error_2":
        return <AiOutlineCloseCircle size={28} className="text-white" />;
      case "warring":
        return <AiOutlineWarning size={28} className="text-white" />;
      case "info":
        return <AiOutlineInfoCircle size={28} className="text-white" />;
      default:
        return null;
    }
  };

  // Background gradient based on type
  const bgColor = () => {
    switch (props.type) {
      case "success":
        return "from-green-500 to-green-600";
      case "error":
      case "error_2":
        return "from-red-500 to-red-600";
      case "warring":
        return "from-yellow-400 to-yellow-500";
      case "info":
        return "from-blue-500 to-blue-600";
      default:
        return "from-gray-500 to-gray-600";
    }
  };

  return (
    <section
      className={`fixed top-5 right-5 z-[100] w-[320px] max-w-full flex items-center gap-3 p-4 rounded-lg shadow-lg transform transition-all duration-300
        ${props.open
          ? "translate-x-0 opacity-100"
          : "translate-x-full opacity-0"}
        bg-gradient-to-r ${bgColor()}`}
    >
      {/* Icon */}
      <div className="flex-shrink-0">
        {getIcon()}
      </div>

      {/* Message */}
      <div className="flex-1 text-white font-Poppins">
        <p className="text-sm font-medium">
          {props.message}
        </p>
      </div>

      {/* Close button */}
      <div className="flex-shrink-0 cursor-pointer" onClick={props.onClose}>
        <RiCloseCircleFill
          className="hover:text-white text-white opacity-80 hover:opacity-100 transition-opacity"
          size={22}
        />
      </div>
    </section>
  );
}

export default Alert;
