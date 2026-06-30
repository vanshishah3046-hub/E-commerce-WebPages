var app = angular.module("storeApp", []);

app.controller("storeCtrl", function ($scope) {

    $scope.products = [
        { name: "Backpack", price: 2200, category: "Bags", image: "backpack.jpeg", stock: 5 },
        { name: "Bag", price: 1500, category: "Bags", image: "bag.jpeg", stock: 0},
        { name: "Belt", price: 800, category: "Accessories", image: "belt.jpeg", stock: 10 },
        { name: "Cap", price: 600, category: "Accessories", image: "cap.jpeg", stock: 7 },
        { name: "Headphones", price: 3000, category: "Electronics", image: "headphones.jpeg", stock: 4 },
        { name: "Jacket", price: 4500, category: "Clothing", image: "jacket.jpeg", stock: 2 },
        { name: "Jeans", price: 2500, category: "Clothing", image: "jeans.jpeg", stock: 6 },
        { name: "Perfume", price: 3500, category: "Beauty", image: "perfume.jpeg", stock: 0 },
        { name: "Phone Case", price: 700, category: "Accessories", image: "phone_case.jpeg", stock: 8 },
        { name: "Shoes", price: 3500, category: "Footwear", image: "shoes.jpeg", stock: 5 },
        { name: "Sneakers", price: 4000, category: "Footwear", image: "sneakers.jpeg", stock: 0 },
        { name: "Sunglasses", price: 1200, category: "Accessories", image: "sunglasses.jpeg", stock: 6 },
        { name: "T-Shirt", price: 900, category: "Clothing", image: "Tshirt.jpeg", stock: 9 },
        { name: "Wallet", price: 1000, category: "Accessories", image: "wallet.jpeg", stock: 5 },
        { name: "Watch", price: 2000, category: "Accessories", image: "watch.jpeg", stock: 0 }
    ];

    $scope.cart = [];
    $scope.user = {};
$scope.showCheckout = false;
$scope.orderPlaced = false;
    $scope.wishlist = [];

    // Add to Cart
    $scope.addToCart = function (product) {
        var found = false;

        for (var i = 0; i < $scope.cart.length; i++) {
            if ($scope.cart[i].name === product.name) {
                $scope.cart[i].qty++;
                found = true;
                break;
            }
        }

        if (!found) {
            $scope.cart.push({
                name: product.name,
                price: product.price,
                qty: 1
            });
        }
    };

    // Increase Qty
    $scope.increaseQty = function (item) {
        item.qty++;
    };

    // Decrease Qty
    $scope.decreaseQty = function (item) {
        if (item.qty > 1) {
            item.qty--;
        }
    };

    // Remove Item
    $scope.removeItem = function (item) {
        var index = $scope.cart.indexOf(item);
        $scope.cart.splice(index, 1);
    };

    // Wishlist
    $scope.addToWishlist = function (product) {

    // check if already exists
    for (var i = 0; i < $scope.wishlist.length; i++) {
        if ($scope.wishlist[i].name === product.name) {
            alert("Already in wishlist!");
            return;
        }
    }

    // push a COPY instead of original object
    $scope.wishlist.push({
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category
    });
};

    // Total Price
    $scope.getTotal = function () {
        var total = 0;
        for (var i = 0; i < $scope.cart.length; i++) {
            total += $scope.cart[i].price * $scope.cart[i].qty;
        }
        return total;
    };

    // Total Items
    $scope.cartCount = function () {
        var count = 0;
        for (var i = 0; i < $scope.cart.length; i++) {
            count += $scope.cart[i].qty;
        }
        return count;
    };

    $scope.placeOrder = function () {

    if (!$scope.user || !$scope.user.name || !$scope.user.address || !$scope.user.phone) {
        alert("Please fill all details!");
        return;
    }

    alert("🎉 Your order has been placed successfully!");

    $scope.orderPlaced = true;
    $scope.cart = [];
    $scope.user = {};
    $scope.showCheckout = false;
};

$scope.customSearch = function (product) {

    if (!$scope.searchText) return true;

    var text = $scope.searchText.toLowerCase();

    return (
        product.name.toLowerCase().includes(text) ||
        product.category.toLowerCase().includes(text) ||
        product.price.toString().includes(text)
    );
};
});

