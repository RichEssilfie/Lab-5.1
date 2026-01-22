How did you dynamically create and append new elements to the DOM?

I used JavaScript’s document.createElement() to create new list items and then set their content using innerHTML. Each new cart item was appended to the cart using appendChild(). This allowed products to be added dynamically without reloading the page.

What steps did you take to ensure accurate updates to the total price?

I tracked the total price using a variable and updated it incrementally whenever an item was added, removed, or its quantity changed. I converted all values to numbers using parseFloat() and parseInt() to prevent calculation errors and ensure accurate price updates.

How did you handle invalid input for product name or price?

I validated user input before adding a product by checking for empty product names and invalid or negative prices. If the input was invalid, the application prevented the product from being added and displayed an alert to guide the user.

What challenges did you face when implementing the remove functionality?

The main challenge was ensuring the correct total price was updated when an item was removed, especially when quantities were greater than one. This was solved by calculating the item’s total cost based on its price and quantity before removing it from the DOM.