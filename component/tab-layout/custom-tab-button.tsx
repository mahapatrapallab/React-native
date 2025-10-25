// components/CustomTabButton.tsx
import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';

export default function CustomTabButton({...props}) {
  return (
    <TouchableOpacity {...props} style={[props.style,styles.buttonContainer]}>
      {props.children}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  buttonContainer: {
    padding:5,
    borderRadius:20,
    justifyContent:'flex-start'
  },
});
