import { useEffect, useState } from "react";
import "./App.css";
import CustomButton from "./components/CustomButton";
import CustomInput from "./components/CustomInput";
import Card from "./components/Card";

function App() {
  const [value, setValue] = useState("");
  const [list, setList] = useState([]);
  const [emailValue, setEmailValue] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setList(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const Add = () => {
    if (!value.trim() || !emailValue.trim()) return; // require both
    setList([...list, { id: Date.now(), name: value, email: emailValue }]);
    setValue(""); // clear name
    setEmailValue(""); // clear email
  };

  const Remove = (id) => {
    setList(list.filter((u) => u.id !== id));
  };

  if (loading) return <p>Loading, Please Wait</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl mb-4">Users</h1>

      <div className="flex items-end gap-2 mb-6">
        <CustomInput
          label="Name"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <CustomInput
          label="Email"
          value={emailValue}
          onChange={(e) => setEmailValue(e.target.value)}
        />
        <CustomButton label="Add" onClick={Add} />
      </div>

      <ul className="flex flex-col gap-2">
        {list.map((user) => (
          <li
            key={user.id}
            className="border p-2 rounded bg-amber-300 flex items-center justify-between"
          >
            <span>
              {user.name} - {user.email}
            </span>
            <CustomButton
              label="Remove"
              onClick={() => Remove(user.id)}
              className={"bg-red-500"}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
