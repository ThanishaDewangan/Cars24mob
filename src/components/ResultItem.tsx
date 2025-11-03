import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { List, Text } from 'react-native-paper';
import { Customer } from '../types/customer';

interface Props {
  customer: Customer;
  onPress: () => void;
}

const getPrimaryPhone = (c: Customer) => c.phones.find(p => p.isPrimary)?.number ?? c.phones[0]?.number ?? '—';
const getPrimaryEmail = (c: Customer) => c.emails.find(e => e.isPrimary)?.address ?? c.emails[0]?.address ?? '—';

export default function ResultItem({ customer, onPress }: Props) {
  return (
    <TouchableOpacity onPress={onPress}>
      <List.Item
        title={`${customer.firstName} ${customer.lastName}`}
        description={() => (
          <View>
            <Text>DOB: {customer.dateOfBirth || '—'}</Text>
            <Text>Phone: {getPrimaryPhone(customer)}</Text>
            <Text>Email: {getPrimaryEmail(customer)}</Text>
          </View>
        )}
        right={() => <List.Icon icon="chevron-right" />}
      />
    </TouchableOpacity>
  );
}


