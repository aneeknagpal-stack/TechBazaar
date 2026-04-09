angular.module('techBazaarApp')
.controller('ShopController', ['$scope', '$routeParams', 'ProductService', 'CartService', '$timeout',
    function($scope, $routeParams, ProductService, CartService, $timeout) {
        $scope.categories = ['All'].concat(ProductService.getCategories());
        $scope.selectedCategory = $routeParams.category || 'All';
        $scope.allProducts = ProductService.getAll();

        $scope.filterByCategory = function(category) {
            $scope.selectedCategory = category;
            if (category === 'All') {
                $scope.filteredProducts = $scope.allProducts;
            } else {
                $scope.filteredProducts = ProductService.getByCategory(category);
            }
        };

        // Initialize filter
        $scope.filterByCategory($scope.selectedCategory);

        $scope.addToCart = function(product) {
            CartService.addToCart(product, 1);
            product.addedToCart = true;
            $timeout(function() {
                product.addedToCart = false;
            }, 2000);
        };
    }
]);
