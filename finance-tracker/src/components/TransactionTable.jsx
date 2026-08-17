import { useState } from "react";

import {
  Table,
  Input,
  Select,
  Button,
  Space,
  Popconfirm,
} from "antd";

function TransactionTable({
  transactions,
  onEdit,
  onDelete,
}) {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  const filteredTransactions = transactions.filter(
    (transaction) => {
      const matchesName =
        transaction.name
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesType =
        typeFilter === "all" ||
        transaction.type === typeFilter;

      return matchesName && matchesType;
    }
  );

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },

    {
      title: "Type",
      dataIndex: "type",
      key: "type",
      render: (type) =>
        type.charAt(0).toUpperCase() +
        type.slice(1),
    },

    {
      title: "Category",
      dataIndex: "category",
      key: "category",
    },

    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",

      sorter: (a, b) =>
        Number(a.amount) - Number(b.amount),

      render: (amount) =>
        `₹${Number(amount).toLocaleString("en-IN")}`,
    },

    {
      title: "Date",
      dataIndex: "date",
      key: "date",

      sorter: (a, b) =>
        new Date(a.date) -
        new Date(b.date),
    },

    {
      title: "Action",
      key: "action",

      render: (_, record) => (
        <Space>

          <Button
            onClick={() => onEdit(record)}
          >
            Edit
          </Button>

          <Popconfirm
            title="Delete this transaction?"
            onConfirm={() =>
              onDelete(record.id)
            }
          >
            <Button danger>
              Delete
            </Button>
          </Popconfirm>

        </Space>
      ),
    },
  ];

  return (
    <div>

      <div className="table-filters">

        <Input
          placeholder="Search by name"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <Select
          value={typeFilter}
          onChange={setTypeFilter}
          options={[
            {
              value: "all",
              label: "All",
            },
            {
              value: "income",
              label: "Income",
            },
            {
              value: "expense",
              label: "Expenses",
            },
          ]}
        />

      </div>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={filteredTransactions}
        pagination={{
          pageSize: 5,
        }}
      />

    </div>
  );
}

export default TransactionTable;