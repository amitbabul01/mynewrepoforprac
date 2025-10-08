import React, {useCallback, useEffect,useState} from "react";
import ReactDOM from "react-dom/client";

function PasswardGenerator(){

    const [passward ,setpassward] = useState("");
    const [length,setlength] = useState(5);
    const [numberchanged, setnumberchanged] = useState(false);
    const [charachterchanged, setcharachterchanged] = useState(false);
    const GeneratePassword=useCallback(()=>{
    let characters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (numberchanged) {
      characters += '0123456789';
    }
    if (charachterchanged===true) {
      characters += '!@#$%^&*()_+[]{}|;:,.<>?';
    }

    let generatedPassword = '';
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * characters.length);
      generatedPassword += characters.charAt(randomIndex);
    }
    setpassward(generatedPassword);
  }
);

  useEffect(()=>{
    GeneratePassword(); 
  },[length,numberchanged,charachterchanged]);

return(


    <>
    <h1>{passward}</h1> 

    <div className="second">
        <input type="range" min={5} max={50} value={length} onChange={(e)=>setlength(e.target.value)}></input>
        <label>length is {length}</label>

        <input type="checkbox" defaultChecked={numberchanged} onChange={()=>setnumberchanged(!numberchanged)} ></input>
        <label>Number</label>

        <input type="checkbox" defaultChecked={charachterchanged} onChange={()=>setcharachterchanged(!charachterchanged)}></input>
        <label>charachter</label>
    </div>
    </>
    
    
    
)



}

ReactDOM.createRoot(document.getElementById("root")).render(<PasswardGenerator/>);