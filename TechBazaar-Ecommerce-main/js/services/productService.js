angular.module('techBazaarApp')
.factory('ProductService', function() {
    var products = [
        // Smartphones
        {
            id: 1,
            name: 'Galaxy Pro Max',
            category: 'Smartphones',
            price: 54999,
            originalPrice: 64999,
            image: 'Product_Images/Smartphones/Galaxy_Pro_Max.jpg',
            description: 'Flagship smartphone with 6.7" AMOLED display, 108MP camera, 5000mAh battery, and 5G connectivity. Perfect for photography enthusiasts and power users.',
            rating: 4.5,
            reviewCount: 234,
            inStock: true,
            featured: true
        },
        {
            id: 2,
            name: 'iPhone Ultra Lite',
            category: 'Smartphones',
            price: 49999,
            originalPrice: 59999,
            image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600',
            description: 'Sleek design with A17 chip, 48MP ProMax camera system, ceramic shield front, and all-day battery life. The ultimate iPhone experience.',
            rating: 4.7,
            reviewCount: 412,
            inStock: true,
            featured: true
        },
        {
            id: 3,
            name: 'OnePlus Dash 12',
            category: 'Smartphones',
            price: 34999,
            originalPrice: 39999,
            image: 'Product_Images/Smartphones/OnePlus_Dash_12.jpg',
            description: 'Snapdragon 8 Gen 2 processor, 120Hz AMOLED display, 100W SUPERVOOC charging, and OxygenOS for a smooth experience.',
            rating: 4.3,
            reviewCount: 189,
            inStock: true,
            featured: false
        },
        {
            id: 4,
            name: 'Pixel Smart 8',
            category: 'Smartphones',
            price: 44999,
            originalPrice: 49999,
            image: 'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600',
            description: 'Google Tensor G3 chip, best-in-class camera with Magic Eraser, 7 years of OS updates, and pure Android experience.',
            rating: 4.6,
            reviewCount: 298,
            inStock: true,
            featured: false
        },
        // Laptops
        {
            id: 5,
            name: 'ProBook Air 15',
            category: 'Laptops',
            price: 72999,
            originalPrice: 84999,
            image: 'Product_Images/Laptops/ProBook_Air_15.jpg',
            description: '15.6" FHD IPS display, Intel i7 12th Gen, 16GB RAM, 512GB SSD, backlit keyboard, and 12-hour battery life. Ideal for professionals.',
            rating: 4.6,
            reviewCount: 156,
            inStock: true,
            featured: true
        },
        {
            id: 6,
            name: 'ThinkPad Elite X1',
            category: 'Laptops',
            price: 89999,
            originalPrice: 99999,
            image: 'Product_Images/Laptops/ThinkPad_Elite_X1.jpg',
            description: '14" 2.8K OLED display, Intel i7 13th Gen, 32GB RAM, 1TB SSD, MIL-STD tested durability. Built for business excellence.',
            rating: 4.8,
            reviewCount: 87,
            inStock: true,
            featured: true
        },
        {
            id: 7,
            name: 'VivoBook Pro 14',
            category: 'Laptops',
            price: 55999,
            originalPrice: 62999,
            image: 'Product_Images/Laptops/VivoBook_Pro_14.jpg',
            description: '14" 2.8K 120Hz OLED display, AMD Ryzen 7, 16GB RAM, 512GB SSD, ASUS DialPad for creative workflows.',
            rating: 4.2,
            reviewCount: 203,
            inStock: true,
            featured: false
        },
        {
            id: 8,
            name: 'MacAir Lite M3',
            category: 'Laptops',
            price: 94999,
            originalPrice: 109999,
            image: 'Product_Images/Laptops/MacAir_Lite_M3.png',
            description: 'Apple M3 chip, 15.3" Liquid Retina display, 18-hour battery, 8-core GPU, fanless design. Thin, light, and incredibly powerful.',
            rating: 4.7,
            reviewCount: 342,
            inStock: true,
            featured: false
        },
        // Headphones
        {
            id: 9,
            name: 'Bass Blaster 700',
            category: 'Headphones',
            price: 4999,
            originalPrice: 6999,
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600',
            description: 'Deep bass wireless headphones with 40mm drivers, 30-hour battery, foldable design, and built-in microphone for calls.',
            rating: 4.4,
            reviewCount: 567,
            inStock: true,
            featured: true
        },
        {
            id: 10,
            name: 'AirPods Ultra',
            category: 'Headphones',
            price: 8999,
            originalPrice: 12999,
            image: 'Product_Images/Headphones/AirPods_Ultra.jpg',
            description: 'Active Noise Cancellation, spatial audio, adaptive transparency, MagSafe charging case, and sweat resistant design.',
            rating: 4.5,
            reviewCount: 423,
            inStock: true,
            featured: false
        },
        {
            id: 11,
            name: 'Sony QuietComfort',
            category: 'Headphones',
            price: 12999,
            originalPrice: 16999,
            image: 'Product_Images/Headphones/Sony_QuietComfort.jpg',
            description: 'Industry-leading noise cancellation, LDAC Hi-Res audio, 30-hour battery, multipoint connection, and ultra-comfortable ear cushions.',
            rating: 4.7,
            reviewCount: 312,
            inStock: true,
            featured: false
        },
        {
            id: 12,
            name: 'JBL Wave Buds',
            category: 'Headphones',
            price: 2499,
            originalPrice: 3499,
            image: 'Product_Images/Headphones/JBL_Wave_Buds.jpg',
            description: 'True wireless earbuds with JBL Deep Bass, 32-hour total playtime, IP54 water resistant, and quick charge feature.',
            rating: 4.1,
            reviewCount: 789,
            inStock: true,
            featured: false
        },
        // Smartwatches
        {
            id: 13,
            name: 'FitBand Ultra Pro',
            category: 'Smartwatches',
            price: 14999,
            originalPrice: 19999,
            image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600',
            description: 'Advanced health tracking with ECG, SpO2, GPS, 14-day battery, 100+ workout modes, and always-on AMOLED display.',
            rating: 4.3,
            reviewCount: 445,
            inStock: true,
            featured: true
        },
        {
            id: 14,
            name: 'Galaxy Watch 6',
            category: 'Smartwatches',
            price: 24999,
            originalPrice: 29999,
            image: 'Product_Images/Smartwatches/Galaxy_Watch_6.jpg',
            description: 'Wear OS powered, BIA body composition, advanced sleep coaching, sapphire crystal glass, and seamless Galaxy ecosystem integration.',
            rating: 4.6,
            reviewCount: 267,
            inStock: true,
            featured: false
        },
        {
            id: 15,
            name: 'Apple Watch SE',
            category: 'Smartwatches',
            price: 29999,
            originalPrice: 34999,
            image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600',
            description: 'S9 SiP chip, crash detection, heart rate monitoring, workout tracking, water resistant 50m, and carbon neutral options.',
            rating: 4.8,
            reviewCount: 534,
            inStock: true,
            featured: false
        },
        {
            id: 16,
            name: 'Noise Pulse 3',
            category: 'Smartwatches',
            price: 3499,
            originalPrice: 4999,
            image: 'Product_Images/Smartwatches/Noise_Pulse_3.jpg',
            description: '1.69" HD display, Bluetooth calling, 150+ watch faces, 24/7 heart rate monitor, 7-day battery, and IP68 water resistance.',
            rating: 4.0,
            reviewCount: 1203,
            inStock: true,
            featured: false
        }
    ];

    return {
        getAll: function() {
            return products;
        },
        getById: function(id) {
            return products.find(function(p) { return p.id === parseInt(id); });
        },
        getByCategory: function(category) {
            return products.filter(function(p) { return p.category === category; });
        },
        getFeatured: function() {
            return products.filter(function(p) { return p.featured; });
        },
        getCategories: function() {
            return ['Smartphones', 'Laptops', 'Headphones', 'Smartwatches'];
        }
    };
});
