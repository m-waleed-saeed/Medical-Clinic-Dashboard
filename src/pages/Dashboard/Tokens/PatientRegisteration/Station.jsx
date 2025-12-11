import { Form, Select } from "antd";

const { Option } = Select;

const StationTab = ({ form }) => {
  const nextStation = Form.useWatch(["nextStation"], form);

  return (
    <Form layout="vertical" className="grid grid-cols-2 gap-3" form={form}>
      <Form.Item label="Next Station" name="nextStation" rules={[{ required: true, message: "Select next station" }]}>
        <Select placeholder="Select Station" className="w-full">
          {["Token", "Nurse", "MO", "WMO", "Lab", "Specialist", "Radiology", "Stock", "Surgical", "Glasses", "Pharmacy", "Exit", "Professor", "Male Nurse", "Optometrist"].map((station) => (
            <Option key={station} value={station}>{station}</Option>
          ))}
        </Select>
      </Form.Item>

      {nextStation && (
        <Form.Item label="Select User" name="selectUser" rules={[{ required: true, message: "Select a user" }]}>
          <Select placeholder="Select User" className="w-full">
            <Option value="anyUser">Any User</Option>
          </Select>
        </Form.Item>
      )}
    </Form>
  );
};

export default StationTab;