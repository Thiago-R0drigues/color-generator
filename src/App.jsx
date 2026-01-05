  import { useState } from 'react';
  import './App.css';

  function App() {
    const [color, setColor] = useState('');
    const hex = ['a', 'b', 'c', 'd', 'e', 'f', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
    
    function generateHexColor(){
      
      let generatedColor = '#'
      let randomIndex;

      for (let i = 1; i < 7; i++) {
        randomIndex = Math.floor(Math.random() * hex.length);
        generatedColor += hex[randomIndex];  
      }
      setColor(generatedColor);
      document.body.style.backgroundColor = generatedColor;
    }

    function generateRgbColor() {
      const rn1 = Math.floor(Math.random() * 256);
      const rn2 = Math.floor(Math.random() * 256);
      const rn3 = Math.floor(Math.random() * 256);
      const generatedColor = `rgb(${rn1}, ${rn2}, ${rn3})`;
      setColor(generatedColor);
      document.body.style.backgroundColor = generatedColor;
    }

    return (
    <div className={`main rounded font-serif p-10 flex flex-col text-center justify-center bg-white relative mt-30 w-full border-2 b-black`}>
        <ul className='flex flex-col text-center justify-center'>
          <li><p className='text-4xl p-4'>COLOR GENERATOR</p></li>
          <li><button onClick={generateHexColor} className='border-2 border-white w-70 p-5 m-3 hover:cursor-pointer hover:bg-white hover:border-black hover:text-black'>GENERATE HEX COLOR</button></li>
          <li><button onClick={generateRgbColor} className='border-2 border-white w-70 p-5 hover:cursor-pointer hover:bg-white hover:border-black hover:text-black mb-5'>GENERATE RGB COLOR</button></li>
          <div className='text-4xl' id='color'>{color}</div>
        </ul>
            
      </div>    
    )
  }

  export default App
