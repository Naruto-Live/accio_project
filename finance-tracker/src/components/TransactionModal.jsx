import { useEffect, useState } from "react";

import {
  Modal,
  Input,
  Select,
  DatePicker,
  InputNumber,
} from "antd";

const { TextArea } = Input;

function TransactionModal({
  open,
  onClose,
  onSubmit,
  editingTransaction,
}) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState(null);
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState(null);
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (editingTransaction) {
      setName(editingTransaction.name);
      setAmount(editingTransaction.amount);
      setType(editingTransaction.type);
      setCategory(editingTransaction.category);
      setDescription(editingTransaction.description || "");
    } else {
      setName("");
      setAmount(null);
      setType("expense");
      setCategory("");
      setDate(null);
      setDescription("");
    }
  }, [editingTransaction, open]);

  const handleSubmit = () => {
    if (!name || !amount || !category) {
      return;
    }

    onSubmit({
      name,
      amount,
      type,
      category,
      description,
      date: date
        ? date.format("YYYY-MM-DD")
        : new Date().toISOString().split("T")[0],
    });
  };

  return (
    <Modal
      title={
        editingTransaction
          ? "Edit Transaction"
          : "Add Transaction"
      }
      open={open}
      onCancel={onClose}
      onOk={handleSubmit}
      okText={editingTransaction ? "Update" : "Add"}
    >

      <Input
        placeholder="Transaction name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ marginBottom: 15 }}
      />

      <InputNumber
        placeholder="Amount"
        value={amount}
        onChange={setAmount}
        style={{
          width: "100%",
          marginBottom: 15,
        }}
      />

      <Select
        value={type}
        onChange={setType}
        style={{
          width: "100%",
          marginBottom: 15,
        }}
        options={[
          {
            value: "expense",
            label: "Expense",
          },
          {
            value: "income",
            label: "Income",
          },
        ]}
      />

      <Select
        placeholder="Category"
        value={category || undefined}
        onChange={setCategory}
        style={{
          width: "100%",
          marginBottom: 15,
        }}
        options={[
          {
            value: "Food",
            label: "Food",
          },
          {
            value: "Shopping",
            label: "Shopping",
          },
          {
            value: "Transport",
            label: "Transport",
          },
          {
            value: "Bills",
            label: "Bills",
          },
          {
            value: "Salary",
            label: "Salary",
          },
          {
            value: "Other",
            label: "Other",
          },
        ]}
      />

      <DatePicker
        onChange={setDate}
        style={{
          width: "100%",
          marginBottom: 15,
        }}
      />

      <TextArea
        placeholder="Description"
        value={description}
        onChange={(e) =>
          setDescription(e.target.value)
        }
      />

    </Modal>
  );
}

export default TransactionModal;