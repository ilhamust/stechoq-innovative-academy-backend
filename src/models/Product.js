// src/models/Product.js - ES6 Modules
const ProductModel = (sequelize, DataTypes) => {
    const Product = sequelize.define('Product', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        name: {
            type: DataTypes.STRING(100),
            allowNull: false,
            validate: {
                len: [2, 100]
            }
        },
        price: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
            validate: {
                min: 0
            }
        },
        description: {
            type: DataTypes.TEXT
        },
        stock: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
            validate: {
                min: 0
            }
        },
        category: {
            type: DataTypes.STRING(50)
        },
        imageUrl: {
            type: DataTypes.STRING,
            field: 'image_url'
        }
    }, {
        tableName: 'products',
        timestamps: true,
        underscored: true
    });
    Product.associate = function (models) {
        Product.belongsTo(models.User, {
            foreignKey: 'userId',
            as: 'user'
        });
    };
    return Product;
};
export default ProductModel;