let expression = '';
const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');



buttons.forEach(button => {
  button.addEventListener('click', () => {
    const buttonText = button.textContent;

   if (!isNaN(buttonText)||buttonText === '+'|| buttonText === '-' || buttonText === '*' || buttonText === '/' || buttonText === '%') {
    expression += buttonText;
    //بعرض الارقام على الشاشه 
    display.value += buttonText;
   }

  else if (buttonText === '.') {
    let lastNumber = expression.split(/[+\-*/%]/).pop();
    if (!lastNumber.includes('.')) {
        expression += buttonText;
        display.value = expression;
    }
}
    else if (buttonText === '=')

     {
        let result=eval(expression);
        display.value = result;
        expression = String(result);
     }

    else if (buttonText === 'C') 

    {
        display.value = '';
        expression = '';
    }

  else if (buttonText === '⌫') 
    {
    expression = expression.slice(0, -1);
    display.value = expression;
    }

});
});   