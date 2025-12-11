import { useRef, useState } from "react";
import { Button, Row, Col, Card } from "antd";
import { useReactToPrint } from "react-to-print";
import TokenCard from "@/components/TokenCard";

const Generate = () => {
  const printRef = useRef();
  const rightPrintRef = useRef();

  const [tokens, setTokens] = useState([]);
  const [newToken, setNewToken] = useState(null);
  const [activeIndex, setActiveIndex] = useState(null);
  const [headerButtonsVisible, setHeaderButtonsVisible] = useState(true);

  const handlePrintLeft = useReactToPrint({
    content: () => printRef.current,
    documentTitle: "Token",
    removeAfterPrint: true,
  });

  const handlePrintRight = useReactToPrint({
    content: () => rightPrintRef.current,
    documentTitle: "Token",
    removeAfterPrint: true,
  });

  const generateToken = () => {
    const next = tokens.length === 0 ? 1 : tokens[tokens.length - 1] + 1;
    setNewToken(next);
    setTokens([...tokens, next]);
    if (tokens.length === 0) { setActiveIndex(0); }
    setHeaderButtonsVisible(false);
  };

  const generateAndPrint = () => {
    generateToken();
    setTimeout(() => { handlePrintLeft(); }, 200);
  };

  return (
    <div className="p-5">
      <Card title={<div className="flex justify-between items-center"><span className="text-lg font-bold text-white uppercase">Generate New Token</span>
        {headerButtonsVisible && (
          <div className="space-x-2">
            <Button type="primary" onClick={generateToken}>Generate</Button>
            <Button danger type="primary" onClick={generateAndPrint}>Generate & Print</Button>
          </div>)}
      </div>}
        styles={{ header: { backgroundColor: "#2B7FFF", } }} className="shadow-sm rounded-xl border mt-10">

        {newToken && (
          <Row gutter={16}>
            <Col span={12}>
              <div ref={printRef}>
                <TokenCard tokenNumber={newToken} clinicName="Clinic Admin" />

                <div className="mt-4 flex justify-center space-x-2">
                  <Button type="primary" onClick={generateToken}>Generate</Button>
                  <Button danger type="primary" onClick={generateAndPrint}>Generate & Print</Button>
                </div>
              </div>
            </Col>

            <Col span={12}>
              {activeIndex !== null && (
                <div ref={rightPrintRef}>
                  <TokenCard tokenNumber={tokens[activeIndex]} clinicName="Clinic Admin" />
                </div>
              )}
              <div className="mt-4 flex justify-center space-x-2">
                <Button disabled={activeIndex <= 0} onClick={() => setActiveIndex(activeIndex - 1)}>Previous</Button>
                <Button disabled={activeIndex >= tokens.length - 1} onClick={() => setActiveIndex(activeIndex + 1)}>Next</Button>
                <Button type="primary" onClick={handlePrintRight}>Print</Button>
              </div>
            </Col>
          </Row>
        )}
      </Card>
    </div>
  );
};

export default Generate;