
const CustomButton = ({ label, onClick, className }) => {
  return (
    <button
      className={`bg-green-500 px-2 py-1 rounded-lg text-white font-semibold text-md h-8 min-w-16
      hover:bg-gray-800 ${className}
      `}
      onClick={onClick}
    >
      {label}
    </button>
  );
};

export default CustomButton;
