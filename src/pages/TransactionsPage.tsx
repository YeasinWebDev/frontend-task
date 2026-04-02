import { useState } from "react";
import toast from "react-hot-toast";
import { MdSearch, MdArrowUpward, MdArrowDownward, MdChevronLeft, MdChevronRight, MdEdit, MdDelete, MdAdd } from "react-icons/md";
import { categories, ITEMS_PER_PAGE, transactionsData } from "../constant/transaction.constant";
import TransactionModal from "../components/TransactionModal";
import { useDarkMode } from "../hooks/useDarkMode";
import type { Transaction } from "../types/transaction.types";

const STORAGE_KEY = "finapp_transactions";

// Utility functions for localStorage
const getStoredTransactions = (): Transaction[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : transactionsData;
  } catch {
    return transactionsData;
  }
};

const saveTransactions = (transactions: Transaction[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  } catch (error) {
    console.error("Failed to save transactions to localStorage:", error);
  }
};

export default function TransactionsPage() {
  const role = localStorage.getItem("role");
  const { isDarkMode } = useDarkMode();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedType, setSelectedType] = useState<"all" | "income" | "expense">("all");
  const [sortField, setSortField] = useState<"date" | "amount">("date");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [currentPage, setCurrentPage] = useState(1);
  const [transactions, setTransactions] = useState<Transaction[]>(() => getStoredTransactions());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  const filteredTransactions = transactions.filter((t) => {
    const matchesSearch = t.description.toLowerCase().includes(searchTerm.toLowerCase()) || t.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || t.category === selectedCategory;
    const matchesType = selectedType === "all" || t.type === selectedType;
    return matchesSearch && matchesCategory && matchesType;
  });

  // Sorting
  filteredTransactions.sort((a, b) => {
    const aVal = sortField === "date" ? new Date(a.date).getTime() : a.amount;
    const bVal = sortField === "date" ? new Date(b.date).getTime() : b.amount;
    return sortOrder === "asc" ? aVal - bVal : bVal - aVal;
  });

  // Pagination
  const totalPages = Math.ceil(filteredTransactions.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedTransactions = filteredTransactions.slice(startIndex, endIndex);

  const toggleSort = (field: "date" | "amount") => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("desc");
    }
  };

  const handleFilterReset = () => {
    setSearchTerm("");
    setSelectedCategory("All");
    setSelectedType("all");
    setCurrentPage(1);
  };

  const handleAddTransaction = () => {
    setEditingTransaction(null);
    setIsModalOpen(true);
  };

  const handleEditTransaction = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleDeleteTransaction = (id: number) => {
    const updatedTransactions = transactions.filter((t) => t.id !== id);
    setTransactions(updatedTransactions);
    saveTransactions(updatedTransactions);
    toast.success("Transaction deleted successfully!");
  };

  const handleModalSubmit = (formData: Omit<Transaction, "id">) => {
    let updatedTransactions: Transaction[];

    if (editingTransaction) {
      // Update existing transaction
      updatedTransactions = transactions.map((t) => (t.id === editingTransaction.id ? { ...t, ...formData } : t));
      toast.success("Transaction updated successfully!");
    } else {
      // Add new transaction
      const newTransaction: Transaction = {
        id: Math.max(...transactions.map((t) => t.id), 0) + 1,
        ...formData,
      };
      updatedTransactions = [newTransaction, ...transactions];
      toast.success("Transaction added successfully!");
    }

    setTransactions(updatedTransactions);
    saveTransactions(updatedTransactions);
    setIsModalOpen(false);
  };

  return (
    <main className={`flex-1 overflow-auto p-4 md:p-6 lg:p-8 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className={`text-2xl font-bold ${isDarkMode ? 'text-gray-100' : 'text-gray-800'}`}>Transactions</h2>
          <div className="flex items-center gap-3">
            {/* Add Transaction Button - Admin Only */}
            {role === "admin" && (
              <button onClick={handleAddTransaction} className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium">
                <MdAdd className="w-5 h-5" />
                Add Transaction
              </button>
            )}
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative w-80">
            <MdSearch className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />
            <input
              type="text"
              placeholder="Search by description or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${isDarkMode ? 'bg-gray-800 border-gray-700 text-gray-100 placeholder-gray-500' : 'border-gray-300 bg-white text-gray-900'}`}
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex items- flex-wrap gap-4">
          {/* Category Filter */}
          <div>
            <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className={`md:w-50 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${isDarkMode ? 'bg-gray-800 border-gray-700 text-gray-100' : 'border-gray-300 bg-white text-gray-900'}`}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Type Filter */}
          <div>
            <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Type</label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value as "all" | "income" | "expense")}
              className={`md:w-50 cursor-pointer px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${isDarkMode ? 'bg-gray-800 border-gray-700 text-gray-100' : 'border-gray-300 bg-white text-gray-900'}`}
            >
              <option value="all">All</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>

          {/* Reset Button */}
            <button onClick={handleFilterReset} className={`w-full md:w-50 cursor-pointer lg:mt-7 px-4 py-2 rounded-lg transition ${isDarkMode ? 'bg-gray-800 text-gray-100' : 'bg-gray-500 text-white hover:bg-gray-600'}`}>
              Reset Filters
            </button>
        </div>
      </div>

      {/* Transactions Info */}
      <div className={`mb-4 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
        <span className="font-semibold">Total Transactions: {transactions.length}</span> | Showing {paginatedTransactions.length} of {filteredTransactions.length} filtered
      </div>

      {/* Transactions Table */}
      <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-md overflow-hidden`}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className={`${isDarkMode ? 'bg-gray-800 border-gray-600' : 'bg-gray-50 border-gray-200'} border-b`}>
              <tr>
                <th className={`px-4 py-3 text-left text-sm font-semibold ${isDarkMode ? 'text-gray-100' : 'text-gray-700'}`}>
                  <button onClick={() => toggleSort("date")} className={`flex items-center gap-2 hover:text-blue-600 ${isDarkMode ? 'text-gray-300' : ''}`}>
                    Date
                    {sortField === "date" && (sortOrder === "asc" ? <MdArrowUpward className="w-4 h-4" /> : <MdArrowDownward className="w-4 h-4" />)}
                  </button>
                </th>
                <th className={`px-4 py-3 text-left text-sm font-semibold ${isDarkMode ? 'text-gray-100' : 'text-gray-700'}`}>Description</th>
                <th className={`px-4 py-3 text-left text-sm font-semibold ${isDarkMode ? 'text-gray-100' : 'text-gray-700'}`}>Category</th>
                <th className={`px-4 py-3 text-left text-sm font-semibold ${isDarkMode ? 'text-gray-100' : 'text-gray-700'}`}>Type</th>
                <th className={`px-4 py-3 text-left text-sm font-semibold ${isDarkMode ? 'text-gray-100' : 'text-gray-700'}`}>
                  <button onClick={() => toggleSort("amount")} className={`flex items-center gap-2 hover:text-blue-600 ${isDarkMode ? 'text-gray-300' : ''}`}>
                    Amount
                    {sortField === "amount" && (sortOrder === "asc" ? <MdArrowUpward className="w-4 h-4" /> : <MdArrowDownward className="w-4 h-4" />)}
                  </button>
                </th>
                {role === "admin" && <th className={`px-4 py-3 text-left text-sm font-semibold ${isDarkMode ? 'text-gray-100' : 'text-gray-700'}`}>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {paginatedTransactions.map((transaction) => (
                <tr key={transaction.id} className={`border-b ${isDarkMode ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-200 hover:bg-gray-50'} transition`}>
                  <td className={`px-4 py-3 text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{transaction.date}</td>
                  <td className={`px-4 py-3 text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{transaction.description}</td>
                  <td className="px-4 py-3 text-sm">
                    <span className={`${isDarkMode ? 'bg-blue-900 text-blue-300' : 'bg-blue-100 text-blue-700'} px-2 py-1 rounded text-xs font-medium`}>{transaction.category}</span>
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <span className={`flex items-center gap-1 font-medium ${transaction.type === "income" ? "text-green-600" : "text-red-600"}`}>
                      {transaction.type === "income" ? <MdArrowDownward /> : <MdArrowUpward />}
                      {transaction.type}
                    </span>
                  </td>
                  <td className={`px-4 py-3 text-sm font-bold ${transaction.type === "income" ? "text-green-600" : "text-red-600"}`}>
                    {transaction.type === "income" ? "+" : "-"}${transaction.amount}
                  </td>
                  {role === "admin" && (
                    <td className="px-4 py-3 text-sm">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEditTransaction(transaction)}
                          className="flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 hover:bg-blue-200 rounded transition font-medium text-xs"
                        >
                          <MdEdit className="w-4 h-4" />
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteTransaction(transaction.id)}
                          className="flex items-center gap-1 px-2 py-1 bg-red-100 text-red-700 hover:bg-red-200 rounded transition font-medium text-xs"
                        >
                          <MdDelete className="w-4 h-4" />
                          Delete
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredTransactions.length === 0 && (
          <div className={`text-center py-8 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            <p>No transactions found</p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {filteredTransactions.length > 0 && (
        <div className="mt-6 flex items-center justify-between flex-col gap-4 md:flex-row">
          <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Page <span className="font-semibold">{currentPage}</span> of <span className="font-semibold">{totalPages}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className={`flex items-center gap-1 px-3 py-2 cursor-pointer rounded-lg hover:disabled:opacity-50 disabled:cursor-not-allowed transition ${isDarkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
            >
              <MdChevronLeft className="w-5 h-5" />
              Previous
            </button>
            <div className="flex gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-3 py-2 rounded-lg font-medium transition cursor-pointer ${
                    currentPage === page ? "bg-blue-600 text-white" : isDarkMode ? "bg-gray-700 text-gray-300 hover:bg-gray-600" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className={`flex items-center gap-1 px-3 py-2 rounded-lg hover:disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed transition ${isDarkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
            >
              Next
              <MdChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Transaction Modal */}
      <TransactionModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingTransaction(null);
        }}
        onSubmit={handleModalSubmit}
        initialData={editingTransaction || undefined}
        isEditMode={!!editingTransaction}
      />
    </main>
  );
}
