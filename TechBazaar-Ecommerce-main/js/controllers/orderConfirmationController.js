angular.module('techBazaarApp')
.controller('OrderConfirmationController', ['$scope', '$location', 'CartService',
    function($scope, $location, CartService) {
        $scope.order = CartService.getLastOrder();

        if (!$scope.order) {
            $location.path('/');
            return;
        }

        // Estimated delivery: 5-7 days from now
        var deliveryDate = new Date();
        deliveryDate.setDate(deliveryDate.getDate() + 5);
        var deliveryEndDate = new Date();
        deliveryEndDate.setDate(deliveryEndDate.getDate() + 7);

        var options = { day: 'numeric', month: 'long', year: 'numeric' };
        $scope.estimatedDelivery = deliveryDate.toLocaleDateString('en-IN', options) +
            ' - ' + deliveryEndDate.toLocaleDateString('en-IN', options);

        $scope.orderDate = new Date($scope.order.date).toLocaleDateString('en-IN', options);
    }
]);
