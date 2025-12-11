import { useState } from "react";
import { Card, Button, message, Form, Input, Radio, DatePicker, Select, Row, Col } from "antd";
import { CalendarOutlined, LeftOutlined, PlusOutlined, RightOutlined, SaveOutlined } from "@ant-design/icons";
import PersonalInfo from "./PersonalInfo";
import ContactInfo from "./ContactInfo";
import InitialAssessment from "./InitialAssessment";
import FeeInformation from "./FeeInformation";
import Station from "./Station";

const { Option } = Select;

const tabs = [{ id: 0, title: "Personal Info", subtitle: "Patient Personal Information" }, { id: 1, title: "Contact Info", subtitle: "Patient Contact Information" }, { id: 2, title: "Initial Assessment", subtitle: "Add Initial Assessment" }, { id: 3, title: "Fee Information", subtitle: "Add Fee Information" }, { id: 4, title: "Station", subtitle: "Select the Station" }];

const PatientRegistration = () => {
    const [personalInfo] = Form.useForm();
    const [contactInfo] = Form.useForm();
    const [initialAssessment] = Form.useForm();
    const [feeInformation] = Form.useForm();
    const [station] = Form.useForm();

    const formMap = { 0: personalInfo, 1: contactInfo, 2: initialAssessment, 3: feeInformation, 4: station };
    const [activeTab, setActiveTab] = useState(0);

    const handleNext = () => {
        const currentForm = formMap[activeTab];
        if (!currentForm) return setActiveTab(activeTab + 1);
        currentForm.validateFields()
            .then(() => setActiveTab(activeTab + 1))
            .catch(() => message.error("Please fill all required fields before continuing."));
    };

    const handlePrevious = () => { if (activeTab > 0) setActiveTab(activeTab - 1); };

    const handleTabClick = (targetTab) => {
        if (targetTab === activeTab) return;
        const currentForm = formMap[activeTab];
        currentForm.validateFields()
            .then(() => setActiveTab(targetTab))
            .catch(() => message.error("Please complete the current tab before switching."));
    };

    const handleSubmit = () => {
        Promise.all([
            personalInfo.validateFields(),
            contactInfo.validateFields(),
            initialAssessment.validateFields(),
            feeInformation.validateFields(),
            station.validateFields()
        ])
            .then(() => message.success("Patient registration submitted successfully!"))
            .catch(() => {
                setActiveTab(0);
                message.error("Please fix the errors in Personal Information tab.");
            });
    };

    const renderTabContent = () => {
        switch (activeTab) {
            case 0: return <PersonalInfo form={personalInfo} />;
            case 1: return <ContactInfo form={contactInfo} />;
            case 2: return <InitialAssessment form={initialAssessment} />;
            case 3: return <FeeInformation form={feeInformation} />;
            case 4: return <Station form={station} />;
            default: return null;
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Card title={<span className="text-lg font-bold text-white uppercase">Patient Registration</span>} className="shadow-sm rounded-xl border" styles={{ header: { backgroundColor: "#2B7FFF" } }}>
                <Card>
                    <p className="text-gray-700 text-sm bg-gray-200 p-1">
                        <b>Note:</b> All required fields are marked with <span className="text-red-600">*</span>
                    </p>
                    <Form layout="vertical" form={personalInfo}>
                        <div className="grid grid-cols-4 gap-3 p-1">
                            <Form.Item label="Patient Name" name="patientName" rules={[{ required: true, message: "Please enter patient name" }]}>
                                <Input placeholder="Enter patient name" />
                            </Form.Item>
                            <Form.Item label="CNIC" name="cnic" normalize={(value) => window.onlyNumber(value)} rules={[window.verify.cnic]}>
                                <Input placeholder="33301-3434066-5" maxLength={15} />
                            </Form.Item>

                            <Form.Item label="Contact No" name="contactNo" normalize={(value) => window.onlyNumber(value)} rules={[{ required: true, message: "Please enter contact number" }, window.verify.phone]}>
                                <Input placeholder="Enter contact number" maxLength={12} />
                            </Form.Item>
                            <Form.Item label="Gender" required>
                                <Radio.Group>
                                    <Radio value="male">Male</Radio>
                                    <Radio value="female">Female</Radio>
                                </Radio.Group>
                            </Form.Item>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <Form.Item label="Date of Birth" name="dob" required>
                                <DatePicker className="w-full" placeholder="Select date" suffixIcon={<CalendarOutlined />} />
                            </Form.Item>
                            <Form.Item label="Days" name="days" normalize={(value) => window.onlyNumber(value)}>
                                <Input placeholder="0" />
                            </Form.Item>
                            <Form.Item label="Months" name="months" normalize={(value) => window.onlyNumber(value)}>
                                <Input placeholder="0" />
                            </Form.Item>
                            <Form.Item label="Years" name="years" normalize={(value) => window.onlyNumber(value)}>
                                <Input placeholder="0" />
                            </Form.Item>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <Form.Item label="Next Station" name="nextStation">
                                <Select placeholder="Select Station">
                                    {["Token", "Nurse", "MO", "WMO", "Lab", "Specialist", "Radiology", "Stock", "Surgical", "Glasses", "Pharmacy", "Exit", "Professor", "Male Nurse", "Optometrist"]
                                        .map(station => <Option key={station} value={station}>{station}</Option>)}
                                </Select>
                            </Form.Item>

                            <Form.Item label="Select User" name="selectUser" required>
                                <Select placeholder="Select User">
                                    <Option value="anyUser">Any User</Option>
                                </Select>
                            </Form.Item>
                        </div>

                        <Form.List name="fees">
                            {(fields, { add, remove }) => (
                                <>
                                    {fields.map(({ key, name, ...restField }) => (
                                        <div key={key} className="p-4 mb-4 border rounded-xl bg-gray-50">
                                            <Row gutter={16} align="middle">
                                                <Col xs={24} md={12} lg={8}>
                                                    <Form.Item {...restField} name="feeType" label="Fee Type" rules={[{ required: true, message: "Please select fee type" }]}>
                                                        <Select options={window.feeTypeOptions} placeholder="Select fee type" allowClear />
                                                    </Form.Item>
                                                </Col>

                                                <Col xs={24} md={12} lg={8}>
                                                    <Form.Item {...restField} name="feeAmount" label="Amount (Rs.)" normalize={(value) => window.onlyNumber(value)} rules={[{ required: true, message: "Please enter amount" }]}>
                                                        <Input placeholder="Enter amount" />
                                                    </Form.Item>
                                                </Col>

                                                <Col xs={24} md={24} lg={8} className="text-right">
                                                    <Button danger type="link" onClick={() => remove(name)}>
                                                        Remove
                                                    </Button>
                                                </Col>
                                            </Row>
                                        </div>
                                    ))}

                                    <Button type="dashed" onClick={() => add()} icon={<PlusOutlined />} className="w-full mb-4">
                                        Add Fee
                                    </Button>
                                </>
                            )}
                        </Form.List>
                    </Form>
                </Card>

                <div className="flex items-center gap-4 mb-6 overflow-x-scroll border-b border-gray-200 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {tabs.map((tab, index) => (
                        <div key={tab.id} className="flex items-center">
                            <button onClick={() => handleTabClick(tab.id)} className={`flex items-center gap-3 py-3 transition-all duration-300 whitespace-nowrap font-semibold ${activeTab === tab.id ? "text-secondary border-b-2 border-secondary" : "text-gray-500 hover:text-gray-700 hover:border-gray-300 border-b-2 border-transparent"}`}>
                                <span className={`flex items-center justify-center w-10 h-10 rounded-lg text-sm font-medium ${activeTab === tab.id ? "bg-secondary text-white shadow-md" : "bg-gray-100 text-gray-500"}`}>{tab.id + 1}</span>
                                <div className="text-left">
                                    <p className="text-sm">{tab.title}</p>
                                    <p className="text-xs text-gray-400">{tab.subtitle}</p>
                                </div>
                            </button>
                            {index < tabs.length - 1 && <span className="w-5 h-7 text-primary ml-4 mr-2 text-lg">&rarr;</span>}
                        </div>
                    ))}
                </div>

                <div className="pt-4">{renderTabContent()}</div>

                <div className="flex justify-between items-center mt-8 pt-6 border-t">
                    <Button type="default" onClick={handlePrevious} disabled={activeTab === 0} icon={<LeftOutlined />}>Previous</Button>
                    {activeTab === tabs.length - 1 ? (
                        <Button type="primary" onClick={handleSubmit} icon={<SaveOutlined />}>Submit Registration</Button>
                    ) : (
                        <Button type="primary" onClick={handleNext} icon={<RightOutlined />}>Next</Button>
                    )}
                </div>
            </Card>
        </div>
    );
};

export default PatientRegistration;