import { useState } from "react";
import { Input, Button, List, Card, Typography } from "antd";
import {
  PlusOutlined,
  DeleteOutlined,
  CheckCircleOutlined,
  EditOutlined,
  SaveOutlined,
} from "@ant-design/icons";
import "antd/dist/reset.css";
import { Modal } from "antd";

const { Title, Text } = Typography;

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState("");

  // Add Todo
  function handleAdd() {
    if (task.trim() === "") return;

    setTodos([...todos, task]);
    setTask("");
  }

  // Delete Todo
  function handleDelete(indexToDelete) {
    setTodos(
      todos.filter((_, index) => index !== indexToDelete)
    );
  }
  function showDeleteConfirm(index) {
  Modal.confirm({
    title: "Are you sure you want to delete this task?",
    content: "This action cannot be undone.",
    okText: "Yes, Delete",
    okType: "danger",
    cancelText: "Cancel",

    onOk() {
      handleDelete(index);
    },
  });
}

  // Start Editing
  function handleEdit(index, item) {
    setEditIndex(index);
    setEditText(item);
  }

  // Save Updated Todo
  function handleUpdate(index) {
    const updatedTodos = todos.map((todo, i) =>
      i === index ? editText : todo
    );

    setTodos(updatedTodos);

    setEditIndex(null);
    setEditText("");
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f7fb",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <Card
        style={{
          width: 450,
          borderRadius: "20px",
          background: "white",
          boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
          border: "none",
        }}
      >
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 25 }}>
          <Title level={2} style={{ marginBottom: 5 }}>
            Todo App
          </Title>

          <Text type="secondary">
            Organize your daily tasks
          </Text>
        </div>

        {/* Input + Add Button */}
        <div
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "20px",
          }}
        >
          <Input
            placeholder="Enter task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onPressEnter={handleAdd}
            style={{
              height: "45px",
              borderRadius: "10px",
            }}
          />

          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleAdd}
            style={{
              height: "45px",
              borderRadius: "10px",
              padding: "0 20px",
              fontWeight: "bold",
            }}
          >
            Add
          </Button>
        </div>

        {/* Todo List */}
        <List
          bordered
          dataSource={todos}
          locale={{
            emptyText: "No tasks added yet",
          }}
          style={{
            borderRadius: "12px",
            overflow: "hidden",
          }}
          renderItem={(item, index) => (
            <List.Item
              style={{
                padding: "14px 16px",
              }}
              actions={[
                editIndex === index ? (
                  <Button
                    type="primary"
                    icon={<SaveOutlined />}
                    onClick={() => handleUpdate(index)}
                  >
                    Save
                  </Button>
                ) : (
                  <Button
                    type="primary"
                    icon={<EditOutlined />}
                    onClick={() =>
                      handleEdit(index, item)
                    }
                  >
                    Edit
                  </Button>
                ),

                <Button
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() => showDeleteConfirm(index)}
                >
                  Delete
                </Button>,
              ]}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  width: "100%",
                }}
              >
                <CheckCircleOutlined
                  style={{ color: "#22c55e" }}
                />

                {editIndex === index ? (
                  <Input
                    value={editText}
                    onChange={(e) =>
                      setEditText(e.target.value)
                    }
                  />
                ) : (
                  <Text style={{ fontSize: "15px" }}>
                    {item}
                  </Text>
                )}
              </div>
            </List.Item>
          )}
        />
      </Card>
    </div>
  );
}

export default App;