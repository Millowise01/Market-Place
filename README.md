Pair Programming Assignment
Digital Marketplace Management System for African Urban Markets
Scenario
You are building a Digital Marketplace Management System for African entrepreneurs who manage multiple vendor stalls across major city markets such as Kigali, Lagos, and Nairobi.

The platform will help market administrators:

Register and manage vendors
Organize stalls and market locations
Track products and categories
Record sales
Monitor stock levels
Analyze performance
Improve system speed using Redis caching
Core Stack
The system will be built with:

Node.js
Express.js
MongoDB + Mongoose
Redis
ES6 classes
Inheritance and polymorphism
Advanced array/data manipulation techniques
Assignment Goals
By the end of this assignment, students should be able to:

Design clean Mongoose schemas and relationships
Use class-based controllers in Express
Define and consume RESTful routes
Apply inheritance and polymorphism in practical backend design
Use Redis for caching and performance optimization
Perform advanced data manipulation for reporting and analytics
Collaborate effectively through pair programming, Git commits, and code pushes
Pair Programming Rules
Students must work in pairs and alternate responsibility throughout the assignment.

Driver and Navigator
At any point:

The Driver writes the code
The Navigator reviews logic, spots issues, suggests improvements, and explains the next step
They must switch roles regularly
Required Collaboration Pattern
For each challenge:

Student A starts as Driver
Student B starts as Navigator
Halfway through the challenge, they switch
At the end of the challenge, the person who is currently Driver must:
Commit the code
Push the code
For the next challenge, the other student begins as Driver
This ensures both students actively code and both push code across the assignment.

Git Expectations
Each challenge should have:

At least 2 meaningful commits
Clear commit messages such as:
feat: create vendor and product models
feat: add class-based sales controller
feat: implement redis caching for vendor listing
refactor: improve inventory summary logic
Submission Requirements
Students must submit:

GitHub repository link
README.md
Postman collection or API testing evidence
Short reflection showing:
Who drove each challenge
Who navigated
Who pushed which commits
What each person contributed
Suggested Project Structure
digital-marketplace-system/
|
|-- src/
|   |-- config/
|   |   |-- db.js
|   |   `-- redis.js
|   |-- models/
|   |   |-- Vendor.js
|   |   |-- Stall.js
|   |   |-- Product.js
|   |   |-- Sale.js
|   |   `-- Market.js
|   |-- controllers/
|   |   |-- BaseController.js
|   |   |-- VendorController.js
|   |   |-- ProductController.js
|   |   |-- SaleController.js
|   |   `-- AnalyticsController.js
|   |-- services/
|   |   |-- inventoryService.js
|   |   `-- pricingService.js
|   |-- routes/
|   |   |-- vendorRoutes.js
|   |   |-- productRoutes.js
|   |   |-- saleRoutes.js
|   |   `-- analyticsRoutes.js
|   |-- utils/
|   |   `-- reportHelpers.js
|   `-- app.js
|
|-- package.json
`-- README.md
Challenge 1: Designing Mongoose Models and Relationships
Concept Explanation
Mongoose models define the structure of documents stored in MongoDB. They also help enforce validation and relationships between collections.

In this system, you are likely to have related entities such as:

A Market
Many Stalls
Each Stall assigned to a Vendor
Each Vendor owning multiple Products
Products appearing in Sales
This is important because a real marketplace is relational in nature, even when using MongoDB.

Students should think about:

Required fields
Validation
References using ObjectId
Timestamps
Enum values
Computed or status-friendly fields
Example Usage
This is only a structural hint, not a full solution:

const exampleSchema = new Schema({
  name: { type: String, required: true },
  status: { type: String, enum: ["active", "inactive"] }
});
Example of a relationship:

owner: {
  type: Schema.Types.ObjectId,
  ref: "User"
}
Challenge Instruction
Create Mongoose models for:

Market
Vendor
Stall
Product
Sale
Requirements
A Market should include name, city, locationDescription, and operatingHours
A Stall should belong to a Market and optionally be assigned to a Vendor
A Vendor should include name, phone, city, businessType, and status
A Product should belong to a Vendor and include name, category, price, stockQuantity, and unit
A Sale should store vendor, product, quantitySold, unitPrice, totalAmount, and saleDate
Add validation for:
Required fields
Positive price values
Non-negative stock quantity
Enum-based city values
Vendor status such as active, inactive, suspended
Deliverable
Create all model files and test at least one insert for each model.

