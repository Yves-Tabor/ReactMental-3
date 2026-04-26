
import React, { useState } from 'react';

function ToggleButtons() {
// these are initialColors: ['gray','gray','gray','gray','gray']
 const initialColors = Array(5).fill('gray');  
 const [buttonColors, setButtonColors] = useState('gray');
 
 return (
   <div>
     {initialColors.map((color, index) => (
       <button
         key={index}
         style={{ backgroundColor: buttonColors, padding: '10px', margin: '5px', border: 'none' }}
         onClick={() => setButtonColors('blue')}
       >
         Button {index + 1}
       </button>
     ))}
   </div>
	);
}

export default ToggleButtons;