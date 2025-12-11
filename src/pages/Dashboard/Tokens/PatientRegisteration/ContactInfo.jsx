import { Form, Input, Select, Typography } from "antd";

const { Option } = Select;
const { Title, Text } = Typography;

const cityOptions = [{ label: "Faisalabad", value: "Faisalabad" }, { label: "Lahore", value: "Lahore" }, { label: "Karachi", value: "Karachi" }, { label: "Islamabad", value: "Islamabad" }, { label: "Rawalpindi", value: "Rawalpindi" }];

const ContactInfo = ({ form }) => {
    return (
        <div className="space-y-6">
            <div>
                <Title level={4} className="m-0">Contact Information</Title>
                <Text type="secondary" className="text-sm">Enter Patient Contact Details.</Text>
            </div>
            <Form layout="vertical" form={form}>

                <div className="grid grid-cols-3 gap-4">
                    <Form.Item label="Country" name="country" rules={[{ required: true, message: "Select country" }]}>
                        <Select placeholder="Select country" allowClear>
                            <Option value="Pakistan">Pakistan</Option>
                        </Select>
                    </Form.Item>

                    <Form.Item label="City" name="city" rules={[{ required: true, message: "Select city" }]}>
                        <Select placeholder="Select city" options={cityOptions} allowClear />
                    </Form.Item>

                    <Form.Item label="Contact No" name="contactNo" normalize={(value) => window.onlyNumber(value)} rules={[{ required: true, message: "Enter contact number" }, window.verify.phone]}>
                        <Input placeholder="0305-1656546" maxLength={12} />
                    </Form.Item>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Form.Item label="Alternate Phone" name="alternatePhone" normalize={(value) => window.onlyNumber(value)} rules={[window.verify.phone]}>
                        <Input placeholder="Alternate phone number" maxLength={12} />
                    </Form.Item>

                    <Form.Item label="Address" name="address" rules={[{ required: true, message: "Enter address" }]}>
                        <Input.TextArea placeholder="Enter address" />
                    </Form.Item>
                </div>
            </Form>
        </div>
    );
};

export default ContactInfo;