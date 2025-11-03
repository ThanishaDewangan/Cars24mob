import React, { useMemo } from 'react';
import { KeyboardAvoidingView, Platform, View } from 'react-native';
import { Button } from 'react-native-paper';
import FieldRenderer from './FieldRenderer';
import { FieldConfig } from '../config/searchConfig';

interface Props {
  config: Record<string, FieldConfig>;
  values: Record<string, string>;
  onChange: (name: string, value: string) => void;
  onSubmit: () => void;
  onReset: () => void;
  submitting?: boolean;
}

export default function FormRenderer({
  config,
  values,
  onChange,
  onSubmit,
  onReset,
  submitting
}: Props) {
  const orderedFields = useMemo(
    () =>
      Object.entries(config)
        .sort((a, b) => a[1].renderOrder - b[1].renderOrder)
        .map(([name, cfg]) => ({ name, cfg })),
    [config]
  );

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={{ padding: 16 }}>
        {orderedFields.map(({ name, cfg }) => (
          <FieldRenderer
            key={name}
            name={name}
            config={cfg}
            value={values[name] ?? ''}
            onChange={onChange}
          />
        ))}

        <View style={{ flexDirection: 'row', gap: 12, marginTop: 8 }}>
          <Button mode="contained" onPress={onSubmit} loading={!!submitting} disabled={!!submitting}>
            Search
          </Button>
          <Button mode="outlined" onPress={onReset} disabled={!!submitting}>
            Clear
          </Button>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}


