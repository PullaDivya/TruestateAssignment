import Transaction from "../models/Transaction.js";

// GET transactions with pagination, sorting, search, and filters
export const getTransactions = async (req, res) => {
  try {
    const { page = 1, limit = 10, sortField = "createdAt", sortOrder = "desc", search = "", filters = "{}" } = req.query;

    const parsedFilters = JSON.parse(filters);

    // Build query
    const query = {};

    // Full-text search on Customer Name & Phone Number
    if (search) {
      query.$or = [
        { CustomerName: { $regex: search, $options: "i" } },
        { PhoneNumber: { $regex: search, $options: "i" } },
      ];
    }

    // Apply filters (multi-select)
    for (const key in parsedFilters) {
      if (parsedFilters[key].length) query[key] = { $in: parsedFilters[key] };
    }

    // Count total
    const total = await Transaction.countDocuments(query);

    // Fetch with pagination and sorting
    const transactions = await Transaction.find(query)
      .sort({ [sortField]: sortOrder === "asc" ? 1 : -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    res.json({
      transactions,
      page: parseInt(page),
      totalPages: Math.ceil(total / limit),
      total,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST new transaction
export const addTransaction = async (req, res) => {
  try {
    const transaction = new Transaction(req.body);
    const savedTransaction = await transaction.save();
    res.status(201).json(savedTransaction);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE transaction by ID
export const deleteTransaction = async (req, res) => {
  try {
    const deleted = await Transaction.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Transaction not found" });
    res.json({ message: "Transaction deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


