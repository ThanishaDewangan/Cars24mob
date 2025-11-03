import React from 'react';
import { ScrollView, View } from 'react-native';
import { Card, Divider, Text } from 'react-native-paper';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'CustomerDetail'>;

export default function CustomerDetailScreen({ route }: Props) {
  const { customer } = route.params;

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Card style={{ marginBottom: 16 }}>
        <Card.Title title="Basic Information" />
        <Card.Content>
          <Text>Name: {customer.firstName} {customer.lastName}</Text>
          <Text>DOB: {customer.dateOfBirth}</Text>
          <Text>Marital Status: {customer.maritalStatus}</Text>
          <Text>Secure ID: {customer.secureId}</Text>
        </Card.Content>
      </Card>

      <Card style={{ marginBottom: 16 }}>
        <Card.Title title="Addresses" />
        <Card.Content>
          {customer.addresses.map((a) => (
            <View key={a.id} style={{ marginBottom: 12 }}>
              <Text>{a.type}</Text>
              <Text>{a.street}</Text>
              <Text>{a.city}, {a.state} {a.zipCode}</Text>
              <Divider style={{ marginTop: 8 }} />
            </View>
          ))}
          {customer.addresses.length === 0 && <Text>—</Text>}
        </Card.Content>
      </Card>

      <Card style={{ marginBottom: 16 }}>
        <Card.Title title="Phones" />
        <Card.Content>
          {customer.phones.map((p) => (
            <View key={p.id} style={{ marginBottom: 12 }}>
              <Text>{p.type}{p.isPrimary ? ' (Primary)' : ''}</Text>
              <Text>{p.number}</Text>
              <Divider style={{ marginTop: 8 }} />
            </View>
          ))}
          {customer.phones.length === 0 && <Text>—</Text>}
        </Card.Content>
      </Card>

      <Card>
        <Card.Title title="Emails" />
        <Card.Content>
          {customer.emails.map((e) => (
            <View key={e.id} style={{ marginBottom: 12 }}>
              <Text>{e.type}{e.isPrimary ? ' (Primary)' : ''}</Text>
              <Text>{e.address}</Text>
              <Divider style={{ marginTop: 8 }} />
            </View>
          ))}
          {customer.emails.length === 0 && <Text>—</Text>}
        </Card.Content>
      </Card>
    </ScrollView>
  );
}


