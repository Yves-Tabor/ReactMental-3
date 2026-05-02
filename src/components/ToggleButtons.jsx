// We want to toggle the button color when you click on it 
// NB: the only clicked button is the one that changes.
import React, { useState } from 'react';

function ToggleButtons() {
// these are initialColors: ['gray','gray','gray','gray','gray']
 const initialColors = Array(5).fill('gray');  
 const [buttonColors, setButtonColors] = useState(initialColors);
 function handleClick(index){
  const colors = [...buttonColors];
  colors[index] = colors[index] === 'gray' ? 'blue' : 'gray';
  setButtonColors(colors);
 }
 return (
   <div>
     {buttonColors.map((color, index) => (
       <button
         key={index}
         style={{ backgroundColor: buttonColors[index], padding: '10px', margin: '5px', border: 'none' }}
         onClick={() => handleClick(index)}
       >
         Button {index + 1}
       </button>
     ))}
   </div>
	);
}

export default ToggleButtons;
