// import { Product } from '../models/index.js';
import { Op } from 'sequelize';
import db from '../models/index.js';
const { Product } = db;
class ProductController {
    // GET /api/products - Get all products
    static async getAll(req, res, next) {
        try {
            const { page = 1, limit = 10, category, search } = req.query;
            const offset = (page - 1) * limit;
            // Build where clause
            const where = {};
            if (category) where.category = category;
            if (search) {
                where.name = { [Op.iLike]: `%${search}%` };
            }
            const products = await Product.findAndCountAll({
                where,
                limit: parseInt(limit),
                offset: parseInt(offset),
                order: [['createdAt', 'DESC']]
            });
            res.json({
                success: true,
                data: products.rows,
                pagination: {
                    total: products.count,
                    page: parseInt(page),
                    totalPages: Math.ceil(products.count / limit)
                }
            });
        } catch (error) {
            next(error);
        }
    }
    // GET /api/products/:id - Get product by ID
    static async getById(req, res, next) {
        try {
            const product = await Product.findByPk(req.params.id);
            if (!product) {
                return res.status(404).json({
                    success: false,
                    message: 'Produk tidak ditemukan'
                });
            }
            res.json({
                success: true,
                data: product
            });
        } catch (error) {
            next(error);
        }
    }
    // POST /api/products - Create new product
    static async create(req, res, next) {
        try {
            const { name, price, description, stock, category, imageUrl } = req.body;
            // Validasi
            if (!name || !price) {
                return res.status(400).json({
                    success: false,
                    message: 'Nama dan harga harus diisi'
                });
            }

            const product = await Product.create({
                name,
                price,
                description,
                stock: stock || 0,
                category,
                imageUrl,
                userId: req.user.id
            });
            res.status(201).json({
                success: true,
                message: 'Produk berhasil ditambahkan',
                data: product
            });
        } catch (error) {
            next(error);
        }
    }
    // PUT /api/products/:id - Update product
    static async update(req, res, next) {
        try {
            const product = await Product.findByPk(req.params.id);
            if (!product) {
                return res.status(404).json({
                    success: false,
                    message: 'Produk tidak ditemukan'
                });
            }
            // Cek kepemilikan (hanya admin atau pemilik)
            if (req.user.role !== 'admin' && product.userId !== req.user.id) {
                return res.status(403).json({
                    success: false,
                    message: 'Tidak memiliki akses'
                });
            }
            await product.update(req.body);
            res.json({
                success: true,
                message: 'Produk berhasil diupdate',
                data: product
            });
        } catch (error) {
            next(error);
        }
    }
    // DELETE /api/products/:id - Delete product
    static async delete(req, res, next) {
        try {
            const product = await Product.findByPk(req.params.id);
            if (!product) {
                return res.status(404).json({
                    success: false,
                    message: 'Produk tidak ditemukan'
                });
            }
            // Cek kepemilikan (hanya admin atau pemilik)
            if (req.user.role !== 'admin' && product.userId !== req.user.id) {
                return res.status(403).json({
                    success: false,
                    message: 'Tidak memiliki akses'
                });
            }
            await product.destroy();
            res.json({
                success: true,
                message: 'Produk berhasil dihapus'
            });
        } catch (error) {
            next(error);
        }
    }
}
export default ProductController;