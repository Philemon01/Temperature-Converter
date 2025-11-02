

let celsiusValue = document.getElementById('celsius');
let farenhiteValue = document.getElementById('farenhite');
let kelvinValue = document.getElementById('kelvin');

function finalTemperature (event){
  inputValue = +event.target.value;
  inputId = event.target.id;
  
  switch (inputId) {
    case 'celsius':
      farenhiteValue.value = (inputValue * 1.8) + 32;
      kelvinValue.value = inputValue + 273.15;
      break;
      
    case 'farenhite':
      celsiusValue.value = (inputValue - 32) * 1.8;
      kelvinValue.value = (inputValue - 32) * (5/9 )+ 273.15;
      break;
      
    case 'kelvin':
      celsiusValue.value = inputValue - 273.15;
      farenhiteValue.value = (inputValue - 273.15) * 9/5 + 32;
      break;
    default :
    break;
    
    
  }
}


// celsiusValue.addEventListener("change", function(event){
//   celsiusValue.value = inputValue + 2;
//   farenheit.value
// })