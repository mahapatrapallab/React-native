import { CPFonts } from '@/assets/fonts/CrimsonPro/crimson-pro';
import { UFonts } from '@/assets/fonts/Urbanist/urbanist';
import DrawerToggleButton from '@/component/drawer-layout/drawer-toggle-button';
import Logout from '@/component/drawer-layout/logout';
import { useFonts } from 'expo-font';
import { Drawer } from 'expo-router/drawer';
import { StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

// const Drawer=createDrawerNavigator();

export default function RootLayout() {

  const CPfonts=useFonts(CPFonts);
  const Ufonts=useFonts(UFonts);

  if(CPfonts[0]!=true||Ufonts[0]!=true)
      return null;

  return (
    <SafeAreaProvider>
      <StatusBar translucent={false} backgroundColor='black' barStyle='light-content'></StatusBar>
      <SafeAreaView style={{flex:1}}>
        <Drawer
          drawerContent={(props)=><Logout {...props} />}
          screenLayout={({children})=><View style={{flex:1,flexDirection:'column-reverse'}}>{children}</View>}//,backgroundColor:'lightgoldenrodyellow'
          screenOptions={({navigation})=>({
            headerStatusBarHeight:0,
            headerTitleAlign: 'center',
            headerTitleStyle:styles.headerTitleStyle,
            headerStyle: styles.headerStyle,
            headerTintColor:'darkgoldenrod',
            headerLeft:({tintColor})=><DrawerToggleButton navigation={navigation} tintColor={tintColor} />,
            drawerStyle: styles.drawerStyle,
            drawerItemStyle: styles.drawerItem,
            drawerActiveBackgroundColor: 'silver',
            drawerActiveTintColor:'darkgoldenrod',
            drawerInactiveTintColor:'goldenrod',
            drawerLabelStyle: styles.drawerLabel,
          })}>
          <Drawer.Screen name="profile" options={{ title: 'Profile' }} />
          <Drawer.Screen name="student-corner" options={{title: 'Student Corner'}} />
          <Drawer.Screen name='teachers-assistant' options={{title: 'Teacher\'s Assistant'}} />
          <Drawer.Screen name="download" options={{ title: 'Download' }} />
          <Drawer.Screen name="about" options={{ title: 'About' }} />
          <Drawer.Screen name="contact" options={{ title: 'Contact' }} />
        </Drawer>
        </SafeAreaView>
        </SafeAreaProvider>
  );
}

const styles= StyleSheet.create({
  headerStyle:{
    borderWidth:1,
    borderColor:'white'
  },
  headerTitleStyle:{
    fontFamily:'CP-medium',
    fontSize:26
  },
  drawerStyle:{
    borderWidth:1,
    borderColor:'goldenrod',
    width:'75%'
  },
  drawerItem:{
    borderRadius: 5,
  },
  drawerLabel:{
    fontFamily:'U-medium',
    fontSize: 24,
    lineHeight:28
  }
});
