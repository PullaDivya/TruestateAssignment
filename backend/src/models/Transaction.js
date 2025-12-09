import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    customerName: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    age: { type: Number },
    customerRegion: { type: String },
    customerType: { type: String },
    productID: { type: String },
    productName: { type: String },
    brand: { type: String },
    productCategory: { type: String },
    tags: { type: [String], default: [] },
    quantity: { type: Number },
    pricePerUnit: { type: Number },
    discountPercentage: { type: Number },
    totalAmount: { type: Number },
    finalAmount: { type: Number },
    paymentMethod: { type: String },
    orderStatus: { type: String },
    deliveryType: { type: String },
    storeID: { type: String },
    storeLocation: { type: String },
    salespersonID: { type: String },
    employeeName: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Transaction", transactionSchema);

