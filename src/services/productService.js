class Product {
    constructor(product) {
        this.name = product.name;
        this.stockQuantity = product.stockQuantity;
    }

    getHandlingInstructions() {
        return 'Standard handling procedures apply.';
    }

    getInventoryWarning() {
        if (this.stockQuantity < 10) {
            return `Warning: Low stock for ${this.name}. Only ${this.stockQuantity} items left.`;
        }
        return `Sufficient stock for ${this.name}.`;
    }
}

class PerishableProduct extends Product {
    constructor(product) {
        super(product);
        this.expiryDate = product.expiryDate;
    }

    getHandlingInstructions() {
        return 'Handle with care. Keep refrigerated.';
    }

    getInventoryWarning() {
        const baseWarning = super.getInventoryWarning();
        const expiryWarning = this.expiryDate ? ` Expiry date: ${this.expiryDate}.` : '';
        return `${baseWarning}${expiryWarning}`;
    }
}

class ElectronicProduct extends Product {
    constructor(product) {
        super(product);
        this.warranty = product.warranty;
    }

    getHandlingInstructions() {
        return 'Handle with care. Avoid static discharge.';
    }

    getInventoryWarning() {
        const baseWarning = super.getInventoryWarning();
        const warrantyInfo = this.warranty ? ` Warranty: ${this.warranty}.` : '';
        return `${baseWarning}${warrantyInfo}`;
    }
}

class FashionProduct extends Product {
    constructor(product) {
        super(product);
        this.season = product.season;
    }

    getHandlingInstructions() {
        return 'Handle with care. Keep clean and well-stored.';
    }

    getInventoryWarning() {
        const baseWarning = super.getInventoryWarning();
        const seasonInfo = this.season ? ` Season: ${this.season}.` : '';
        return `${baseWarning}${seasonInfo}`;
    }
}

function createProduct(product) {
    switch (product.productType) {
        case 'Perishable':
            return new PerishableProduct(product);
        case 'Electronic':
            return new ElectronicProduct(product);
        case 'Fashion':
            return new FashionProduct(product);
        default:
            return new Product(product);
    }
}

module.exports = {
    createProduct
};
