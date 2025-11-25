import Navbar from "./comoponents/navbar";
import PrintUsers from "./comoponents/printUsers";
import Buttons from "./comoponents/buttons";
import { useState } from "react";

const App = () => {
  const [userdata, setUserdata] = useState([]);
  const [index, setIndex] = useState(1);
  let printUserdata = "Loading...";
  return (
    <div className="h-vh w-vw items-center relative">
      {/* Navbar */}
      <Navbar />

      {/* Cards Section */}

      <PrintUsers
        userdata={userdata}
        index={index}
        setUserdata={setUserdata}
        printUserdata={printUserdata}
      />

      <Buttons setIndex={setIndex} index={index} setUserdata={setUserdata} />
    </div>
  );
};

export default App;
