import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SearchScreen from '../screens/SearchScreen';
import ResultsScreen from '../screens/ResultsScreen';
import CustomerDetailScreen from '../screens/CustomerDetailScreen';
import { Customer } from '../types/customer';

export type RootStackParamList = {
  Search: undefined;
  Results: { results: Customer[]; query: Record<string, string> };
  CustomerDetail: { customer: Customer };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Search" component={SearchScreen} options={{ title: 'Customer Search' }} />
      <Stack.Screen name="Results" component={ResultsScreen} options={{ title: 'Results' }} />
      <Stack.Screen name="CustomerDetail" component={CustomerDetailScreen} options={{ title: 'Customer Detail' }} />
    </Stack.Navigator>
  );
}


