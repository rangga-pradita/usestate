import React, {useState} from "react";

function App(){
  const [arr,setArr] = useState([1]);

  function handleClick(){
    setArr([...arr,1]);
  }

  return(
    <div>
      <p>Total Lenght Array {arr.length}</p>
      <button onClick={handleClick}>Tambah</button>
    </div>
  );
}

export default App;