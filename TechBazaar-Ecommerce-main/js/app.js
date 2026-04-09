angular.module('techBazaarApp', ['ngRoute'])

.config(['$routeProvider', function($routeProvider) {
    $routeProvider
        .when('/', {
            templateUrl: 'views/home.html',
            controller: 'HomeController'
        })
        .when('/shop', {
            templateUrl: 'views/shop.html',
            controller: 'ShopController'
        })
        .when('/shop/:category', {
            templateUrl: 'views/shop.html',
            controller: 'ShopController'
        })
        .when('/product/:productId', {
            templateUrl: 'views/product-detail.html',
            controller: 'ProductDetailController'
        })
        .when('/cart', {
            templateUrl: 'views/cart.html',
            controller: 'CartController'
        })
        .when('/checkout', {
            templateUrl: 'views/checkout.html',
            controller: 'CheckoutController'
        })
        .when('/order-confirmation', {
            templateUrl: 'views/order-confirmation.html',
            controller: 'OrderConfirmationController'
        })
        .otherwise({
            redirectTo: '/'
        });
}])

.run(['$rootScope', function($rootScope) {
    // Scroll to top on route change
    $rootScope.$on('$routeChangeSuccess', function() {
        window.scrollTo(0, 0);
    });
}])

// Custom filter for Indian Rupee formatting
.filter('inr', function() {
    return function(amount) {
        if (amount === undefined || amount === null) return '';
        var num = parseInt(amount);
        var str = num.toString();
        var lastThree = str.substring(str.length - 3);
        var otherNumbers = str.substring(0, str.length - 3);
        if (otherNumbers !== '') {
            lastThree = ',' + lastThree;
        }
        return '\u20B9' + otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + lastThree;
    };
})

// Star rating directive
.directive('starRating', function() {
    return {
        restrict: 'E',
        scope: {
            rating: '=',
            reviews: '='
        },
        template: '<span class="stars">' +
            '<span class="stars-filled" style="width: {{rating / 5 * 100}}%">★★★★★</span>' +
            '<span class="stars-empty">★★★★★</span>' +
            '</span>' +
            '<span class="review-count" ng-if="reviews">({{reviews}})</span>'
    };
});
