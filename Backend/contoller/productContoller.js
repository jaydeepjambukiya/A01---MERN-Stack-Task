import Product from "../models/productModel.js";

// Create a new product

export const createProduct = async (req, res) => {
    try{
        const product =await Product.create(req.body);
        res.status(201).json(product);
    }
    catch(error){
        res.status(500).json({message: error.message});
    }
};

// Get all products
export const getProducts = async (req, res) => {
    try{
        const products = await Product.find({});
        res.status(200).json(products);
    }
    catch(error){
        res.status(500).json({message: error.message});
    }
};

// Get Delete a product by ID

export const deleteProduct = async (req, res) => {
    try{
        await Product.findByIdAndDelete(req.params.id);
        res.status(200).json({message: 'Product deleted successfully'});
    }
    catch(error){
        res.status(500).json({message: error.message});
    }
};


