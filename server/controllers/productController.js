const { productsDB } = require('../utils/jsonDB');
const path = require('path');
const fs = require('fs');

// Get all products with filtering and pagination
const getProducts = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 12,
      category,
      brand,
      minPrice,
      maxPrice,
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    // Build query object
    const query = {};
    
    if (category) query.category = category;
    if (brand) query.brand = brand;
    if (minPrice) query.minPrice = parseFloat(minPrice);
    if (maxPrice) query.maxPrice = parseFloat(maxPrice);
    if (search) query.search = search;

    // Get products from JSON DB
    let products = await productsDB.find(query);

    // Sorting
    products.sort((a, b) => {
      const aVal = a[sortBy] || '';
      const bVal = b[sortBy] || '';
      
      if (sortOrder === 'desc') {
        return bVal > aVal ? 1 : -1;
      }
      return aVal > bVal ? 1 : -1;
    });

    // Pagination
    const total = products.length;
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const paginatedProducts = products.slice(skip, skip + parseInt(limit));
    const totalPages = Math.ceil(total / parseInt(limit));

    res.json({
      success: true,
      data: paginatedProducts,
      pagination: {
        currentPage: parseInt(page),
        totalPages,
        totalProducts: total,
        hasNext: parseInt(page) < totalPages,
        hasPrev: parseInt(page) > 1
      }
    });
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching products',
      error: process.env.NODE_ENV === 'development' ? error.message : {}
    });
  }
};

// Get single product by ID
const getProductById = async (req, res) => {
  try {
    const product = await productsDB.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching product',
      error: process.env.NODE_ENV === 'development' ? error.message : {}
    });
  }
};

// Create new product
const createProduct = async (req, res) => {
  try {
    const {
      name,
      brand,
      price,
      description,
      sizes,
      colors,
      category,
      stockQuantity,
      featured
    } = req.body;

    // Handle uploaded images
    const images = [];
    if (req.files && req.files.length > 0) {
      req.files.forEach(file => {
        images.push(`/uploads/${file.filename}`);
      });
    }

    const productData = {
      name,
      brand,
      price: parseFloat(price),
      description,
      images,
      sizes: sizes ? sizes.split(',') : [],
      colors: colors ? colors.split(',') : [],
      category,
      stockQuantity: parseInt(stockQuantity) || 0,
      featured: featured === 'true',
      inStock: parseInt(stockQuantity) > 0
    };

    const product = await productsDB.create(productData);

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: product
    });
  } catch (error) {
    console.error('Create product error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating product',
      error: process.env.NODE_ENV === 'development' ? error.message : {}
    });
  }
};

// Update product
const updateProduct = async (req, res) => {
  try {
    const product = await productsDB.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    const {
      name,
      brand,
      price,
      description,
      sizes,
      colors,
      category,
      stockQuantity,
      featured
    } = req.body;

    const updateData = { ...product };

    // Handle new uploaded images
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map(file => `/uploads/${file.filename}`);
      updateData.images = [...(product.images || []), ...newImages];
    }

    // Update fields
    if (name) updateData.name = name;
    if (brand) updateData.brand = brand;
    if (price) updateData.price = parseFloat(price);
    if (description) updateData.description = description;
    if (sizes) updateData.sizes = sizes.split(',');
    if (colors) updateData.colors = colors.split(',');
    if (category) updateData.category = category;
    if (stockQuantity !== undefined) {
      updateData.stockQuantity = parseInt(stockQuantity);
      updateData.inStock = parseInt(stockQuantity) > 0;
    }
    if (featured !== undefined) updateData.featured = featured === 'true';

    const updatedProduct = await productsDB.update(req.params.id, updateData);

    res.json({
      success: true,
      message: 'Product updated successfully',
      data: updatedProduct
    });
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating product',
      error: process.env.NODE_ENV === 'development' ? error.message : {}
    });
  }
};

// Delete product
const deleteProduct = async (req, res) => {
  try {
    const product = await productsDB.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    // Delete associated image files
    if (product.images) {
      product.images.forEach(imagePath => {
        const fullPath = path.join(__dirname, '../../', imagePath);
        if (fs.existsSync(fullPath)) {
          fs.unlinkSync(fullPath);
        }
      });
    }

    await productsDB.delete(req.params.id);

    res.json({
      success: true,
      message: 'Product deleted successfully'
    });
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting product',
      error: process.env.NODE_ENV === 'development' ? error.message : {}
    });
  }
};

// Get featured products
const getFeaturedProducts = async (req, res) => {
  try {
    let products = await productsDB.find({ featured: true });
    
    // Filter in stock and sort by date
    products = products
      .filter(p => p.inStock)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 8);

    res.json({
      success: true,
      data: products
    });
  } catch (error) {
    console.error('Get featured products error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching featured products',
      error: process.env.NODE_ENV === 'development' ? error.message : {}
    });
  }
};

// Get product categories
const getCategories = async (req, res) => {
  try {
    const products = await productsDB.find({});
    const categories = [...new Set(products.map(p => p.category))];
    const brands = [...new Set(products.map(p => p.brand))];

    res.json({
      success: true,
      data: {
        categories,
        brands
      }
    });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching categories',
      error: process.env.NODE_ENV === 'development' ? error.message : {}
    });
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getFeaturedProducts,
  getCategories
};
