//input box and all calculator buttons
let display = document.getElementById('inputBox');
let buttons = document.querySelectorAll('button');
//  Initiatize state variables
let string = '';  //current input string
let memory = 0;   // Memory value for MR, MC, M+
let isOn = false; // ON/OFF flag
//  Add click event listener to all buttons
buttons.forEach(btn => {
    btn.addEventListener('click',  (e) => {
         
      const value = e.target.innerText.trim();
    //ON buttons - enable calculator     
if(value === 'ON') {
        isOn = true;
        string ='';
        display.value = '0';
        buttons.forEach(b=> b.disabled = false); // Enable all buttons
        return;
       }
// OFF button - disable calculator       
if (value === 'OFF'){
  isOn = false;
  string = '';
  display.value = '';
  buttons.forEach(b => {
    if (b.innerText.trim() !== 'ON') {
       b.disabled = true; // Disable all buttons except ON
    }
  });
  return;
 }  
 // Do nothing if calculator is OFF
if (!isOn) return;
// Handle button functionalities
switch (value) {
           
  case 'DEL': // delete last character
      string = string.slice(0, -1);
      break;
            
  case 'AC': // clear all inputs
     string = '';
     break;
            
  case '=': // evaluate expression
      try {
        string = eval(string).toString();
      } catch{
        string = '';
        display.value = 'Error';
        return;
      }
        break;
        case '√': // squareroot of expression
       try {
          string = Math.sqrt(eval(string)).toString();
        } catch {
          string = '';
          display.value = 'Error';
          return;
        }
          break;
            
  case 'MR':  // Memory recall
        string += memory.toString();
        break;

  case 'MC': // memory clear 
        memory = 0;
        break;
            
  case 'M+': // Memory add
      try {
         let result = eval(string);
         if (!isNaN(result)) {
           memory += result;
        }
     } catch {
        display.value = 'Error';
        return;
     }
        break;
            
  default: // for number and operators
       string += value;
        break;
     }
// update display after every action
display.value = string ;
      
   });
});