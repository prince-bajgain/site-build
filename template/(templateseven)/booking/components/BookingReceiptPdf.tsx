"use client";

import dynamic from "next/dynamic";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";


const styles = StyleSheet.create({
  page: {
    backgroundColor: "#ffffff",
    padding: 40,
    fontFamily: "Helvetica",
  },
  header: {
    backgroundColor: "#6C5DD3",
    borderRadius: 8,
    padding: 20,
    marginBottom: 24,
  },
  headerTitle: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  headerSub: {
    color: "#d9d4f7",
    fontSize: 10,
    marginTop: 4,
  },
  successRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  badge: {
    backgroundColor: "#6C5DD3",
    borderRadius: 20,
    width: 36,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  badgeText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
  confirmedTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1a1a2e",
  },
  confirmedSub: {
    fontSize: 10,
    color: "#9190a3",
    marginTop: 2,
  },
  guestName: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#1a1a2e",
    marginBottom: 2,
  },
  guestPhone: {
    fontSize: 10,
    color: "#9190a3",
    marginBottom: 20,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: "#ebe9f6",
    marginBottom: 20,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
  },
  gridItem: {
    width: "30%",
    marginBottom: 16,
  },
  label: {
    fontSize: 8,
    fontWeight: "bold",
    color: "#9190a3",
    textTransform: "uppercase",
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  value: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#1a1a2e",
  },
  footer: {
    marginTop: 32,
    borderTopWidth: 1,
    borderTopColor: "#ebe9f6",
    paddingTop: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  footerText: {
    fontSize: 8,
    color: "#9190a3",
  },
  footerBrand: {
    fontSize: 9,
    fontWeight: "bold",
    color: "#6C5DD3",
  },
});

interface BookingReceiptDocProps {
  guestName: string;
  phone: string;
  room: string;
  checkIn: string;
  checkOut: string;
  nights: string;
  roomPrice: string;
  specialRequests: string;
}

export function BookingReceiptDoc({
  guestName,
  phone,
  room,
  checkIn,
  checkOut,
  nights,
  roomPrice,
  specialRequests,
}: BookingReceiptDocProps) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Booking Receipt</Text>
          <Text style={styles.headerSub}>
            Generated on {new Date().toLocaleDateString()}
          </Text>
        </View>

        {/* Confirmed status */}
        <View style={styles.successRow}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>✓</Text>
          </View>
          <View>
            <Text style={styles.confirmedTitle}>Booking Confirmed</Text>
            <Text style={styles.confirmedSub}>
              Thank you {guestName.split(" ")[0]}! Your reservation is confirmed.
            </Text>
          </View>
        </View>

        {/* Guest info */}
        <Text style={styles.guestName}>{guestName}</Text>
        <Text style={styles.guestPhone}>{phone}</Text>

        <View style={styles.divider} />

        {/* Details grid */}
        <View style={styles.grid}>
          <View style={styles.gridItem}>
            <Text style={styles.label}>Room</Text>
            <Text style={styles.value}>{room}</Text>
          </View>
          <View style={styles.gridItem}>
            <Text style={styles.label}>Check-In</Text>
            <Text style={styles.value}>{checkIn}</Text>
          </View>
          <View style={styles.gridItem}>
            <Text style={styles.label}>Check-Out</Text>
            <Text style={styles.value}>{checkOut}</Text>
          </View>
          <View style={styles.gridItem}>
            <Text style={styles.label}>Nights</Text>
            <Text style={styles.value}>{nights}</Text>
          </View>
          <View style={styles.gridItem}>
            <Text style={styles.label}>Room Price</Text>
            <Text style={styles.value}>Rs {roomPrice}</Text>
          </View>
          <View style={styles.gridItem}>
            <Text style={styles.label}>Special Requests</Text>
            <Text style={styles.value}>{specialRequests || "None"}</Text>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Please keep this receipt for your records.
          </Text>
          <Text style={styles.footerBrand}>Official Booking Receipt</Text>
        </View>
      </Page>
    </Document>
  );
}
