import { useEffect } from "react";
import "./global.css"
import { PermissionsAndroid, Pressable, Text, TouchableHighlight, Vibration, View } from "react-native";
import notifee, { AndroidCategory, AndroidImportance } from "@notifee/react-native";
export default function App() {
  useEffect(() => {
    PermissionsAndroid.request("android.permission.POST_NOTIFICATIONS")
      .then(permission => {
        if (permission === PermissionsAndroid.RESULTS.GRANTED) {
          console.log('Granted!');
          notifee.createChannel({
            id: 'default',
            name: 'default',
            importance: AndroidImportance.HIGH
          })
        } else {
          console.log('Rejected');
        }
      }
      )
  }, [])
  const sendNotification = async () => await notifee.displayNotification({
    id: 'default',
    title: 'HI',
    body: 'This is the body',
    android: {
      channelId: 'default',
      // importance: AndroidImportance.MIN
    },
  })
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-bold text-blue-500">
        Welcome to Nativewind!
      </Text>
      <Pressable onPress={sendNotification}><Text>KIshor</Text></Pressable>
    </View>
  );
}
