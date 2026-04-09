angular.module('techBazaarApp')
.factory('CartService', ['$rootScope', function($rootScope) {
    var cart = JSON.parse(localStorage.getItem('techBazaarCart')) || [];

    function saveCart() {
        localStorage.setItem('techBazaarCart', JSON.stringify(cart));
        $rootScope.cartItemCount = getItemCount();
    }

    function getItemCount() {
        return cart.reduce(function(sum, item) { return sum + item.quantity; }, 0);
    }

    // Initialize cart count on load
    $rootScope.cartItemCount = getItemCount();

    return {
        getCart: function() {
            return cart;
        },

        addToCart: function(product, quantity) {
            var qty = quantity || 1;
            var existing = cart.find(function(item) { return item.productId === product.id; });
            if (existing) {
                existing.quantity = Math.min(existing.quantity + qty, 10);
            } else {
                cart.push({
                    productId: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    quantity: qty
                });
            }
            saveCart();
        },

        removeFromCart: function(productId) {
            var index = cart.findIndex(function(item) { return item.productId === productId; });
            if (index > -1) {
                cart.splice(index, 1);
            }
            saveCart();
        },

        updateQuantity: function(productId, quantity) {
            var item = cart.find(function(i) { return i.productId === productId; });
            if (item) {
                if (quantity <= 0) {
                    this.removeFromCart(productId);
                } else {
                    item.quantity = Math.min(quantity, 10);
                    saveCart();
                }
            }
        },

        getCartTotal: function() {
            var subtotal = cart.reduce(function(sum, item) {
                return sum + (item.price * item.quantity);
            }, 0);
            var tax = Math.round(subtotal * 0.18);
            return {
                subtotal: subtotal,
                tax: tax,
                total: subtotal + tax,
                itemCount: getItemCount()
            };
        },

        getItemCount: getItemCount,

        clearCart: function() {
            cart.length = 0;
            saveCart();
        },

        saveOrder: function(orderDetails) {
            localStorage.setItem('techBazaarLastOrder', JSON.stringify(orderDetails));
        },

        getLastOrder: function() {
            return JSON.parse(localStorage.getItem('techBazaarLastOrder'));
        }
    };
}]);
