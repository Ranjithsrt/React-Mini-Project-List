import "./App.css";
import { useState } from "react";

const PasswordGenerator = () => {
  const [length, setLength] = useState(8);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [password, setPassword] = useState("");

  const generatePassword = () => {
    let charset = " ";
    if (includeUppercase) {
      charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    }
    if (includeLowercase) {
      charset += "abcdefghijklmnopqrstuvwxyz";
    }
    if (includeNumbers) {
      charset += "0123456789";
    }
    if (includeSymbols) {
      charset += "!@#$%^&*()_+-=[]{}|;:,.<>?";
    }
    let newPassword = "";
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * charset.length);
      newPassword += charset[randomIndex];
    }
    setPassword(newPassword);
  };

  const copyPassword = () => {

    navigator.clipboard.writeText(password);
     alert("Password copied to clipboard");
  };
  return (
    <div className="password-generator">
      <h1>Strong Password Generator</h1>
      <div className="input-group">
        <label htmlFor="Num">Password Length :</label>
        <input
          type="number"
          name=""
          id="num"
          value={length}
          onChange={(e) => setLength(parseInt(e.target.value))}
        />
      </div>
      <div className="checkbox-group">
        <input
          type="checkbox"
          id="upper"
          checked={includeUppercase}
          onChange={(e) => setIncludeUppercase(e.target.checked)}
        />
        <label htmlFor="upper">Include Uppercase Letters</label>
      </div>
      <div className="checkbox-group">
        <input
          type="checkbox"
          id="lower"
          checked={includeLowercase}
          onChange={(e) => setIncludeLowercase(e.target.checked)}
        />
        <label htmlFor="lower">Include Lowercase Letters</label>
      </div>
      <div className="checkbox-group">
        <input
          type="checkbox"
          id="number"
          checked={includeNumbers}
          onChange={(e) => setIncludeNumbers(e.target.checked)}
        />
        <label htmlFor="number">Include Numbers</label>
      </div>
      <div className="checkbox-group">
        <input
          type="checkbox"
          id="symbol"
          checked={includeSymbols}
          onChange={(e) => setIncludeSymbols(e.target.checked)}
        />
        <label htmlFor="symbol">Include Symbols</label>
      </div>
      <button className="generate-button" onClick={generatePassword}>
        Generate Password
      </button>
      <div className="generated-password">
        <input type="text" readOnly value={password} />
        <button className="copy-button" onClick={copyPassword}>
          Copy
        </button>
      </div>
    </div>
  );
};

export default PasswordGenerator;


 
