import { useState } from "react";
import { Form, Input, Select, Button, Table, Typography } from "antd";
import { PlusOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;
const { Option } = Select;

const InitialAssessment = ({ form, }) => {
    const [rows, setRows] = useState([]);

    const addRow = () => {
        const values = form.getFieldValue() || {};
        if (!values?.complaint) {
            form.setFields([{ name: ["complaint"], errors: ["Please enter complaint before adding."] },])
            return
        }
        setRows((r) => [...r, { key: Date.now(), ...values, date: new Date().toLocaleString() }]);
    };

    const columns = [
        { title: "Sr#", dataIndex: "sr", render: (_, __, index) => index + 1, width: 60 },
        { title: "Complaint", dataIndex: "complaint" },
        { title: "Duration", dataIndex: "duration", width: 90 },
        { title: "Unit", dataIndex: "unit", width: 90 },
        { title: "Type", dataIndex: "type", width: 120 },
        { title: "Onset", dataIndex: "onset", width: 120 },
        { title: "Progression", dataIndex: "progression", width: 130 },
        { title: "Variability", dataIndex: "variability", width: 130 },
        { title: "Date", dataIndex: "date", width: 180 },
    ];

    return (
        <div className="space-y-6">
            <div>
                <Title level={4} className="m-0">Initial Assessment</Title>
                <Text type="secondary" className="text-sm">Enter Patient Initial Assessment.</Text>
            </div>

            <div>
                <Form layout="vertical" form={form}>
                    <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
                        <Form.Item label="Complaint" name="complaint">
                            <Input placeholder="Complaint" />
                        </Form.Item>

                        <Form.Item label="Duration" name="duration" normalize={(value) => window.onlyNumber(value)}>
                            <Input placeholder="Duration" />
                        </Form.Item>

                        <Form.Item label="Unit" name="unit" >
                            <Select placeholder="Unit">
                                <Option value="Hours">Hours</Option>
                                <Option value="Days">Days</Option>
                                <Option value="Weeks">Weeks</Option>
                            </Select>
                        </Form.Item>

                        <Form.Item label="Type" name="type">
                            <Select placeholder="Type">
                                <Option value="Chief">Chief</Option>
                                <Option value="Associative">Associative</Option>
                            </Select>
                        </Form.Item>

                        <Form.Item label="Onset" name="onset"normalize={(value) => window.onlyNumber(value)}>
                            <Select placeholder="Onset">
                                <Option value="Sudden">Sudden</Option>
                                <Option value="Gradual">Gradual</Option>
                            </Select>
                        </Form.Item>

                        <Form.Item label="Progression" name="progression">
                            <Input placeholder="Progression" />
                        </Form.Item>

                        <Form.Item label="Variability" name="variability">
                            <Input placeholder="Variability" />
                        </Form.Item>
                    </div>

                    <Button type="primary" icon={<PlusOutlined />} onClick={addRow}>Add Complaint</Button>
                </Form>
            </div>

            <div>
                <Title level={5}>History of Presenting Complaints</Title>
                <Table columns={columns} dataSource={rows} pagination={false} bordered />
            </div>
        </div>
    );
};

export default InitialAssessment;