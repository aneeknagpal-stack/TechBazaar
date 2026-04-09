angular.module('techBazaarApp')
.controller('CheckoutController', ['$scope', '$location', 'CartService',
    function($scope, $location, CartService) {
        $scope.cartItems = CartService.getCart();
        $scope.cartTotal = CartService.getCartTotal();

        if ($scope.cartItems.length === 0) {
            $location.path('/cart');
            return;
        }

        $scope.shipping = {
            paymentMethod: 'cod'
        };

        $scope.indianStates = [
            'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
            'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
            'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
            'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
            'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
            'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
            'Delhi', 'Chandigarh', 'Puducherry'
        ];

        $scope.placeOrder = function() {
            if ($scope.checkoutForm.$invalid) return;

            var order = {
                orderId: 'ORD-' + Date.now(),
                date: new Date().toISOString(),
                items: angular.copy($scope.cartItems),
                totals: angular.copy($scope.cartTotal),
                shipping: angular.copy($scope.shipping)
            };

            CartService.saveOrder(order);
            CartService.clearCart();
            $location.path('/order-confirmation');
        };
    }
]);
