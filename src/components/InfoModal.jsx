import { Modal, Descriptions, Button, Typography } from "antd";
import dayjs from "dayjs";

const { Title, Text } = Typography;

const InfoModal = ({ open, onClose, appointment, onEdit }) => {
    if (!appointment) return null;

    const fDate = (v) => (v ? dayjs(v).format("DD MMM YYYY") : "-");
    const fTime = (v) => (v ? dayjs(v).format("hh:mm A") : "-");

    const fields = [["Patient Name", appointment.patientName], ["Gender", appointment.gender], ["DOB", fDate(appointment.dob)], ["CNIC", appointment.cnic], ["Phone", appointment.phone], ["Appointment Type", appointment.appointmentType], ["Complaint", appointment.complaint], ["Date", fDate(appointment.appointmentDate)], ["Start Time", fTime(appointment.startTime)], ["End Time", fTime(appointment.endTime)], ["Doctor", appointment.doctorName],];
    return (
        <Modal width={600} centered open={open} footer={null} onCancel={onClose}>
            <div className="text-center mb-4">
                <Title level={4}>Appointment Details</Title>
                <Text type="secondary">
                    {fDate(appointment.appointmentDate)} • {fTime(appointment.startTime)}
                </Text>
            </div>

            <Descriptions bordered size="small" column={2}>
                {fields.map(([label, val]) => (
                    <Descriptions.Item key={label} label={label}>
                        {val || "N/A"}
                    </Descriptions.Item>
                ))}
            </Descriptions>
            <Button block type="primary" className="mt-5" onClick={() => { onClose(); onEdit(appointment); }}>
                Edit Appointment
            </Button>
        </Modal>
    );
}
export default InfoModal;
