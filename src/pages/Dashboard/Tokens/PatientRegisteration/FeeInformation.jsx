import { useMemo } from "react";
import { Form, Input, Select, Button, Row, Col, Typography, Divider } from "antd";
import { PlusOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;

const FeeInformation = ({ form }) => {

  const fees = Form.useWatch("fees", form) || [];
  const discountType = Form.useWatch("discountType", form);
  const discountValue = Form.useWatch("discount", form);

  const totalAmount = useMemo(() => {
    const sum = fees.reduce((acc, f) => acc + (parseFloat(f.feeAmount) || 0), 0);
    if (!discountValue) return sum;
    if (discountType === "percentage") return sum - (sum * parseFloat(discountValue)) / 100;
    if (discountType === "amount") return sum - parseFloat(discountValue);
    return sum;
  }, [fees, discountType, discountValue]);

  return (
    <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-200 space-y-6">
      <div>
        <Title level={4} className="m-0">Fee Information</Title>
        <Text type="secondary">Enter patient fee details below.</Text>
      </div>

      <Form layout="vertical" form={form}>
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
                        <Input placeholder="Enter amount" type="number" min={0} />
                      </Form.Item>
                    </Col>

                    <Col xs={24} md={24} lg={8} className="text-right">
                      <Button danger type="link" onClick={() => remove(name)}>Remove</Button>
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

        <Divider />

        <Row gutter={16} align="bottom" className="mb-4">
          <Col xs={24} md={8}>
            <Form.Item label="Discount Type" name="discountType">
              <Select options={[{ value: "percentage", label: "Percentage (%)" }, { value: "amount", label: "Amount (Rs.)" }]} placeholder="Select discount type" allowClear />
            </Form.Item>
          </Col>

          <Col xs={24} md={8}>
            <Form.Item label="Discount Value" name="discount">
              <Input placeholder="Enter discount" type="number" min={0} />
            </Form.Item>
          </Col>

          <Col xs={24} md={8}>
            <Form.Item label="Discount Reason" name="discountReason">
              <Input.TextArea rows={1} placeholder="Optional reason" />
            </Form.Item>
          </Col>
        </Row>
        <div className="text-right mt-2">
          <Text strong>Total Amount: Rs. {totalAmount.toFixed(2)}</Text>
        </div>
      </Form>
    </div>
  );
};

export default FeeInformation;