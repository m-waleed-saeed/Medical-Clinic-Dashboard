import { Form, Input, Radio, Select, Button, Typography, Card, Row, Col } from "antd";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import doctorImage from "@/assets/doctor-hero.jpg";
import { Link } from "react-router-dom";

const { Title, Text } = Typography;
const { Option } = Select;

const Register = () => {
  const [form] = Form.useForm();
  const onFinish = (values) => { console.log("Form values:", { ...values }); };

  return (
    <div className="min-h-screen bg-background py-10 px-4 flex justify-center">
      <div className="w-full max-w-5xl grid lg:grid-cols-2 gap-10 items-center">
        <div className="hidden lg:flex relative justify-center py-10" data-aos="fade-right">
          <div className="absolute top-0 left-0 flex items-center gap-2 text-3xl font-bold z-20 ">
            <i className="fa-solid fa-syringe text-primary"></i>
            <span className="text-primary">Medic</span>
          </div>
          <i className="fa-regular fa-star absolute top-20 left-0 text-primary w-7 h-7 animate-pulse z-10" />
          <i className="fa-regular fa-star absolute left-12 bottom-90 text-primary w-7 h-7 animate-pulse z-10" />
          <i className="fa-regular fa-star absolute bottom-32 right-0 top-96  text-primary w-5 h-5 animate-pulse z-10" />
          <i className="fa-regular fa-star absolute bottom-32 right-0 top-39 left-96  text-primary w-5 h-5 animate-pulse z-10" />
          <i className="fa-regular fa-star absolute bottom-32 left-2  text-primary w-5 h-5 animate-pulse z-10" />

          <div className="relative max-w-md" data-aos="zoom-in">
            <div className="absolute inset-0 bg-primary/20 rounded-3xl blur-2xl"></div>
            <div className="relative rounded-3xl p-8 bg-primary/5 backdrop-blur-sm">
              <img src={doctorImage} alt="Doctor" className="rounded-2xl shadow-2xl w-full object-cover" />
              <div className="absolute bottom-10 left-9 bg-card px-3 py-2 rounded-xl shadow">
                <div className="flex items-center gap-2">
                  <i className="fa-solid fa-chart-line text-primary" />
                  <Text className="font-semibold!">5.7M doses injected</Text>
                </div>
              </div>
              <div className="absolute bottom-24 right-9 bg-card px-4 py-2 rounded-xl shadow">
                <div className="flex items-center gap-2">
                  <i className="fa-solid fa-arrow-trend-up text-green-700"></i>
                  <Text className="font-semibold!">98% recovery</Text>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div data-aos="fade-left" className="max-w-md mx-auto">
          <Card className="border-2! ">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-2! h-8! bg-primary! rounded-full!"></span>
                <Title level={3} className="text-2xl! md:text-3xl! font-bold! text-primary! m-0!">Protect Yourself & Others</Title>
              </div>
              <Text className="text-muted-foreground! text-secondary! ml-5! md:ml-6! block! mb-1!">Stay safe, stay healthy</Text>
            </div>

            <Form form={form} layout="vertical" onFinish={onFinish} className="space-y-4!" size="large">
              <Form.Item label={<Text className="font-semibold!">I am registering for</Text>} name="registrationType" initialValue="myself">
                <Radio.Group>
                  <Radio value="myself">Myself</Radio>
                  <Radio value="others">Other Person</Radio>
                </Radio.Group>
              </Form.Item>

              <Form.Item label={<Text className="font-semibold!">Full Name</Text>} name="fullName" rules={[{ required: true, message: "Enter your full name" }]}>
                <Input placeholder="Full name" className="h-12! rounded-lg!" />
              </Form.Item>

              <Row gutter={12}>
                <Col xs={24} md={12}>
                  <Form.Item name="email" label={<Text className="font-semibold!">Email</Text>} rules={[{ required: true, message: "Enter your email" }, { type: "email", message: "Enter a valid email" },]} className="mb-0!">
                    <Input placeholder="Email" className="h-12!" />
                  </Form.Item>
                </Col>

                <Col xs={24} md={12}>
                  <Form.Item name="password" label={<Text className="font-semibold!">Password</Text>} rules={[{ required: true, message: "Enter your password" }]} className="mb-0!">
                    <Input.Password placeholder="Password" className="h-12!" />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item label={<Text className="font-semibold!">Mobile Number</Text>} required>
                <PhoneInput international defaultCountry="PK" className="w-full! border rounded-lg h-12! px-3 flex items-center" />
              </Form.Item>

              <Form.Item label={<Text className="font-semibold!">Patient ID</Text>}>
                <Row gutter={12} className="gap-y-4 md:gap-y-0!">
                  <Col xs={24} md={12}>
                    <Form.Item name="idNumber" rules={[{ required: true, message: "Enter ID number" }]} className="mb-0!">
                      <Input placeholder="ID number" className="h-12!" />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item name="idType" rules={[{ required: true, message: "Select ID type" }]} className="mb-0!">
                      <Select placeholder="ID Type" className="h-12!">
                        <Option value="passport">Passport</Option>
                        <Option value="license">Driver License</Option>
                        <Option value="national">National ID</Option>
                        <Option value="ssn">SSN</Option>
                      </Select>
                    </Form.Item>
                  </Col>
                </Row>
              </Form.Item>

              <Button type="primary" htmlType="submit" block className="h-14! text-lg! font-semibold! bg-primary hover:bg-primary/80 rounded-xl! shadow">
                Submit
              </Button>
              <div className="text-center">
                <Text className="text-muted-foreground">Already registered? </Text>
                <Link className="text-primary font-semibold">Login</Link>
              </div>
            </Form>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Register;