"use client";

import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  PDFDownloadLink,
} from "@react-pdf/renderer";
import { useAppSelector } from "@/store/hooks";
import Image from "next/image";

const ACCENT       = "#491A53";
const ACCENT_LIGHT = "#F2F2F2";
const INK          = "#000000";
const MUTED        = "#666666";
const BORDER       = "#CCCCCC";
const RULE         = "#999999";

const styles = StyleSheet.create({
  page: {
    backgroundColor: "#ffffff",
    padding: 36,
    fontFamily: "Helvetica",
    color: INK,
  },

  masthead: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 18,
  },
  hotelTag: {
    fontSize: 14,
    color: MUTED,
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  invoiceMeta: {
    alignItems: "flex-end",
  },
  invoiceTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: INK,
  },
  invoiceNo: {
    fontSize: 8,
    color: MUTED,
    marginTop: 3,
  },

  goldRule: {
    height: 2,
    backgroundColor: RULE,
    marginBottom: 20,
  },

  statusStrip: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: ACCENT,
    borderRadius: 6,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 22,
  },
  statusLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  statusBadge: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  statusBadgeText: {
    color: ACCENT,
    fontSize: 13,
    fontWeight: "bold",
  },
  statusText: {
    color: "#ffffff",
    fontSize: 11,
    fontWeight: "bold",
    letterSpacing: 0.5,
  },
  statusDate: {
    color: "#cccccc",
    fontSize: 8,
  },

  infoRow: {
    flexDirection: "row",
    marginBottom: 22,
  },
  infoCol: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 7.5,
    fontWeight: "bold",
    color: MUTED,
    textTransform: "uppercase",
    letterSpacing: 1.2,
    marginBottom: 5,
  },
  infoName: {
    fontSize: 13,
    fontWeight: "bold",
    color: INK,
    marginBottom: 2,
  },
  infoDetail: {
    fontSize: 9.5,
    color: "#333333",
    marginBottom: 2,
  },

  sectionTitle: {
    fontSize: 8.5,
    fontWeight: "bold",
    color: ACCENT,
    textTransform: "uppercase",
    letterSpacing: 1.2,
    marginBottom: 8,
  },

  table: {
    marginBottom: 4,
  },
  tableHeaderRow: {
    flexDirection: "row",
    backgroundColor: ACCENT_LIGHT,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 4,
  },
  tableHeaderCell: {
    fontSize: 8,
    fontWeight: "bold",
    color: ACCENT,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  tableRow: {
    flexDirection: "row",
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
  },
  tableCell: {
    fontSize: 9.5,
    color: INK,
  },
  tableCellMuted: {
    fontSize: 8.5,
    color: MUTED,
    marginTop: 1,
  },

  colDesc: { width: "46%" },
  colQty: { width: "14%", textAlign: "center" },
  colRate: { width: "20%", textAlign: "right" },
  colAmount: { width: "20%", textAlign: "right" },

  totalsBlock: {
    marginTop: 14,
    alignSelf: "flex-end",
    width: "50%",
  },
  totalsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 5,
  },
  totalsLabel: {
    fontSize: 9,
    color: "#4A4A5A",
  },
  totalsValue: {
    fontSize: 9,
    color: INK,
  },
  grandTotalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: ACCENT,
    borderRadius: 4,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginTop: 6,
  },
  grandTotalLabel: {
    fontSize: 10.5,
    fontWeight: "bold",
    color: "#ffffff",
  },
  grandTotalValue: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#ffffff",
  },

  notesBlock: {
    marginTop: 26,
    padding: 12,
    backgroundColor: "#F8F8F8",
    borderLeftWidth: 3,
    borderLeftColor: RULE,
    borderRadius: 2,
  },
  notesLabel: {
    fontSize: 7.5,
    fontWeight: "bold",
    color: MUTED,
    textTransform: "uppercase",
    letterSpacing: 1.2,
    marginBottom: 4,
  },
  notesText: {
    fontSize: 9.5,
    color: "#4A4A5A",
  },

  footer: {
    marginTop: 36,
    borderTopWidth: 1,
    borderTopColor: BORDER,
    paddingTop: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  footerNote: {
    fontSize: 7.5,
    color: MUTED,
    maxWidth: "70%",
  },
  footerBrand: {
    fontSize: 8,
    fontWeight: "bold",
    color: ACCENT,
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
  invoiceNo?: string;
  primaryColor?: string;
  secondaryColor?: string;
  accentColor?: string;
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
  invoiceNo,
  primaryColor = ACCENT,
  secondaryColor = ACCENT_LIGHT,
  accentColor = RULE,
}: BookingReceiptDocProps) {
  const dynStyles = {
    statusStrip:    { backgroundColor: primaryColor },
    statusBadge:    { backgroundColor: "#ffffff" },
    statusBadgeText:{ color: primaryColor },
    statusText:     { color: "#ffffff" },
    statusDate:     { color: secondaryColor },
    goldRule:       { backgroundColor: accentColor },
    headerTitle:    { color: primaryColor },
    headerSub:      { color: primaryColor },
    invoiceTitle:   { color: primaryColor },
    tableHeaderRow: { backgroundColor: secondaryColor },
    tableHeaderCell:{ color: "#ffffff" },
    grandTotalRow:  { backgroundColor: primaryColor },
    grandTotalLabel:{ color: "#ffffff" },
    grandTotalValue:{ color: "#ffffff" },
    sectionTitle:   { color: primaryColor },
    footerBrand:    { color: primaryColor },
    notesLeftBorder:{ borderLeftColor: accentColor },
  };

  const nightsNum = parseFloat(nights) || 0;
  const rate = parseFloat(roomPrice.replace(/,/g, "")) || 0;
  const total = rate * nightsNum;

  const fmt = (n: number) =>
    n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const today = new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const genInvoiceNo =
    invoiceNo ??
    `INV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.masthead}>
          <View>
            <Text style={styles.hotelTag}>Reservation Invoice</Text>
          </View>
          <View style={styles.invoiceMeta}>
            <Text style={styles.invoiceTitle}>INVOICE</Text>
            <Text style={styles.invoiceNo}>No. {genInvoiceNo}</Text>
            <Text style={styles.invoiceNo}>Issued {today}</Text>
          </View>
        </View>
        <View style={[styles.goldRule, { backgroundColor: dynStyles.goldRule.backgroundColor }]} />

        {/* Status strip */}
        <View style={[styles.statusStrip, dynStyles.statusStrip]}>
          <View style={styles.statusLeft}>
            <Text style={[styles.statusText, dynStyles.statusText]}>BOOKING CONFIRMED &amp; PAID</Text>
          </View>
          <Text style={[styles.statusDate, dynStyles.statusDate]}>Thank you for choosing</Text>
        </View>

        {/* Guest / Stay info */}
        <View style={styles.infoRow}>
          <View style={styles.infoCol}>
            <Text style={styles.infoLabel}>Billed To</Text>
            <Text style={styles.infoName}>{guestName}</Text>
            <Text style={styles.infoDetail}>{phone}</Text>
          </View>
          <View style={styles.infoCol}>
            <Text style={styles.infoLabel}>Stay Duration</Text>
            <Text style={styles.infoDetail}>Check-In: {checkIn}</Text>
            <Text style={styles.infoDetail}>Check-Out: {checkOut}</Text>
          </View>
          <View style={styles.infoCol}>
            <Text style={styles.infoLabel}>Room</Text>
            <Text style={styles.infoDetail}>{room}</Text>
            <Text style={styles.infoDetail}>{nights} Night(s)</Text>
          </View>
        </View>

        {/* Itemized charges */}
        <Text style={[styles.sectionTitle, dynStyles.sectionTitle]}>Charges</Text>
        <View style={styles.table}>
          <View style={[styles.tableHeaderRow, dynStyles.tableHeaderRow]}>
            <Text style={[styles.tableHeaderCell, styles.colDesc, dynStyles.tableHeaderCell]}>Description</Text>
            <Text style={[styles.tableHeaderCell, styles.colQty, dynStyles.tableHeaderCell]}>Nights</Text>
            <Text style={[styles.tableHeaderCell, styles.colRate, dynStyles.tableHeaderCell]}>Rate</Text>
            <Text style={[styles.tableHeaderCell, styles.colAmount, dynStyles.tableHeaderCell]}>Amount</Text>
          </View>

          <View style={styles.tableRow}>
            <View style={styles.colDesc}>
              <Text style={styles.tableCell}>{room}</Text>
              <Text style={styles.tableCellMuted}>Room charges</Text>
            </View>
            <Text style={[styles.tableCell, styles.colQty]}>{nights}</Text>
            <Text style={[styles.tableCell, styles.colRate]}>Rs {fmt(rate)}</Text>
            <Text style={[styles.tableCell, styles.colAmount]}>Rs {fmt(total)}</Text>
          </View>
        </View>

        {/* Totals */}
        <View style={styles.totalsBlock}>
          <View style={[styles.grandTotalRow, dynStyles.grandTotalRow]}>
            <Text style={[styles.grandTotalLabel, dynStyles.grandTotalLabel]}>Total Paid</Text>
            <Text style={[styles.grandTotalValue, dynStyles.grandTotalValue]}>Rs {fmt(total)}</Text>
          </View>
        </View>

        {/* Special requests */}
        <View style={[styles.notesBlock, { borderLeftColor: dynStyles.notesLeftBorder.borderLeftColor }]}>
          <Text style={styles.notesLabel}>Special Requests</Text>
          <Text style={styles.notesText}>{specialRequests || "None"}</Text>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerNote}>
            This is a computer-generated invoice and serves as an official
            record of your reservation. Please retain it for your records.
          </Text>
        </View>
      </Page>
    </Document>
  );
}

// ─── Download Button (default export — dynamically imported by BookingConformation) ───

interface DownloadReceiptButtonProps {
  guestName: string;
  phone: string;
  room: string;
  checkIn: string;
  checkOut: string;
  nights: string;
  roomPrice: string;
  specialRequests: string;
  fontStyle: React.CSSProperties;
}

export default function DownloadReceiptButton({
  guestName,
  phone,
  room,
  checkIn,
  checkOut,
  nights,
  roomPrice,
  specialRequests,
  fontStyle,
}: DownloadReceiptButtonProps) {
  const theme = useAppSelector((state) => state.currentOrganization.theme);
  const primaryColor   = theme?.primary_color   ?? ACCENT;
  const secondaryColor = theme?.secondary_color  ?? ACCENT_LIGHT;
  const accentColor    = theme?.accent_color     ?? RULE;

  const filename = `booking-receipt-${guestName.replace(/\s+/g, "-").toLowerCase()}.pdf`;

  return (
    <PDFDownloadLink
      document={
        <BookingReceiptDoc
          guestName={guestName}
          phone={phone}
          room={room}
          checkIn={checkIn}
          checkOut={checkOut}
          nights={nights}
          roomPrice={roomPrice}
          specialRequests={specialRequests}
          primaryColor={primaryColor}
          secondaryColor={secondaryColor}
          accentColor={accentColor}
        />
      }
      fileName={filename}
    >
      {({ loading }) => (
        <button
          disabled={loading}
          className="w-full sm:w-auto border border-secondary text-secondary text-sm font-bold tracking-wide uppercase px-8 py-3 rounded-lg cursor-pointer hover:bg-secondary/5 transition-colors text-center disabled:opacity-50"
          style={fontStyle}
        >
          {loading ? "Preparing..." : "Download Receipt"}
        </button>
      )}
    </PDFDownloadLink>
  );
}