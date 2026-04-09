angular.module('techBazaarApp')
.controller('CartController', ['$scope', '$location', 'CartService',
    function($scope, $location, CartService) {
        function refresh() {
            $scope.cartItems = CartService.getCart();
            $scope.cartTotal = CartService.getCartTotal();
            $scope.isEmpty = $scope.cartItems.length === 0;
        }

        refresh();

        $scope.increaseQty = function(item) {
            CartService.updateQuantity(item.productId, item.quantity + 1);
            refresh();
        };

        $scope.decreaseQty = function(item) {
            CartService.updateQuantity(item.productId, item.quantity - 1);
            refresh();
        };

        $scope.removeItem = function(item) {
            CartService.removeFromCart(item.productId);
            refresh();
        };

        $scope.proceedToCheckout = function() {
            $location.path('/checkout');
        };
    }
]);
