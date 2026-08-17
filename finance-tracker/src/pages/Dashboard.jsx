import { useEffect, useMemo, useState } from "react";

import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  where,
  serverTimestamp,
} from "firebase/firestore";

import {
  Card,
  Row,
  Col,
  Statistic,
  Button,
  Spin,
  message,
} from "antd";

import {
  PlusOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from "@ant-design/icons";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import {
  onAuthStateChanged,
} from "firebase/auth";

import { auth, db } from "../firebase";

import Navbar from "../components/Navbar";
import TransactionModal from "../components/TransactionModal";
import TransactionTable from "../components/TransactionTable";

function Dashboard() {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] =
    useState(null);

  // Check Firebase login state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (currentUser) => {
        setUser(currentUser);
        setAuthLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  // Fetch user's transactions
  useEffect(() => {
    if (!user) {
      setTransactions([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    const transactionsRef = collection(
      db,
      "transactions"
    );

    const q = query(
      transactionsRef,
      where("userId", "==", user.uid)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const transactionData =
          snapshot.docs.map((document) => ({
            id: document.id,
            ...document.data(),
          }));

        setTransactions(transactionData);
        setLoading(false);
      },
      (error) => {
        console.error(error);
        message.error(
          "Could not load transactions."
        );
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  const totalIncome = useMemo(() => {
    return transactions
      .filter(
        (transaction) =>
          transaction.type === "income"
      )
      .reduce(
        (total, transaction) =>
          total + Number(transaction.amount),
        0
      );
  }, [transactions]);

  const totalExpense = useMemo(() => {
    return transactions
      .filter(
        (transaction) =>
          transaction.type === "expense"
      )
      .reduce(
        (total, transaction) =>
          total + Number(transaction.amount),
        0
      );
  }, [transactions]);

  const balance = totalIncome - totalExpense;

  const chartData = [
    {
      name: "Income",
      amount: totalIncome,
    },
    {
      name: "Expenses",
      amount: totalExpense,
    },
  ];

  const categoryData = useMemo(() => {
    const categories = {};

    transactions
      .filter(
        (transaction) =>
          transaction.type === "expense"
      )
      .forEach((transaction) => {
        categories[transaction.category] =
          (categories[transaction.category] || 0) +
          Number(transaction.amount);
      });

    return Object.entries(categories).map(
      ([name, value]) => ({
        name,
        value,
      })
    );
  }, [transactions]);

  // Add transaction
  const handleAddTransaction = async (
    transaction
  ) => {
    try {
      await addDoc(
        collection(db, "transactions"),
        {
          ...transaction,
          userId: user.uid,
          createdAt: serverTimestamp(),
        }
      );

      message.success(
        "Transaction added successfully."
      );

      setModalOpen(false);
    } catch (error) {
      console.error(error);

      message.error(
        "Failed to add transaction."
      );
    }
  };

  // Edit transaction
  const handleEditTransaction = async (
    transaction
  ) => {
    try {
      const transactionRef = doc(
        db,
        "transactions",
        transaction.id
      );

      const {
        id,
        userId,
        createdAt,
        ...updatedData
      } = transaction;

      await updateDoc(
        transactionRef,
        updatedData
      );

      message.success(
        "Transaction updated."
      );

      setModalOpen(false);
      setEditingTransaction(null);

    } catch (error) {
      console.error(error);

      message.error(
        "Failed to update transaction."
      );
    }
  };

  // Delete transaction
  const handleDeleteTransaction = async (
    id
  ) => {
    try {
      await deleteDoc(
        doc(db, "transactions", id)
      );

      message.success(
        "Transaction deleted."
      );

    } catch (error) {
      console.error(error);

      message.error(
        "Failed to delete transaction."
      );
    }
  };

  const handleSubmitTransaction = async (
    transaction
  ) => {
    if (editingTransaction) {
      await handleEditTransaction({
        ...editingTransaction,
        ...transaction,
      });
    } else {
      await handleAddTransaction(
        transaction
      );
    }
  };

  // Wait for Firebase to determine login state
  if (authLoading) {
    return (
      <div className="dashboard-loading">
        <Spin size="large" />
      </div>
    );
  }

  // User isn't logged in
  if (!user) {
    window.location.href = "/login";
    return null;
  }

  // Loading transactions
  if (loading) {
    return (
      <div className="dashboard-loading">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div className="dashboard-page">

      <Navbar />

      <main className="dashboard">

        <div className="dashboard-title">

          <div>
            <h1>Dashboard</h1>

            <p>
              Manage your personal finances
            </p>
          </div>

          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => {
              setEditingTransaction(null);
              setModalOpen(true);
            }}
          >
            Add Transaction
          </Button>

        </div>

        {/* Statistics */}

        <Row
          gutter={[20, 20]}
          className="statistics"
        >

          <Col xs={24} md={8}>
            <Card>
              <Statistic
                title="Balance"
                value={balance}
                precision={2}
                prefix="₹"
              />
            </Card>
          </Col>

          <Col xs={24} md={8}>
            <Card>
              <Statistic
                title="Income"
                value={totalIncome}
                precision={2}
                prefix="₹"
                valueStyle={{
                  color: "#16a34a",
                }}
              />
            </Card>
          </Col>

          <Col xs={24} md={8}>
            <Card>
              <Statistic
                title="Expenses"
                value={totalExpense}
                precision={2}
                prefix="₹"
                valueStyle={{
                  color: "#dc2626",
                }}
              />
            </Card>
          </Col>

        </Row>

        {/* Charts */}

        <Row
          gutter={[20, 20]}
          className="charts"
        >

          <Col xs={24} md={14}>
            <Card title="Financial Statistics">

              <div className="chart-container">

                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >
                  <BarChart data={chartData}>

                    <XAxis dataKey="name" />

                    <YAxis />

                    <Tooltip />

                    <Bar
                      dataKey="amount"
                      fill="#1677ff"
                    />

                  </BarChart>
                </ResponsiveContainer>

              </div>

            </Card>
          </Col>

          <Col xs={24} md={10}>
            <Card title="All Expenses">

              <div className="chart-container">

                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >
                  <PieChart>

                    <Pie
                      data={categoryData}
                      dataKey="value"
                      nameKey="name"
                      outerRadius={100}
                      label
                    >
                      {categoryData.map(
                        (_, index) => (
                          <Cell
                            key={index}
                            fill={
                              [
                                "#1677ff",
                                "#52c41a",
                                "#faad14",
                                "#ff4d4f",
                                "#722ed1",
                                "#13c2c2",
                              ][
                                index % 6
                              ]
                            }
                          />
                        )
                      )}
                    </Pie>

                    <Tooltip />

                  </PieChart>
                </ResponsiveContainer>

              </div>

            </Card>
          </Col>

        </Row>

        {/* Transactions */}

        <Card
          title="History Transaction"
          className="transactions-card"
        >

          <TransactionTable
            transactions={transactions}
            onEdit={(transaction) => {
              setEditingTransaction(
                transaction
              );
              setModalOpen(true);
            }}
            onDelete={
              handleDeleteTransaction
            }
          />

        </Card>

      </main>

      <TransactionModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingTransaction(null);
        }}
        onSubmit={
          handleSubmitTransaction
        }
        editingTransaction={
          editingTransaction
        }
      />

    </div>
  );
}

export default Dashboard;