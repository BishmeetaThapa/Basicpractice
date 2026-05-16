import { useState } from "react";
import { Input, Button, List, Card, Typography } from "antd";
import {
  PlusOutlined,
  DeleteOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";
import "antd/dist/reset.css";

const { Title, Text } = Typography;

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  function handleAdd() {
    if (task.trim() === "") return;

    setTodos([...todos, task]);
    setTask("");
  }

  function handleDelete(indexToDelete) {
    setTodos(todos.filter((_, index) => index !== indexToDelete));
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
        <div style={{ textAlign: "center", marginBottom: 25 }}>
          <Title level={2} style={{ marginBottom: 5 }}>
            Todo App
          </Title>

          <Text type="secondary">
            Organize your daily tasks
          </Text>
        </div>

        {/* Input + Button */}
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
                <Button
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() => handleDelete(index)}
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
                }}
              >
                <CheckCircleOutlined style={{ color: "#22c55e" }} />

                <Text style={{ fontSize: "15px" }}>
                  {item}
                </Text>
              </div>
            </List.Item>
          )}
        />
      </Card>
    </div>
  );
}

export default App;