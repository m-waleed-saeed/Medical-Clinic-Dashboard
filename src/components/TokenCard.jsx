import { forwardRef } from "react";
import dayjs from "dayjs";
import { Card, Divider, Typography } from "antd";

const { Title, Paragraph } = Typography;

const TokenCard = forwardRef(({ tokenNumber, clinicName }, ref) => {
  const date = dayjs().format("DD MMM YYYY");
  const time = dayjs().format("hh:mm A");

  return (
    <div ref={ref}>
      <Card className="w-[300px]! rounded-xl! shadow! text-center! mx-auto!">
        <Title level={4} className="text-lg font-semibold">{clinicName}</Title>
        <Paragraph className="text-sm! text-gray-600">Test Phase</Paragraph>
        <Paragraph className="text-sm! font-medium text-gray-700">Contact: 0300-6629314</Paragraph>
        <Paragraph className="text-sm! text-gray-700">{date} — Time: {time}</Paragraph>
        <Divider />
        <Title level={5} className="text-base! font-medium! text-gray-700!">Token Number</Title>
        <Title level={1} className="text-6xl! font-semibold! my-2!">{tokenNumber}</Title>
        <Divider />
        <Paragraph className="text-xs! text-gray-500!">Note: This token is valid only for today.</Paragraph>
      </Card>
    </div>
  );
});

export default TokenCard;
