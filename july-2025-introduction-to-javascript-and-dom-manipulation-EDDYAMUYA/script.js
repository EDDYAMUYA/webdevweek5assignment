  // Part 1: JavaScript Basics
        function processUserInput() {
            // Variable declarations
            const name = document.getElementById('nameInput').value;
            const age = parseInt(document.getElementById('ageInput').value);
            
            // Conditional logic
            if (name && !isNaN(age)) {
                let message;
                if (age >= 18) {
                    message = `Hello ${name}, you are an adult.`;
                } else {
                    message = `Hello ${name}, you are a minor.`;
                }
                
                // Output result
                document.getElementById('userOutput').innerHTML = message;
            } else {
                document.getElementById('userOutput').innerHTML = "Please enter valid name and age.";
            }
        }
        
        function checkNumber() {
            // Variable declaration and operator
            const number = parseFloat(document.getElementById('numberInput').value);
            
            // Conditional logic
            if (isNaN(number)) {
                document.getElementById('numberOutput').innerHTML = "Please enter a valid number.";
            } else if (number > 0) {
                document.getElementById('numberOutput').innerHTML = `${number} is a positive number.`;
            } else if (number < 0) {
                document.getElementById('numberOutput').innerHTML = `${number} is a negative number.`;
            } else {
                document.getElementById('numberOutput').innerHTML = "The number is zero.";
            }
        }
        
        // Part 2: JavaScript Functions
        function calculateTotal() {
            // Get input values
            const price = parseFloat(document.getElementById('priceInput').value);
            const quantity = parseInt(document.getElementById('quantityInput').value);
            
            // Call calculation function
            const total = calculateTotalPrice(price, quantity);
            
            // Display result
            if (!isNaN(total)) {
                document.getElementById('totalOutput').innerHTML = 
                    `Total price: $${total.toFixed(2)} ($${price} x ${quantity})`;
            } else {
                document.getElementById('totalOutput').innerHTML = "Please enter valid price and quantity.";
            }
        }
        
        // Reusable function for calculating total
        function calculateTotalPrice(price, quantity) {
            if (isNaN(price) || isNaN(quantity) || price < 0 || quantity < 1) {
                return NaN;
            }
            return price * quantity;
        }
        
        function formatText() {
            // Get input values
            const text = document.getElementById('formatInput').value;
            const formatType = document.getElementById('formatOption').value;
            
            // Call formatting function
            const formattedText = formatString(text, formatType);
            
            // Display result
            document.getElementById('formatOutput').innerHTML = formattedText;
        }
        
        // Reusable function for formatting text
        function formatString(text, formatType) {
            if (!text) return "Please enter some text.";
            
            switch(formatType) {
                case "uppercase":
                    return text.toUpperCase();
                case "lowercase":
                    return text.toLowerCase();
                case "capitalize":
                    return text.replace(/\b\w/g, l => l.toUpperCase());
                default:
                    return text;
            }
        }
        
        // Part 3: JavaScript Loops
        function startCountdown() {
            // Get input value
            const number = parseInt(document.getElementById('countdownInput').value);
            
            // Validate input
            if (isNaN(number) || number < 1 || number > 20) {
                document.getElementById('countdownOutput').innerHTML = "Please enter a number between 1 and 20.";
                return;
            }
            
            // Clear previous output
            let output = "";
            
            // For loop for countdown
            for (let i = number; i >= 0; i--) {
                if (i === 0) {
                    output += "Blast off! 🚀";
                } else {
                    output += `Countdown: ${i}<br>`;
                }
            }
            
            // Display result
            document.getElementById('countdownOutput').innerHTML = output;
        }
        
        function processUsers() {
            // Get all user list items
            const userItems = document.querySelectorAll('#userList li');
            let output = "";
            
            // forEach loop to process each user
            userItems.forEach((item, index) => {
                const text = item.textContent;
                const age = parseInt(text.match(/\d+/)[0]);
                
                // Conditional logic inside loop
                if (age >= 30) {
                    output += `User ${index + 1}: ${text.split(' ')[0]} is ${age} or older<br>`;
                } else {
                    output += `User ${index + 1}: ${text.split(' ')[0]} is under 30<br>`;
                }
            });
            
            // Display result
            document.getElementById('userListOutput').innerHTML = output;
        }
        
        // Part 4: DOM Manipulation
        // Element selection and event listeners
        document.getElementById('element1').addEventListener('click', function() {
            this.classList.toggle('highlight');
            this.textContent = this.classList.contains('highlight') ? 
                "I'm highlighted!" : "Click me to change my style!";
        });
        
        document.getElementById('element2').addEventListener('mouseover', function() {
            this.style.backgroundColor = "#ffd700";
            this.textContent = "Wow! That's a cool effect!";
        });
        
        document.getElementById('element2').addEventListener('mouseout', function() {
            this.style.backgroundColor = "";
            this.textContent = "Hover over me to see an effect!";
        });
        
        document.getElementById('element3').addEventListener('dblclick', function() {
            this.style.opacity = "0";
            setTimeout(() => { this.remove(); }, 300);
        });
        
        function addNewElement() {
            const newElement = document.createElement('div');
            newElement.className = 'dom-element';
            newElement.textContent = 'I am a new element! Click to remove me.';
            newElement.addEventListener('click', function() {
                this.remove();
            });
            
            document.querySelector('.interactive-area').appendChild(newElement);
        }
        
        function resetElements() {
            // Reload the page to reset everything
            location.reload();
        }
        
        function changeColor() {
            const colorBox = document.getElementById('colorBox');
            const colors = ['#ff5252', '#ff793f', '#ffb142', '#fbc531', '#2ed573', '#1e90ff', '#5352ed', '#3742fa'];
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            
            colorBox.style.backgroundColor = randomColor;
            colorBox.textContent = `Color: ${randomColor}`;
        }
        
        function toggleVisibility() {
            const colorBox = document.getElementById('colorBox');
            colorBox.style.display = colorBox.style.display === 'none' ? 'flex' : 'none';
        }
        
        // Counter functionality with event listeners
        let clickCount = 0;
        const counterElement = document.getElementById('clickCounter');
        
        document.getElementById('incrementButton').addEventListener('click', function() {
            clickCount++;
            counterElement.textContent = clickCount;
            updateCounterColor();
        });
        
        document.getElementById('decrementButton').addEventListener('click', function() {
            clickCount--;
            counterElement.textContent = clickCount;
            updateCounterColor();
        });
        
        document.getElementById('resetCounterButton').addEventListener('click', function() {
            clickCount = 0;
            counterElement.textContent = clickCount;
            updateCounterColor();
        });
        
        function updateCounterColor() {
            if (clickCount > 0) {
                counterElement.style.color = '#2ed573'; // Green
            } else if (clickCount < 0) {
                counterElement.style.color = '#ff5252'; // Red
            } else {
                counterElement.style.color = '#2575fc'; // Blue
            }
        }