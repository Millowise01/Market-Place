const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Market = require('./models/Market');
const Vendor = require('./models/Vendor');
const Stall = require('./models/Stall');
const Product = require('./models/Product');
const Sale = require('./models/Sale');

const testModels = async () => {
    await connectDB();

    try {
        // Create a market
        const market = new Market({
            name: 'Kimironko Market',
            city: 'Kigali',
            locationDescription: 'Near the main bus station',
            operatingHours: '6am - 8pm'
        });
        const savedMarket = await market.save();
        console.log('Market saved:', savedMarket);

        // Create a vendor
        const vendor = new Vendor({
            name: 'Mama Benta',
            phone: '123-456-7890',
            city: 'Kigali',
            businessType: 'Groceries'
        });
        const savedVendor = await vendor.save();
        console.log('Vendor saved:', savedVendor);

        // Create a stall
        const stall = new Stall({
            market: savedMarket._id,
            vendor: savedVendor._id,
            stallNumber: 'A101'
        });
        const savedStall = await stall.save();
        console.log('Stall saved:', savedStall);

        // Create a product
        const product = new Product({
            vendor: savedVendor._id,
            name: 'Tomatoes',
            category: 'Vegetables',
            price: 1.5,
            stockQuantity: 100,
            unit: 'kg'
        });
        const savedProduct = await product.save();
        console.log('Product saved:', savedProduct);

        // Create a sale
        const sale = new Sale({
            vendor: savedVendor._id,
            product: savedProduct._id,
            quantitySold: 5,
            unitPrice: 1.5
        });
        const savedSale = await sale.save();
        console.log('Sale saved:', savedSale);

    } catch (error) {
        console.error('Error testing models:', error);
    } finally {
        // Disconnect from the database
        await mongoose.disconnect();
        console.log('Disconnected from database.');
    }
};

testModels();