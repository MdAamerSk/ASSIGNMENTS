import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Product name is required"],
            trim: true,
            minlength: [2, "Product name must be at least 2 characters"],
            maxlength: [120, "Product name cannot exceed 120 characters"]
        },
        description: {
            type: String,
            required: [true, "Product description is required"],
            trim: true,
            minlength: [10, "Product description must be at least 10 characters"],
            maxlength: [2000, "Product description cannot exceed 2000 characters"]
        },
        price: {
            type: Number,
            required: [true, "Product price is required"],
            min: [0, "Product price cannot be negative"]
        },
        category: {
            type: String,
            required: [true, "Product category is required"],
            trim: true
        },
        stock: {
            type: Number,
            default: 0,
            min: [0, "Stock cannot be negative"]
        },
        images: {
            type: [String],
            default: []
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "users",
            required: true
        }
    },
    { timestamps: true }
);

const productModel = mongoose.model("products", productSchema);

export default productModel;
