import { useState } from "react";
import { Table, Select, DatePicker, Button, Card } from "antd";

const { RangePicker } = DatePicker;

const DailyBilling = () => {
    const [dateRange, setDateRange] = useState([]);

    const data = [];

    const columns = [
        { title: "Sr#", dataIndex: "sr", width: 70, align: "center" },
        { title: "Patient Name", dataIndex: "patientName" },
        { title: "Token No", dataIndex: "tokenNo", align: "center" },
        { title: "Discount", dataIndex: "discount", align: "center" },
        { title: "Amount", dataIndex: "amount", align: "center" },
        { title: "Date", dataIndex: "date", align: "center" },
        {
            title: "Action", dataIndex: "action", align: "center",
            render: () => (
                <Button type="default" className="border-blue-600 text-blue-600 hover:bg-blue-50" size="small">
                    <i className="fa fa-eye mr-2" /> View
                </Button>
            ),
        }];

    return (
        <div className="p-5">
            <Card title={<span className="text-lg font-bold text-white uppercase">Daily Billing Reports</span>} styles={{ header: { backgroundColor: "#2B7FFF", padding: "12px 16px" } }} className="shadow-sm rounded-xl border">
                <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-2">
                        <label className="font-semibold text-gray-600">Search By Date</label>
                        <RangePicker value={dateRange} onChange={(v) => setDateRange(v)} className="w-60" />
                    </div>
                </div>

                <Table columns={columns} dataSource={data} pagination={{ pageSize: 10 }} className="rounded-lg shadow-sm" />
            </Card>
        </div>
    );
};

export default DailyBilling;
