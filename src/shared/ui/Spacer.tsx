import React from 'react';
import { View } from 'react-native';

export const Spacer = ({ height = 16 }: { height?: number }) => (
  <View style={{ height }} />
);
