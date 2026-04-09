angular.module('techBazaarApp')
.controller('HomeController', ['$scope', 'ProductService', 'CartService', '$timeout',
    function($scope, ProductService, CartService, $timeout) {
        $scope.featuredProducts = ProductService.getFeatured();
        $scope.categories = ProductService.getCategories();

        $scope.categoryIcons = {
            'Smartphones': '📱',
            'Laptops': '💻',
            'Headphones': '🎧',
            'Smartwatches': '⌚'
        };

        $scope.addToCart = function(product) {
            CartService.addToCart(product, 1);
            product.addedToCart = true;
            $timeout(function() {
                product.addedToCart = false;
            }, 2000);
        };
    }
]);
