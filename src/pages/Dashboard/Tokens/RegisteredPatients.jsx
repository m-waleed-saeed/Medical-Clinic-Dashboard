import { useState } from "react";
import { Input, DatePicker, Table, Select, Button, Card } from "antd";
import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";

const { Option } = Select;

const RegisteredPatients = () => {
    const [filters, setFilters] = useState({ mrn: "", name: "", dob: null, cnic: "", contact: "", rows: 10 });
    const navigate = useNavigate();
    const data = [{ key: 1, sr: 1, mrn: "1052025", cnic: "33301-3434066-5", name: "Momina Khan", regDate: "27-May-2025 08:20 pm" }, { key: 2, sr: 2, mrn: "2052025", cnic: "33030-2315646-5", name: "Sassy Pooja", regDate: "27-May-2025 08:20 pm" }, { key: 3, sr: 3, mrn: "3052025", cnic: "33021-3156456-4", name: "Sassy Poonam", regDate: "27-May-2025 08:31 pm" }];

    const columns = [
        { title: "Sr#", dataIndex: "sr" },
        { title: "MRN No.", dataIndex: "mrn" },
        { title: "CNIC", dataIndex: "cnic" },
        { title: "Patient Name", dataIndex: "name" },
        { title: "Registration Date", dataIndex: "regDate" },
        {
            title: "Action",
            render: () => (
                <Button type="text" onClick={() => navigate(`registered-patients${1}`)} className="text-secondary! text-xl!">
                    <i className="fa-solid fa-person text-lg border p-1 rounded" />
                </Button>
            )
        }];

    return (
        <div className="p-5">
            <Card title={<span className="text-lg font-bold text-white uppercase">Registered Patients</span>} styles={{ header: { backgroundColor: "#2B7FFF", padding: "12px 16px" } }} className="shadow-sm rounded-xl border">
                <div className="grid grid-cols-4 gap-4 mb-4">
                    <div>
                        <label className="font-semibold">MRN No</label>
                        <Input placeholder="MRN No" value={filters.mrn} onChange={(e) => setFilters({ ...filters, mrn: e.target.value })} />
                    </div>
                    <div>
                        <label className="font-semibold">Full Name</label>
                        <Input placeholder="Full Name" value={filters.name} onChange={(e) => setFilters({ ...filters, name: e.target.value })} />
                    </div>
                    <div>
                        <label className="font-semibold">Date of Birth</label>
                        <DatePicker className="w-full" placeholder="Select DOB" value={filters.dob ? dayjs(filters.dob) : null} onChange={(v) => setFilters({ ...filters, dob: v })} />
                    </div>
                    <div>
                        <label className="font-semibold">CNIC</label>
                        <Input placeholder="Enter CNIC" value={filters.cnic} onChange={(e) => setFilters({ ...filters, cnic: e.target.value })} />
                    </div>
                    <div>
                        <label className="font-semibold">Phone Number</label>
                        <Input placeholder="Phone Number" value={filters.contact} onChange={(e) => setFilters({ ...filters, contact: e.target.value })} />
                    </div>
                    <div className="col-span-2 flex items-end">
                        <Button type="primary" className="bg-secondary! hover:bg-blue-700! w-[25%]">
                            <i className="fa-solid fa-search mr-2" />Search
                        </Button>
                    </div>
                </div>

                <Table columns={columns} dataSource={data} pagination={true} />
            </Card>
        </div>
    );
};

export default RegisteredPatients;
