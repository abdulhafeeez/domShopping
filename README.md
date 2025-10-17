This project is a simple interactive shopping cart built using HTML, CSS, and JavaScript (DOM manipulation).
It allows users to:

Adjust the quantity of items using “+” and “–” buttons

Delete items from the cart

Like items by clicking a heart icon that changes color

Automatically update the total price based on item quantity and deletions

The project demonstrates core JavaScript DOM event handling and dynamic content updating without using any frameworks.

🧠 Features

✅ Increase or decrease item quantity
✅ Remove items from the cart
✅ Toggle “Like” (heart icon turns red/black)
✅ Recalculate total price in real-time
✅ Fully responsive layout using provided CSS

🛠️ Technologies Used

HTML5 – for structure

CSS3 – for styling (provided template)

JavaScript (DOM) – for interactivity

⚙️ How It Works

Each item has:

A “+” button → increases quantity

A “–” button → decreases quantity (not below 1)

A trash icon → deletes the item from the cart

A heart icon → toggles like/unlike

The total price is automatically updated when:

Quantity changes

Items are deleted

🧩 Main JavaScript Events
Event	Purpose
click	Triggers when “+”, “–”, heart, or delete buttons are clicked
addEventListener()	Listens for and responds to user interactions
style.color	Changes color of liked heart
remove()	Deletes items from the DOM
textContent	Updates quantity and total dynamically
🖥️ How to Run

Clone or download the project folder.

Open the project in Visual Studio Code or any editor.

Open the HTML file in your browser (double-click or use Live Server).

Interact with the buttons to see updates in real-time.

SPARCO!!!!! Type shii..
A front-end developer passionate about JavaScript and interactive UI design.