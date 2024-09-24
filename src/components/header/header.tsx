import {Pressable, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import Menu from '../../assets/svg/menu';

const Header = () => {
  return (
    <View style={styles.headerRoot}>
      <Text style={styles.headerTitle}>Business & First Class Reviews</Text>
      <Pressable 
      style={styles.icon}
      android_ripple={{
        radius:32,
        color:"#232323"
      }}
      >
      <Menu width={32} height={32}  />

      </Pressable>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  headerRoot: {
    height: 80,
    width:'100%',
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal:20
  },
  headerTitle: {
    color: '#232323',
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 20,
    textAlign: 'left',
    includeFontPadding:false,
    // padding:0,
    // margin:0
  },
  icon:{
    width:32,
    height:32,
    alignItems:"center",
    justifyContent:"center"
  }
});
