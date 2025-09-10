"use client";

import { Form, Input, Button, DatePicker, Radio, Select, Card } from "antd";

export default function StudentRegistrationForm() {
  const [form] = Form.useForm();
  const { Option } = Select;

  const onFinish = (values) => {
    console.log("Form Data:", values);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "#f0f2f5" }}>
      <Card
        title="📚 Student Registration Form"
        bordered={false}
        style={{
          width: 500,
          borderRadius: "16px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
        }}
        headStyle={{
          fontSize: "20px",
          textAlign: "center",
          background: "#1677ff",
          color: "#fff",
          borderRadius: "16px 16px 0 0",
        }}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
        >
          {/* Full Name */}
          <Form.Item
            label="Full Name"
            name="fullName"
            rules={[{ required: true, message: "Please enter your full name!" }]}
          >
            <Input placeholder="Enter full name" />
          </Form.Item>

          {/* Email */}
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Please enter your email!" },
              { type: "email", message: "Please enter a valid email address!" },
            ]}
          >
            <Input placeholder="Enter email" />
          </Form.Item>

          {/* Date of Birth */}
          <Form.Item
            label="Date of Birth"
            name="dob"
            rules={[{ required: true, message: "Please select your date of birth!" }]}
          >
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>

          {/* Gender */}
          <Form.Item
            label="Gender"
            name="gender"
            rules={[{ required: true, message: "Please select your gender!" }]}
          >
            <Radio.Group>
              <Radio value="Male">Male</Radio>
              <Radio value="Female">Female</Radio>
            </Radio.Group>
          </Form.Item>

          {/* Grade */}
          <Form.Item
            label="Grade"
            name="grade"
            rules={[{ required: true, message: "Please select your grade!" }]}
          >
            <Select placeholder="Select grade">
              <Option value="X">X</Option>
              <Option value="XI">XI</Option>
              <Option value="XII">XII</Option>
            </Select>
          </Form.Item>

          {/* Extracurricular */}
          <Form.Item
            label="Extracurricular Activity"
            name="activity"
            rules={[{ required: true, message: "Please select an activity!" }]}
          >
            <Select placeholder="Select activity">
              <Option value="Basketball">Basketball</Option>
              <Option value="Futsal">Futsal</Option>
              <Option value="Music">Music</Option>
              <Option value="Flag Raising Team">Flag Raising Team</Option>
            </Select>
          </Form.Item>

          {/* Submit Button */}
          <Form.Item>
            <Button type="primary" htmlType="submit" block size="large" style={{ borderRadius: "8px" }}>
              Register
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}
