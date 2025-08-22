import React from 'react';
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet
} from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    padding: 30
  },
  section: {
    marginBottom: 10
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold'
  },
  table: {
    marginTop: 10,
    border: '1px solid #000'
  },
  tableRow: {
    flexDirection: 'row',
    borderBottom: '1px solid #000'
  },
  tableCell: {
    flex: 1,
    padding: 5,
    fontSize: 12,
    textAlign: 'center'
  },
  total: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: 'bold'
  }
});

const InvoicePDF = ({ invoiceData }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.section}>
        <Text style={styles.header}>Invoice ID: {invoiceData.invoiceId}</Text>
        <Text>Customer Name: {invoiceData.customerName}</Text>
        <Text>Vehicle Name: {invoiceData.vehicleName}</Text>
        <Text>Service: {invoiceData.service}</Text>
        <Text>Service Adviser: {invoiceData.adviserName}</Text>

      </View>

      <View style={styles.section}>
        <Text style={styles.header}>Work Items</Text>
        <View style={styles.table}>
          <View style={styles.tableRow}>
            <Text style={styles.tableCell}>ID</Text>
            <Text style={styles.tableCell}>Description</Text>
            <Text style={styles.tableCell}>Price</Text>
          </View>
          {invoiceData.workItems.map(item => (
            <View style={styles.tableRow} key={item.id}>
              <Text style={styles.tableCell}>{item.id}</Text>
              <Text style={styles.tableCell}>{item.description}</Text>
              <Text style={styles.tableCell}>${item.price}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.total}>Total: ${invoiceData.total}</Text>
      </View>
    </Page>
  </Document>
);

export default InvoicePDF;