Challenge 2: Building ES6 Class-Based Controllers
Concept Explanation
A class-based controller organizes route logic inside ES6 classes rather than standalone functions. This makes code easier to structure, reuse, and extend.

Instead of writing many loose controller functions, you can group related behavior into a class.

This is especially useful when:

You want consistency across controllers
You want to reuse shared logic
You want inheritance later
Example Usage
This only shows the rough shape:

class SampleController {
  async create(req, res) {
    // create logic goes here
  }

  async getAll(req, res) {
    // fetch logic goes here
  }
}
Challenge Instruction
Create ES6 class-based controllers for:

VendorController
ProductController
SaleController
Each controller should support:

Create
Get all
Get by ID
Update
Delete
Requirements
Use async/await
Handle errors properly
Return meaningful JSON responses
Keep the controller methods clean and readable
Deliverable
A fully working controller layer with CRUD operations for vendors, products, and sales.

Challenge 3: Creating Express Routes and Endpoint Structure
Concept Explanation
Routing connects HTTP requests to controller methods. Good routing design makes the API easier to understand and test.

Students should practice:

Mapping HTTP verbs correctly
Grouping related routes
Using route parameters
Keeping routing files modular
A good REST API should feel predictable.

Example Usage
Only a route pattern hint:

router.get("/", controller.getAll);
router.post("/", controller.create);
router.get("/:id", controller.getById);
Challenge Instruction
Create endpoint routing for:

/api/vendors
/api/products
/api/sales
/api/markets
/api/stalls
Requirements
Separate routes into different files
Connect them to the correct class-based controllers
Test every route with Postman or Thunder Client
Use correct HTTP verbs:
POST for create
GET for retrieval
PUT or PATCH for update
DELETE for deletion
Stretch Requirement
Add nested routes such as:

GET /api/vendors/:vendorId/products
GET /api/markets/:marketId/stalls
Deliverable
A modular routing structure with tested endpoints.

Challenge 4: Inheritance with a Base Controller
Concept Explanation
Inheritance allows one class to reuse logic from another class. This reduces duplication and improves maintainability.

In backend systems, many controllers share common CRUD patterns. Instead of rewriting similar methods in every controller, you can place shared behavior in a BaseController and extend it.

This is useful when:

Several controllers perform similar database operations
You want cleaner and more reusable architecture
Example Usage
A minimal inheritance shape:

class BaseThing {
  log() {
    // shared behavior
  }
}

class SpecialThing extends BaseThing {
  // specific behavior
}
Another structural hint:

class Parent {
  constructor(resource) {
    this.resource = resource;
  }
}
Challenge Instruction
Create a BaseController that contains shared CRUD methods, then refactor at least two controllers to inherit from it.

Requirements
Use extends
Pass the Mongoose model through the constructor
Keep support for custom methods in child controllers
Demonstrate that inheritance reduces repeated code
Deliverable
A reusable BaseController and at least two controllers inheriting from it.

Challenge 5: Polymorphism for Different Product Behaviors
Concept Explanation
Polymorphism means different classes can respond to the same method in different ways.

In a real marketplace, not all products behave the same:

Perishable goods may need expiry checks
Electronics may have warranty logic
Clothing may include size-based stock handling
You can design classes that share a common interface but implement their behavior differently.

This is one of the clearest ways to demonstrate object-oriented thinking beyond just CRUD.

Example Usage
Use this only as an idea of shared method names with different behavior:

class Alert {
  send() {
    // default behavior
  }
}

class EmailAlert extends Alert {
  send() {
    // email-specific behavior
  }
}

class SmsAlert extends Alert {
  send() {
    // sms-specific behavior
  }
}
Challenge Instruction
Design a small service layer or utility module that demonstrates polymorphism for at least three product types:

PerishableProduct
ElectronicProduct
FashionProduct
Requirements
Each product type should implement at least one shared method differently, for example:

getInventoryWarning()
calculateDiscount()
getHandlingInstructions()
Example idea:

