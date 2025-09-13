//shortcut -
// shift+tab use to format the text
//ctrl+f -use to change class to className  for jsx
//ctr+/ -use to comments single line code
//ctrlc+v -use to copy line and paste it to next line without select line
// Alt+uparrow/downarrow -use to take text up line down
import React from "react";
import { useState } from "react";

export default function TextFrom(props) {
  const [text, setText] = useState(" ");
  const uppercase = () => {
    let newText = text.toUpperCase();
    console.log("clicked" + text);
    setText(newText);
  };
  const lowercase = () => {
    let newText = text.toLowerCase();
    console.log("clicked" + text);
    setText(newText);
  };
  const handleonchnage = (event) => {
    console.log("button is handle change ");
    setText(event.target.value);
  };
  const cleartext = () => {
    setText("");
  };
  const copytext = () => {
    navigator.clipboard.writeText(text);
    setText(text);
  };
const handleextraspaces=()=>{
  let newText=text.split(/[ ]+/);
  setText(newText.join(""))
}
  return (
    <div>
      <h1>{props.heading}</h1>
      <div className="mb-3">
        <textarea
          className="form-control"
          id="mybox"
          cols="2"
          rows="10"
          value={text}
          onChange={handleonchnage}
        ></textarea>
      </div>
      <button className=" btn btn-primary mx-2" onClick={uppercase}>
        Convert to Uppercase
      </button>
      <button className=" btn btn-primary mx-2 " onClick={lowercase}>
        Convert to LowerCase
      </button>
      <button className=" btn btn-primary  mx-2" onClick={cleartext}>
        {" "}
        Clear
      </button>
      <button className=" btn btn-primary  mx-2" onClick={copytext}>
        Copy
      </button> 
      <button className=" btn btn-primary mx-2" onClick={handleextraspaces}>Clear Whitespaces</button>
      <div className="container">
        <h1>Summary</h1>
        <p> {text.split(" ").length} Words and {text.length} character</p>
        <p>{0.008 * text.split(" ").length} Minutes read</p>
       <h2>preview</h2>
       <p>{text}</p>
      </div>
    </div>
  );
}
