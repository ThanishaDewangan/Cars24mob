import React from 'react';
import { View } from 'react-native';
import { TextInput } from 'react-native-paper';
import { FieldConfig } from '../config/searchConfig';

interface Props {
  name: string;
  config: FieldConfig;
  value: string;
  onChange: (name: string, value: string) => void;
}

export default function FieldRenderer({ name, config, value, onChange }: Props) {
  if (config.type === 'text' || config.type === 'date') {
    return (
      <View style={{ marginBottom: 12 }}>
        <TextInput
          mode="outlined"
          label={config.label}
          placeholder={config.placeholder}
          value={value}
          onChangeText={(t) => onChange(name, t)}
          keyboardType={config.type === 'date' ? 'numbers-and-punctuation' : 'default'}
          autoCapitalize="none"
        />
      </View>
    );
  }
  return null;
}