Perishable items warn when stock is old or too much
Electronics include warranty-related handling
Fashion items may include seasonal discounts
Deliverable
A working demonstration of polymorphism integrated into the system. You may use this in:

Reporting
Inventory warnings
Discount calculation
Sales recommendations
Challenge 6: Redis Caching for Performance
Concept Explanation
Redis is an in-memory data store commonly used for caching. Caching allows the server to respond faster by temporarily storing frequently requested data.

For example:

A list of all vendors in Kigali
Top-selling products
Market summary analytics
Instead of querying MongoDB every time, the server can first check Redis.

This introduces students to performance thinking, not just correctness.

Example Usage
Only a caching pattern reference:

const cachedData = await redisClient.get("some-key");

// if cached data exists, use it
// otherwise fetch from database and store it
Challenge Instruction
Integrate Redis caching into at least two endpoints.

Suggested endpoints:

GET /api/vendors
GET /api/products
GET /api/analytics/top-products
Requirements
Check Redis before querying MongoDB
Save the queried result in Redis
Use a sensible expiry time
Clear or refresh cache when relevant data changes
Important
Students should also think about cache invalidation:

What happens when a vendor is updated?
What happens when stock changes?
What happens when a new sale is recorded?
Deliverable
A Redis-enabled version of the app showing performance improvement for repeated requests.

Challenge 7: Advanced Data Manipulation and Analytics
Concept Explanation
A marketplace system is not useful if it only stores data. It must also generate insights.

Advanced data manipulation means transforming raw records into information that helps administrators make decisions.

Examples:

Total sales per vendor
Low-stock products
Most active markets
Total revenue by city
Top-selling category
Average daily sales
Students can do this with:

JavaScript array methods such as map, filter, reduce, sort
MongoDB aggregation pipelines
This challenge encourages analytical thinking and clean data processing.

Example Usage
Only a minimal transformation hint:

const totals = items.reduce((acc, item) => {
  // accumulate values
  return acc;
}, {});
A ranking idea:

const ranked = records.sort((a, b) => b.total - a.total);
Challenge Instruction
Build an AnalyticsController with at least 4 analytical endpoints.

Suggested analytics endpoints:

GET /api/analytics/top-vendors
GET /api/analytics/low-stock-products
GET /api/analytics/revenue-by-city
GET /api/analytics/top-selling-products
Requirements
Use either:

MongoDB aggregation, or
Advanced JavaScript data manipulation after querying data
At least one endpoint must:

Use reduce
Use sorting
Return ranked results
At least one endpoint must:

Identify products with stock below a threshold
Deliverable
A working analytics layer that turns marketplace data into usable summaries.

Final Integration Task
After all 7 challenges, students should integrate the full system and demonstrate a real workflow.

Required Demo Flow
Their application should be able to:

Create a market
Register stalls
Register vendors
Assign products to vendors
Record sales
Update stock
Retrieve analytics
Show caching in action for selected endpoints
README Requirements
Students must include the following in the README:

1. Project Overview
Briefly explain what the Digital Marketplace Management System does.

2. Technologies Used
List all major tools and libraries.

3. Setup Instructions
Explain how to:

Install dependencies
Configure environment variables
Connect MongoDB
Connect Redis
Start the server
4. API Endpoints
Document all major endpoints.

5. Pair Programming Reflection
Include:

Who worked on what
How roles were rotated
Challenges faced
What was learned about collaboration
Assessment Guide
You can grade the assignment using something like this:

1. Mongoose Model Design
Correct relationships
Validation quality
Schema clarity
2. Controller Design
Clean ES6 classes
Proper async handling
Readable and maintainable code
3. Routing
Modular route structure
RESTful correctness
Correct controller integration
4. Inheritance and Polymorphism
Meaningful use of OOP
Not forced or artificial
Clearly demonstrated in code
5. Redis Integration
Proper cache usage
Sensible invalidation approach
Correct implementation
6. Data Manipulation and Analytics
Useful insights
Correct logic
Efficient data handling
7. Collaboration Quality
Evidence of role switching
Balanced contributions
Meaningful commits and pushes
8. Code Quality
Naming
Folder structure
Readability
Documentation
