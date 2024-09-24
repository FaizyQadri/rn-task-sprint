import {
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  StatusBar,
} from 'react-native';
import React from 'react';
import Home from './screen/home/home';

const AppEntry = () => {
  return (
    <SafeAreaView style={styles.root}>
      <KeyboardAvoidingView style={styles.root}>
        <StatusBar barStyle={'dark-content'} backgroundColor={'#ffff'} />
        <Home />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default AppEntry;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor:'#F2F4F8'
  },
});
