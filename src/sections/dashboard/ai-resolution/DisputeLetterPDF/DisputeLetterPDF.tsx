import {
  Document,
  Image,
  Page,
  StyleSheet,
  Text,
  View,
} from '@react-pdf/renderer';
import { format, parseISO } from 'date-fns';
import React from 'react';
import { AnyObject } from 'yup/lib/types';

interface IProps {
  selectedDisputeLetter: AnyObject;
  user: AnyObject;
  address: AnyObject;
  disputeImages: AnyObject[];
  mailingAddress: string[];
}

// Create styles
const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: '#FFF',
    padding: '30px',
  },
  section: {
    margin: '10px',
  },
  subject: {
    marginBottom: '25px',
  },
  subjectText: {
    fontSize: '12px',
    fontStyle: 'bold',
    fontWeight: 700,
    color: '#000',
    lineHeight: '1.4px',
  },
  letterArea: {
    marginBottom: '15px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  letterText: {
    fontSize: '12px',
    color: '#000',
    lineHeight: '1.4px',
  },
  letterTextMb: {
    fontSize: '12px',
    color: '#000',
    lineHeight: '1.4px',
    marginBottom: '10px',
  },
  text: {
    fontSize: '12px',
    marginBottom: '10px',
  },
  signature: {},
  divider: {
    backgroundColor: '#000',
    marginTop: '56px',
    marginBottom: '10px',
    width: '149px',
    height: '1px',
  },
  dateSeparator: {
    margin: '15px 0px',
  },
  attachments: {
    margin: '20px 0px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
});

// Create Document Component
function DisputeLetterPDF({
  selectedDisputeLetter,
  user,
  address,
  mailingAddress,
  disputeImages,
}: IProps) {
  const username = `${user.data.firstName} ${user.data.lastName}`;
  const completeAddress = `${address.data.street}, ${address.data.city}, ${address.data.state}, ${address.data.country}, ${address.data.zipCode}`;
  const dob = format(parseISO(user.data.birthDate), 'dd/MM/yyyy');

  return (
    <Document>
      <Page size='A4' style={styles.page}>
        <View style={styles.section}>
          <Text style={styles.letterText}>{username}</Text>
          <Text style={styles.letterText}>{completeAddress}</Text>
          <Text style={styles.letterText}>Telephone: {user.data.phone}</Text>
          <Text style={styles.letterText}>Date of Birth: {dob}</Text>
          <Text style={styles.letterText}>
            SSN#: {user.data.ssn.substr(-4)}
          </Text>
          <View style={styles.dateSeparator}>
            <Text style={styles.letterText}>
              {selectedDisputeLetter.letterCreateDate}
            </Text>
          </View>
          {mailingAddress.map((mailAddress) => (
            <Text style={styles.letterText}>{mailAddress}</Text>
          ))}
        </View>
        <View style={styles.section}>
          <View style={styles.subject}>
            <Text style={styles.subjectText}>
              {selectedDisputeLetter.subject}
            </Text>
          </View>

          <View style={styles.letterArea}>
            <Text style={styles.letterText}>
              {selectedDisputeLetter.greetings.start}
            </Text>
            {selectedDisputeLetter.greetings.content.map((content: string) => (
              <Text style={styles.letterText}>{content}</Text>
            ))}
          </View>

          <View style={styles.letterArea}>
            {selectedDisputeLetter.relevantFcra.map((content: string) => (
              <Text style={styles.letterText}>{content}</Text>
            ))}
          </View>

          {selectedDisputeLetter.disputedAccounts.map((dispute: any) => (
            <>
              <Text style={styles.letterText}>{dispute.reason}</Text>
              <Text style={styles.letterText}>{dispute.creditor}</Text>
              <Text style={styles.letterTextMb}>{dispute.account}</Text>
            </>
          ))}

          <View style={styles.letterArea}>
            <Text style={styles.letterText}>
              {selectedDisputeLetter?.userInstructions}
            </Text>
          </View>

          <View style={styles.letterArea}>
            <Text style={styles.letterText}>
              {selectedDisputeLetter.enclosures.start}
            </Text>
            <View>
              {selectedDisputeLetter.enclosures.documents.map(
                (content: string) => (
                  <Text style={styles.letterText}>{content}</Text>
                ),
              )}
            </View>

            {selectedDisputeLetter.enclosures.end.map((content: string) => (
              <Text style={styles.letterText}>{content}</Text>
            ))}
          </View>

          <View style={styles.signature}>
            <Text style={styles.letterText}>Sincerely,</Text>
            <View style={styles.divider} />
            <Text style={styles.letterText}>{username}</Text>
          </View>
        </View>
        <View style={styles.section}>
          <View style={styles.attachments}>
            {disputeImages.map((image) => (
              <Image src={image.payload.url} />
            ))}
          </View>
        </View>
      </Page>
    </Document>
  );
}

export default DisputeLetterPDF;
