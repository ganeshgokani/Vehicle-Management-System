// src/components/CompletedInvoices.js
import React, { useEffect, useState } from "react";
import { Table, Button, Container, Spinner } from "react-bootstrap";
import axios from "axios";
import { PDFDownloadLink } from "@react-pdf/renderer";
import InvoicePDF from "./invoicePDF";

const CompletedInvoices = () => {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [adviserMap, setAdviserMap] = useState({}); // adviserId => username

 useEffect(() => {
  const fetchBillsAndAdvisers = async () => {
    try {
      // Step 1: Fetch all bills
      const billsRes = await axios.get("http://localhost:8080/api/bill");
      const billsData = billsRes.data;

      const enrichedBills = await Promise.all(
        billsData.map(async (bill) => {
          let adviserName = "N/A"; // Default value for adviser name
          try {
            // Step 2: Fetch service record using serviceId from the bill
            const serviceRes = await axios.get(
              `http://localhost:8080/api/servicerecords/${bill.serviceId}`
            );
            const serviceData = serviceRes.data;

            // Step 3: Fetch adviser (user) info using userId from the service
            if (serviceData.adviser && serviceData.adviser.id) {
              const userRes = await axios.get(
                `http://localhost:8080/api/users/${serviceData.adviser.id}`
              );
              adviserName = userRes.data.username || "Unknown";
            }
          } catch (innerErr) {
            console.warn(`Failed to fetch adviser for service ${bill.serviceId}:`, innerErr);
          }

          return {
            ...bill,
            adviserName,
          };
        })
      );

      setBills(enrichedBills);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching bills or adviser data:", error);
      setLoading(false);
    }
  };

  fetchBillsAndAdvisers();
}, []);

  if (loading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" variant="primary" />
      </Container>
    );
  }

  return (
    <Container className="mt-5">
      <h3 className="mb-4">Completed Service Invoices</h3>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Invoice No.</th>
            <th>Customer Name</th>
            <th>Vehicle Number</th>
            <th>Service Adviser</th>
            <th>Total</th>
            <th>Download</th>
          </tr>
        </thead>
        <tbody>
          {bills.map((bill) => (
            <tr key={bill.id}>
              <td>{bill.id}</td>
              <td>{bill.customerName}</td>
              <td>{bill.vehicleNumber}</td>
              <td>{bill.adviserName}</td>
              <td>{bill.totalAmount}</td>
              <td>
                <PDFDownloadLink
                  document={
                    <InvoicePDF
                      invoiceData={{
                        invoiceId: bill.id,
                        customerName: bill.customerName,
                        vehicleName: bill.vehicleNumber,
                        service: "Completed Service",
                        adviserName: bill.adviserName,
                        workItems: bill.workItemIds.split(",").map((id) => ({
                          id,
                          description: `Work Item ${id}`,
                          price: 0
                        })),
                        total: bill.totalAmount
                      }}
                    />
                  }
                  fileName={`invoice_${bill.id}.pdf`}
                  className="btn btn-sm btn-primary"
                >
                  {({ loading }) => (loading ? "Loading..." : "Download PDF")}
                </PDFDownloadLink>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};

export default CompletedInvoices;
