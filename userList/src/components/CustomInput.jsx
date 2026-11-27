const CustomInput = ({ label, value, onChange, className = "" }) => {
  return (
    <div className={`flex flex-col items-start gap-2 ${className}`}>
      <label className="text-sm font-medium">{label}</label>
      <input
        value={value}
        onChange={onChange}
        className="border px-2 py-1 rounded"
      />
    </div>
  );
};

export default CustomInput;
