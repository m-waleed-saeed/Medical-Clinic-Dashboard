import { useRef, useState } from "react";
import { Button, Card, Table, Select, Input, Row, Col } from "antd";
import InfoModal from "@/components/InfoModal";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectCoverflow } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-coverflow";
import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";


const { Option } = Select;
const TokenListAndAppointment = () => {
  const [tokens, setTokens] = useState([{ id: 1, number: 1, status: "pending" }, { id: 2, number: 2, status: "pending" }, { id: 3, number: 3, status: "pending" }, { id: 4, number: 4, status: "pending" }, { id: 5, number: 5, status: "pending" }, { id: 6, number: 6, status: "pending" }, { id: 7, number: 7, status: "pending" }, { id: 8, number: 8, status: "pending" }, { id: 9, number: 9, status: "pending" },]);
  const [appointments] = useState([{ id: "1", patientName: "Ali Khan", mrn: "MRN-001", cnic: "35202-1234567-1", appointmentDate: "2025-12-04 10:30 AM" }, { id: "2", patientName: "Ayesha Noor", mrn: "MRN-002", cnic: "35201-9876543-2", appointmentDate: "2025-12-04 12:00 PM" }, { id: "3", patientName: "Ahmed Raza", mrn: "MRN-003", cnic: "35200-4567891-5", appointmentDate: "2025-12-05 09:00 AM" },]);
  const [doctor, setDoctor] = useState("");
  const [patientName, setPatientName] = useState("");
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate()
  const swiperRef = useRef(null);

  const handleAccept = (id) => setTokens((prev) => prev.map((t) => t.id === id ? { ...t, status: "accepted" } : t));
  const handleReject = (id) => setTokens((prev) => prev.map((t) => t.id === id ? { ...t, status: "rejected" } : t));
  const handleResume = (id) => setTokens((prev) => prev.map((t) => t.id === id ? { ...t, status: "pending" } : t));

  const columns = [{ title: "Patient", dataIndex: "patientName" }, { title: "MRN", dataIndex: "mrn" }, { title: "CNIC", dataIndex: "cnic" }, { title: "Date", dataIndex: "appointmentDate" }, { title: "Action", render: (_, row) => (<Button type="link" onClick={() => setSelected(row)}><i className="fa-solid fa-person text-lg border p-1 rounded" /></Button>) }];

  const date = dayjs().format("DD MMM");
  const time = dayjs().format("hh:mm A");
  return (
    <div className="p-5 space-y-6!">
      <Card title={<span className="text-lg font-bold text-white uppercase">Token List</span>} styles={{ header: { backgroundColor: "#2B7FFF", padding: "12px 16px" } }} className="shadow-sm rounded-xl border">

        <Swiper modules={[Navigation, EffectCoverflow]} navigation loop centeredSlides onSwiper={(swiper) => (swiperRef.current = swiper)} style={{ "--swiper-navigation-size": "20px", "--swiper-navigation-color": "#2857E6" }} effect="coverflow" coverflowEffect={{ rotate: 0, stretch: 0, depth: 0, modifier: 1, slideShadows: false, scale: 0.88, }} slidesPerView={2.2} breakpoints={{ 1024: { slidesPerView: 4 }, 1280: { slidesPerView: 5 }, }}>
          {tokens.map((token) => (
            <SwiperSlide key={token.id}>
              <div className="bg-white border rounded-2xl p-5 min-h-[35vh] shadow-md hover:shadow-lg transition-all duration-300 text-center my-3">
                <p className="text-sm! text-gray-700 py-2">{date}  {time}</p>

                <div className="text-secondary text-xs font-medium tracking-wide mb-1">TOKEN NUMBER</div>
                <div className="text-4xl font-bold text-secondary mb-2">#{token.number}</div>

                {token.status === "pending" && (
                  <div className="flex gap-2 pt-3! justify-center">
                    <Button onClick={() => { handleAccept(token.id); navigate(`/tokens/registered-patients/${token.id}`); }} className="px-4! py-2! rounded-full! bg-green-600! text-white! text-sm! font-medium! hover:bg-green-700! transition!">Accept</Button>
                    <Button onClick={() => { handleReject(token.id); swiperRef.current?.slideNext(); }} className="px-4! py-2! rounded-full! bg-red-600! text-white! text-sm! font-medium! hover:bg-red-700! transition!">Reject</Button>
                  </div>
                )}

                {token.status === "rejected" && (
                  <div className="pt-3!">
                    <Button onClick={() => handleResume(token.id)} className="px-3! py-1! rounded-full! bg-yellow-500! text-white! text-sm! hover:bg-yellow-600! transition!">Resume</Button>
                  </div>
                )}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </Card>

      <Card title={<span className="text-lg font-bold text-white uppercase">Appointment</span>} styles={{ header: { backgroundColor: "#2B7FFF", padding: "12px 16px" } }} className="shadow-sm rounded-xl border mt-10">
        <Row gutter={16} className="mb-4">
          <Col xs={24} sm={12}>
            <label className="block text-sm font-medium text-gray-700 mb-1">Search By Doctor</label>
            <Select value={doctor} onChange={(value) => setDoctor(value)} placeholder="Select Doctor" className="w-full">
              <Option value="">All</Option>
              <Option value="Dr. Ahmad">Dr. Ahmad</Option>
              <Option value="Dr. Bilal">Dr. Bilal</Option>
            </Select>
          </Col>

          <Col xs={24} sm={12}>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Search By Patient Name</label>
            <Input placeholder="Enter Patient Name" value={patientName} onChange={(e) => setPatientName(e.target.value)} className="w-full" />
          </Col>
        </Row>

        <Table columns={columns} dataSource={appointments} pagination={{ pageSize: 10 }} rowKey="id" />
      </Card>
      <InfoModal open={!!selected} appointment={selected} onClose={() => setSelected(null)} onEdit={() => { }} />
    </div>
  );
};

export default TokenListAndAppointment;