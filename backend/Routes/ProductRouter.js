const ensureAuthenticated = require('../Middlewares/Auth');

const router = require('express').Router();

router.get('/', ensureAuthenticated, (req, res) => {
    console.log('---- logged in user detail ---', req.user);
    res.status(200).json([
  
    { name: "Mobile Phone", price: 10000, modelNo: "MOB-001", description: "Latest smartphone with 4GB RAM and 64GB storage.", imageUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=150&q=80" },
    { name: "Laptop", price: 30000, modelNo: "LAP-003", description: "Powerful laptop with Intel i5 processor and 8GB RAM.", imageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=150&q=80" },
    { name: "Tablet", price: 12000, modelNo: "TAB-006", description: "10-inch Android tablet with 32GB storage.", imageUrl: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=150&q=80" },
    { name: "Camera", price: 18000, modelNo: "CAM-008", description: "Digital camera with 20MP resolution and optical zoom.", imageUrl: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=150&q=80" },
    ])
});

module.exports = router;