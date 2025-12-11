import { Form, Input, DatePicker, Select, TimePicker, Button, Row, Col, Switch, Radio, Divider } from "antd";
import { useState, useEffect } from "react";
import dayjs from "dayjs";

const { TextArea } = Input;

const maskCNIC = (v) => { const digits = v.replace(/\D/g, "").slice(0, 13); return digits.replace(/^(\d{5})(\d)/, "$1-$2").replace(/^(\d{5}-\d{7})(\d)/, "$1-$2"); };
const maskPhone = (v) => { const digits = v.replace(/\D/g, "").slice(0, 11); return digits.replace(/^(\d{4})(\d)/, "$1-$2"); };

const AppointmentForm = ({ doctorList, appointmentTypes, onSave, initialData }) => {
  const [form] = Form.useForm();
  const [searchMode, setSearchMode] = useState(false);
  const [doctorOption, setDoctorOption] = useState("any");

  useEffect(() => {
    if (!initialData) return form.resetFields();

    form.setFieldsValue({
      ...initialData,
      dob: initialData.dob ? dayjs(initialData.dob) : null,
      appointmentDate: initialData.appointmentDate ? dayjs(initialData.appointmentDate) : null,
      startTime: initialData.startTime && initialData.endTime ? [dayjs(initialData.startTime), dayjs(initialData.endTime)] : null,
      dobDay: initialData.dob ? dayjs(initialData.dob).date() : null,
      dobMonth: initialData.dob ? dayjs(initialData.dob).month() + 1 : null,
      dobYear: initialData.dob ? dayjs(initialData.dob).year() : null,
    });
  }, [initialData, form]);

  const syncDOBFromPicker = (date) => {
    if (!date) return;
    form.setFieldsValue({ dobDay: date.date(), dobMonth: date.month() + 1, dobYear: date.year(), });
  };

  const syncDOBFromDropdown = () => {
    const day = form.getFieldValue("dobDay");
    const month = form.getFieldValue("dobMonth");
    const year = form.getFieldValue("dobYear");
    if (day && month && year) form.setFieldsValue({ dob: dayjs(`${year}-${month}-${day}`) });
  };

  const onFinish = (v) => {
    const [startTimeObj, endTimeObj] = v.startTime;
    const startTime = dayjs(`${v.appointmentDate.format("YYYY-MM-DD")} ${startTimeObj.format("HH:mm")}`).toISOString();
    const endTime = startTimeObj.isSame(endTimeObj) ? dayjs(startTime).add(30, "minutes").toISOString() : dayjs(`${v.appointmentDate.format("YYYY-MM-DD")} ${endTimeObj.format("HH:mm")}`).toISOString();

    onSave({ ...v, startTime, endTime });
  };

  return (
    <Form layout="vertical" form={form} onFinish={onFinish} className="pt-2 max-w-3xl mx-auto">

      <Row align="middle" className="mb-4">
        <Col flex="auto"><h3 className="font-semibold">Search Patient by Phone</h3></Col>
        <Col><Switch size="small" checked={searchMode} onChange={setSearchMode} /></Col>
      </Row>
      {searchMode && (
        <Form.Item name="searchPhone" label="Phone Number">
          <Input placeholder="03XX-XXXXXXX" />
        </Form.Item>
      )}
      <Divider />

      <Form.Item label="Appointment Type" name="appointmentType" rules={[{ required: true }]}>
        <Select placeholder="Select Type" options={appointmentTypes} />
      </Form.Item>

      <Form.Item label="Patient Name" name="patientName" rules={[{ required: true }]}>
        <Input placeholder="Enter name" />
      </Form.Item>

      <Form.Item label="Gender" name="gender" rules={[{ required: true }]}>
        <Select placeholder="Select gender" options={[{ label: "Male", value: "male" }, { label: "Female", value: "female" }]} />
      </Form.Item>

      <Form.Item label="Date of Birth" required>
        <Row gutter={16}>
          <Col span={24}>
            <Form.Item name="dob" rules={[{ required: true }]} style={{ marginBottom: 8 }}>
              <DatePicker className="w-full" format="YYYY-MM-DD" disabledDate={(d) => d && d > dayjs()} onChange={syncDOBFromPicker} placeholder="Select DOB" />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item label="Day" name="dobDay">
              <Select placeholder="Day" onChange={syncDOBFromDropdown} options={Array.from({ length: 31 }, (_, i) => ({ value: i + 1, label: i + 1 }))} />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item label="Month" name="dobMonth">
              <Select placeholder="Month" onChange={syncDOBFromDropdown} options={Array.from({ length: 12 }, (_, i) => ({ value: i + 1, label: i + 1 }))} />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item label="Year" name="dobYear">
              <Select placeholder="Year" onChange={syncDOBFromDropdown} options={Array.from({ length: 100 }, (_, i) => { const year = dayjs().year() - i; return { value: year, label: year }; })} />
            </Form.Item>
          </Col>
        </Row>
      </Form.Item>

      <Row gutter={16}>
        <Col span={12}>
          <Form.Item label="CNIC" name="cnic">
            <Input maxLength={15} placeholder="XXXXX-XXXXXXX-X" onChange={(e) => form.setFieldsValue({ cnic: maskCNIC(e.target.value) })} />
          </Form.Item>
        </Col>

        <Col span={12}>
          <Form.Item label="Phone No" name="phone" rules={[{ required: true }]}>
            <Input maxLength={12} placeholder="03XX-XXXXXXX" onChange={(e) => form.setFieldsValue({ phone: maskPhone(e.target.value) })} />
          </Form.Item>
        </Col>
      </Row>

      <Form.Item label="Complaint" name="complaint" rules={[{ required: true }]}>
        <TextArea rows={3} placeholder="Describe the complaint" />
      </Form.Item>

      <Form.Item label="Appointment Date" name="appointmentDate" rules={[{ required: true }]}>
        <DatePicker className="w-full" format="YYYY-MM-DD" disabledDate={(d) => d && d < dayjs().startOf("day")} />
      </Form.Item>

      <Form.Item label="Appointment Time (Range)" name="startTime" rules={[{ required: true }]}>
        <TimePicker.RangePicker className="w-full" format="HH:mm" use12Hours={true} />
      </Form.Item>

      <Form.Item label="Doctor Selection" name="doctorSelection" rules={[{ required: true }]}>
        <Radio.Group onChange={(e) => setDoctorOption(e.target.value)}>
          <Radio value="any">Any Doctor</Radio>
          <Radio value="specialist">Specialist</Radio>
        </Radio.Group>
      </Form.Item>

      {doctorOption === "specialist" && (
        <Form.Item label="Select Doctor" name="doctorName" rules={[{ required: true }]}>
          <Select placeholder="Select Specialist" options={doctorList} />
        </Form.Item>
      )}
      <Button type="primary" htmlType="submit" className="w-full h-11 mt-4">Save Appointment</Button>
    </Form>
  );
};

export default AppointmentForm;