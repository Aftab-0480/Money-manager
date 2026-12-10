
const Transaction = require("../models/Transaction");
const { redisClient } = require("../config/redis");

// Helper function to invalidate a user's summary cache
const invalidateSummaryCache = async (userId) => {
  try {
    const cacheKey = `summary:${userId}`;
    await redisClient.del(cacheKey);
    console.log("Summary cache invalidated");
  } catch (err) {
    console.error("Redis cache invalidation error:", err);
  }
};

// ADD TRANSACTION
const addTransaction = async (req, res) => {
  try {
    const { type, amount, category, note, date } = req.body;
    const userId = req.user.id;

    if (!type || !amount || !category) {
      return res.status(400).json({
        message: "Required fields missing",
      });
    }

    if (!["income", "expense"].includes(type)) {
      return res.status(400).json({
        message: "Invalid transaction type",
      });
    }

    const transaction = await Transaction.create({
      user: userId,
      type,
      amount,
      category,
      note,
      date,
    });

    await invalidateSummaryCache(userId);

    return res.status(201).json({
      message: "Transaction added successfully",
      transaction,
    });

  } catch (err) {
    console.error("ADD TRANSACTION ERROR:", err);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
};

// GET ALL TRANSACTIONS
const getTransactions = async (req, res) => {
  try {
    const userId = req.user.id;

    const transactions = await Transaction.find({
      user: userId,
    });

    return res.status(200).json(transactions);

  } catch (err) {
    console.error("GET TRANSACTIONS ERROR:", err);

    return res.status(500).json({
      error: "Internal Server Error",
    });
  }
};

// GET SINGLE TRANSACTION
const getSingleTransaction = async (req, res) => {
  try {
    const transactionId = req.params.id;
    const userId = req.user.id;

    const transaction = await Transaction.findById(transactionId);

    if (!transaction) {
      return res.status(404).json({
        message: "Transaction not found",
      });
    }

    if (transaction.user.toString() !== userId.toString()) {
      return res.status(403).json({
        message: "Unauthorized access",
      });
    }

    return res.status(200).json(transaction);

  } catch (err) {
    console.error("GET SINGLE TRANSACTION ERROR:", err);

    return res.status(500).json({
      error: "Internal Server Error",
    });
  }
};

// UPDATE TRANSACTION
const updateTransaction = async (req, res) => {
  try {
    const transactionId = req.params.id;
    const userId = req.user.id;
    const updatedTransaction = req.body;

    const response = await Transaction.findOneAndUpdate(
      {
        _id: transactionId,
        user: userId,
      },
      updatedTransaction,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!response) {
      return res.status(404).json({
        error: "Transaction not found",
      });
    }

    await invalidateSummaryCache(userId);

    return res.status(200).json(response);

  } catch (err) {
    console.error("UPDATE TRANSACTION ERROR:", err);

    return res.status(500).json({
      error: "Internal Server Error",
    });
  }
};

// DELETE TRANSACTION
const deleteTransaction = async (req, res) => {
  try {
    const transactionId = req.params.id;
    const userId = req.user.id;

    const transaction = await Transaction.findOneAndDelete({
      _id: transactionId,
      user: userId,
    });

    if (!transaction) {
      return res.status(404).json({
        error: "Transaction not found",
      });
    }

    await invalidateSummaryCache(userId);

    return res.status(200).json({
      message: "Transaction Deleted Successfully",
    });

  } catch (err) {
    console.error("DELETE TRANSACTION ERROR:", err);

    return res.status(500).json({
      error: "Internal Server Error",
    });
  }
};

// GET TRANSACTION SUMMARY WITH REDIS CACHING
const getSummary = async (req, res) => {
  try {
    const userId = req.user.id;
    const cacheKey = `summary:${userId}`;

    let cachedSummary = null;

    // Check Redis cache
    try {
      cachedSummary = await redisClient.get(cacheKey);
    } catch (err) {
      console.error("Redis read error:", err);
    }

    // Cache HIT
    if (cachedSummary) {
      console.log("Redis Cache HIT");
      return res.status(200).json(JSON.parse(cachedSummary));
    }

    // Cache MISS
    console.log("Redis Cache MISS");

    const transactions = await Transaction.find({
      user: userId,
    });

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach((transaction) => {
      if (transaction.type === "income") {
        totalIncome += transaction.amount;
      } else if (transaction.type === "expense") {
        totalExpense += transaction.amount;
      }
    });

    const balance = totalIncome - totalExpense;

    const summary = {
      totalIncome,
      totalExpense,
      balance,
    };

    // Store summary in Redis for 60 seconds
    try {
      await redisClient.set(
        cacheKey,
        JSON.stringify(summary),
        { EX: 60 }
      );
    } catch (err) {
      console.error("Redis write error:", err);
    }

    return res.status(200).json(summary);

  } catch (err) {
    console.error("GET SUMMARY ERROR:", err);

    return res.status(500).json({
      error: "Internal Server Error",
    });
  }
};

module.exports = {
  addTransaction,
  getTransactions,
  getSingleTransaction,
  getSummary,
  updateTransaction,
  deleteTransaction,
};
