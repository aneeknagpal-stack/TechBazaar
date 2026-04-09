angular.module('techBazaarApp')
.controller('ProductDetailController', ['$scope', '$routeParams', '$location', 'ProductService', 'CartService', '$timeout',
    function($scope, $routeParams, $location, ProductService, CartService, $timeout) {
        $scope.product = ProductService.getById($routeParams.productId);

        if (!$scope.product) {
            $location.path('/shop');
            return;
        }

        $scope.quantity = 1;
        $scope.addedToCart = false;

        $scope.increaseQty = function() {
            if ($scope.quantity < 10) $scope.quantity++;
        };

        $scope.decreaseQty = function() {
            if ($scope.quantity > 1) $scope.quantity--;
        };

        $scope.addToCart = function() {
            CartService.addToCart($scope.product, $scope.quantity);
            $scope.addedToCart = true;
            $timeout(function() {
                $scope.addedToCart = false;
            }, 2500);
        };

        // Related products (same category, excluding current)
        $scope.relatedProducts = ProductService.getByCategory($scope.product.category)
            .filter(function(p) { return p.id !== $scope.product.id; });
    }
]);
