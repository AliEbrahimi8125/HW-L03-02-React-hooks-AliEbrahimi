
const Card = ({ children }) => {
  return (
    <div className="bg-white/65 backdrop-blur-md  min-h-36 rounded-xl p-4 flex flex-col items-center w-1/3">
      {children}
    </div>
  );
};

export default Card;
