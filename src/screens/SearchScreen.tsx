import React, { useState } from 'react';
import { Alert, ScrollView } from 'react-native';
import { searchConfig } from '../config/searchConfig';
import FormRenderer from '../components/FormRenderer';
import { searchCustomers } from '../utils/api';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Search'>;

export default function SearchScreen({ navigation }: Props) {
  const [values, setValues] = useState<Record<string, string>>({
    firstName: '',
    lastName: '',
    dateOfBirth: ''
  });
  const [loading, setLoading] = useState(false);

  const onChange = (name: string, value: string) =>
    setValues((prev) => ({ ...prev, [name]: value }));

  const onReset = () =>
    setValues({ firstName: '', lastName: '', dateOfBirth: '' });

  const onSubmit = async () => {
    try {
      setLoading(true);
      const results = await searchCustomers(values);
      navigation.navigate('Results', { results, query: values });
    } catch (e: any) {
      Alert.alert('Error', e?.message ?? 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView keyboardShouldPersistTaps="handled">
      <FormRenderer
        config={searchConfig}
        values={values}
        onChange={onChange}
        onReset={onReset}
        onSubmit={onSubmit}
        submitting={loading}
      />
    </ScrollView>
  );
}


