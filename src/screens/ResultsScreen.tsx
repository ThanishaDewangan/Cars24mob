import React, { useCallback, useState } from 'react';
import { RefreshControl, FlatList, View } from 'react-native';
import { Text } from 'react-native-paper';
import ResultItem from '../components/ResultItem';
import { searchCustomers } from '../utils/api';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation';
import { Customer } from '../types/customer';

type Props = NativeStackScreenProps<RootStackParamList, 'Results'>;

export default function ResultsScreen({ route, navigation }: Props) {
  const { results: initialResults, query } = route.params;
  const [results, setResults] = useState<Customer[]>(initialResults);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      const fresh = await searchCustomers(query);
      setResults(fresh);
    } finally {
      setRefreshing(false);
    }
  }, [query]);

  return (
    <FlatList
      data={results}
      keyExtractor={(item) => item.id}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      ListEmptyComponent={
        <View style={{ padding: 24 }}>
          <Text>No results found.</Text>
        </View>
      }
      renderItem={({ item }) => (
        <ResultItem
          customer={item}
          onPress={() => navigation.navigate('CustomerDetail', { customer: item })}
        />
      )}
    />
  );
}


