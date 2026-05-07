import { useContext } from "react";
import NameContext from "../context/NameContext";

function GrandChild() {
  const { name } = useContext(NameContext);

  return (
    <div>
      <h3>GrandChild Component</h3>

      <h2 style={{ color: "blue" }}>
        Name from Context: {name}
      </h2>
    </div>
  );
}

export default GrandChild;