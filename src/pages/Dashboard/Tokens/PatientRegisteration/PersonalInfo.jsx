import { Form, Input, DatePicker, Radio, Typography } from "antd";
import { UserOutlined, MailOutlined, CalendarOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;

const PersonalInfo = ({ form }) => {
    return (
        <div className="space-y-6">
            <div>
                <Title level={4} className="m-0">Personal Information</Title>
                <Text type="secondary" className="text-sm">Enter Patient Personal Details.</Text>
            </div>

            <Form layout="vertical" form={form}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Form.Item label="First Name" name="firstName" rules={[{ required: true, message: "Please enter first name" }]}>
                        <Input placeholder="First Name" prefix={<UserOutlined />} />
                    </Form.Item>

                    <Form.Item label="Last Name" name="lastName" rules={[{ required: true, message: "Please enter last name" }]}>
                        <Input placeholder="Last Name" prefix={<UserOutlined />} />
                    </Form.Item>

                    <Form.Item label="CNIC" name="cnic" normalize={(value) => window.onlyNumber(value)} rules={[window.verify.cnic]}>
                        <Input placeholder="33301-3434066-5" />
                    </Form.Item>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <Form.Item label="Date of Birth" name="dob" rules={[{ required: true, message: "Please select DOB" }]}>
                        <DatePicker className="w-full" placeholder="Select date" suffixIcon={<CalendarOutlined />} />
                    </Form.Item>

                    <Form.Item label="Days" name="days" normalize={(value) => window.onlyNumber(value)} >
                        <Input type="number" placeholder="0" />
                    </Form.Item>

                    <Form.Item label="Months" name="months" normalize={(value) => window.onlyNumber(value)}>
                        <Input type="number" placeholder="0" />
                    </Form.Item>

                    <Form.Item label="Years" name="years" normalize={(value) => window.onlyNumber(value)}>
                        <Input type="number" placeholder="0" />
                    </Form.Item>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Form.Item label="Guardian" name="guardian">
                        <Input placeholder="Guardian" />
                    </Form.Item>

                    <Form.Item label="Email" name="email" rules={[{ type: "email", message: "Please enter a valid email" }, window.verify.email]}>
                        <Input placeholder="example@gmail.com" type="email" prefix={<MailOutlined />} />
                    </Form.Item>

                    <Form.Item label="Occupation" name="occupation">
                        <Input placeholder="Occupation" />
                    </Form.Item>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <Form.Item label="Marital Status" name="maritalStatus" rules={[{ required: true, message: "Select marital status" }]}>
                        <Radio.Group>
                            <Radio value="single">Single</Radio>
                            <Radio value="married">Married</Radio>
                            <Radio value="widowed">Widowed</Radio>
                            <Radio value="divorced">Divorced</Radio>
                        </Radio.Group>
                    </Form.Item>

                    <Form.Item label="Gender" name="gender" rules={[{ required: true, message: "Select gender" }]}>
                        <Radio.Group>
                            <Radio value="male">Male</Radio>
                            <Radio value="female">Female</Radio>
                        </Radio.Group>
                    </Form.Item>

                    <Form.Item label="Referred By" name="referredBy">
                        <Input placeholder="Referred by" />
                    </Form.Item>
                </div>
            </Form>
        </div>
    );
};

export default PersonalInfo;