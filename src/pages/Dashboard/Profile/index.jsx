import React from "react";
import { Form, Input, Select, Button, Row, Col, Upload, Typography, Divider } from "antd";
import { UploadOutlined } from "@ant-design/icons";

const { Option } = Select;
const { Title } = Typography;

const ProfilePage = () => {
    return (
        <div className="w-full p-4">
            <div className="bg-white rounded-2xl shadow p-5">
                <Row gutter={32}>
                    <Col md={6} className="flex! flex-col! items-center! gap-3! border-r border-gray-200">
                        <div className="w-48 h-48 bg-gray-100 rounded-xl flex items-center justify-center overflow-hidden shadow-sm">
                            <img src="/src/assets/doctor-hero.jpg" alt="Profile" className="w-full h-full object-cover" />
                        </div>
                        <div className="w-full! upload-full">
                            <Upload>
                                <Button type="primary" icon={<UploadOutlined />} block>
                                    Upload Image
                                </Button>
                            </Upload>
                        </div>
                        <Button danger block>Remove</Button>
                    </Col>

                    <Col md={18}>
                        <Form layout="vertical">
                            <Row gutter={16}>
                                <Col md={12}>
                                    <Form.Item label="Email">
                                        <Input placeholder="example@gmail.com" />
                                    </Form.Item>
                                </Col>
                                <Col md={12}>
                                    <Form.Item label="Phone Number">
                                        <Input placeholder="Phone Number" />
                                    </Form.Item>
                                </Col>

                                <Col md={12}>
                                    <Form.Item label="CNIC">
                                        <Input placeholder="Enter CNIC" />
                                    </Form.Item>
                                </Col>
                                <Col md={12}>
                                    <Form.Item label="Gender">
                                        <Select placeholder="Select Gender">
                                            <Option value="male">Male</Option>
                                            <Option value="female">Female</Option>
                                        </Select>
                                    </Form.Item>
                                </Col>

                                <Col md={12}>
                                    <Form.Item label="City">
                                        <Select placeholder="Select City">
                                            <Option value="lahore">Lahore</Option>
                                            <Option value="karachi">Karachi</Option>
                                            <Option value="islamabad">Islamabad</Option>
                                        </Select>
                                    </Form.Item>
                                </Col>
                                <Col md={12}>
                                    <Form.Item label="Clinic">
                                        <Input placeholder="Clinic" />
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Divider />

                            <Title level={4} className="text-primary! mb-4!">Change Password</Title>
                            <Row gutter={16}>
                                <Col md={12}>
                                    <Form.Item label="New Password" required>
                                        <Input.Password placeholder="New Password" />
                                    </Form.Item>
                                </Col>
                                <Col md={12}>
                                    <Form.Item label="Confirm Password" required>
                                        <Input.Password placeholder="Confirm Password" />
                                    </Form.Item>
                                </Col>
                            </Row>

                            <div className="flex justify-end">
                                <Button type="primary">Update Password</Button>
                            </div>
                        </Form>
                    </Col>
                </Row>
            </div>
        </div>
    );
};

export default ProfilePage;