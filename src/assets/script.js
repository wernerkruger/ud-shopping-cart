// Products array to hold all product objects
const products = [];

// Product objects with name, price, quantity, productId, and image
const cherry = {
  name: 'Cherry',
  price: 2.50,
  quantity: 0,
  productId: 100,
  image: 'images/cherry.jpg'
};

const orange = {
  name: 'Orange',
  price: 1.75,
  quantity: 0,
  productId: 101,
  image: 'images/orange.jpg'
};

const strawberry = {
  name: 'Strawberry',
  price: 3.00,
  quantity: 0,
  productId: 102,
  image: 'images/strawberry.jpg'
};

products.push(cherry, orange, strawberry);

// Cart array to hold items in the cart
const cart = [];

// Helper function to find product by productId
function getProductById(productId) {
  return products.find(item => item.productId === productId);
}

// Adds product to cart or increases quantity if already in cart
function addProductToCart(productId) {
  const product = getProductById(productId);
  
  if (product) {
    product.quantity += 1;
    
    if (!cart.includes(product)) {
      cart.push(product);
    }
  }
}

// Increases product quantity in cart
function increaseQuantity(productId) {
  const product = getProductById(productId);
  
  if (product) {
    product.quantity += 1;
  }
}

// Decreases product quantity; removes from cart if quantity reaches 0
function decreaseQuantity(productId) {
  const product = getProductById(productId);
  
  if (product && product.quantity > 0) {
    product.quantity -= 1;
    
    if (product.quantity === 0) {
      const index = cart.indexOf(product);
      if (index > -1) {
        cart.splice(index, 1);
      }
    }
  }
}

// Removes product from cart and resets quantity to 0
function removeProductFromCart(productId) {
  const product = getProductById(productId);
  
  if (product) {
    product.quantity = 0;
    const index = cart.indexOf(product);
    if (index > -1) {
      cart.splice(index, 1);
    }
  }
}

// Calculates and returns total cost of all products in cart
function cartTotal() {
  let total = 0;
  
  for (let i = 0; i < cart.length; i++) {
    total += cart[i].price * cart[i].quantity;
  }
  
  return total;
}

// Empties cart and resets all product quantities and totalPaid
function emptyCart() {
  cart.forEach(product => {
    product.quantity = 0;
  });
  
  cart.length = 0;
  totalPaid = 0;
}

// Global variable to track total amount paid
let totalPaid = 0;

// Processes payment: returns positive number for change, negative for remaining balance
function pay(amount) {
  totalPaid += amount;
  const total = cartTotal();
  const difference = totalPaid - total;
  
  // Reset totalPaid when payment is complete
  if (difference >= 0) {
    totalPaid = 0;
  }
  
  return difference;
}

/* Place stand out suggestions here (stand out suggestions can be found at the bottom of the project rubric.)*/


/* The following is for running unit tests. 
   To fully complete this project, it is expected that all tests pass.
   Run the following command in terminal to run tests
   npm run test
*/

module.exports = {
   products,
   cart,
   addProductToCart,
   increaseQuantity,
   decreaseQuantity,
   removeProductFromCart,
   cartTotal,
   pay, 
   emptyCart,
   /* Uncomment the following line if completing the currency converter bonus */
   // currency
}
