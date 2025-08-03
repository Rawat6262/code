import React, { useState, useCallback, useEffect, useRef } from "react";
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

function App() {
  const [lenght, setlength] = useState(8);
  const [charallow, setchar] = useState(false);
  const [numallow, setnum] = useState(false);
  const [password, setpassword] = useState("");

  let Gentratepass = useCallback(() => {
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    let pass = "";
    if (numallow)
      str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz1234567890";
    if (charallow)
      str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz$&@+#*";
    if (charallow && numallow)
      str =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz1234567890+*&$#@";

    console.log(lenght);

    for (let i = 0; i < lenght; i++) {
      let ran = Math.floor(Math.random() * str.length);
      pass += str[ran];
    }
    setpassword(pass);
    pass = "";
  }, [lenght, charallow, numallow, setpassword]);

  let reff = useRef(null);

  let copytoclip = useCallback(() => {
    console.log(password);
    // window.navigator.clipboard.write(password);
    window.navigator.clipboard.writeText(password);
    reff.current?
  }, [password]);

  console.log(lenght);
  useEffect(() => {
    Gentratepass();
  }, [lenght, charallow, numallow, setpassword, Gentratepass]);

  return (
    <>
      <div className="flex flex-wrap w- h-full bg-black text-white text-center justify-center text-4xl pb-4">
        <h1 className="text-white text-3x1 outline-amber-800 outline-1 p-4 mt-4">
          Password genratoe
        </h1>
      </div>
      <div className="flex flex-wrap gap-1 text-center justify-center mt-5">
        <div className="flex flex-wrap w- h-full bg-gray text-white text-center justify-center text-xl outline-red-500">
          <input
            className="outline-2 outline-gray-700 ml-4"
            type="text"
            value={password}
            readOnly
            ref={reff}
          />
          <button className="rounded outline-2" onClick={copytoclip}>
            Copy
          </button>
          <input
            className="p-7 ml-7"
            type="checkbox"
            defaultChecked={charallow}
            onChange={() => setchar((pre) => !pre)}
          />
          <label className="text-3xl ">Speacial charactor</label>
          <input
            className="p-7 ml-7"
            type="checkbox"
            defaultChecked={numallow}
            onChange={() => setnum((pre) => !pre)}
          />
          <label className="text-3xl ">number</label>
          <input
            type="range"
            value={lenght}
            min={8}
            max={30}
            onChange={(e) => setlength(e.target.value)}
          />
          <label>{lenght}</label>
        </div>
      </div>
    </>
  );
}

export default App;
