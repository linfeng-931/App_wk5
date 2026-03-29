import { TouchableOpacity, StyleSheet, Text, View, Image } from "react-native";
import { useState } from "react";
import {pickImage} from '../component/photoHandler'

export default function Page() {
  const [photo, setPhoto] = useState(null);

  const handleSelectPhoto = async () => {
    const base64String = await pickImage();
    setPhoto(base64String);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>分享你的照片</Text>
      
      {photo ? (
        <Image
          source={{uri: photo}}
          style={{width: '100%', height: 200, borderRadius: 10}}
        />
      ):(
        <View style={{width: '100%', height: 200, backgroundColor: '#c3c3c3ff', borderRadius: 10}}>
          
        </View>
      )}
      <TouchableOpacity style={styles.btn} onPress={handleSelectPhoto}>
        <Text style={styles.btnText}>選擇照片</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    padding: 24,
    justifyContent:"center",
    backgroundColor: "#ffffffff",
  },
  main: {
    flex: 1,
    justifyContent: "center",
    maxWidth: 960,
    marginHorizontal: "auto",
  },
  title: {
    fontSize: 32,
    fontWeight: 600,
    borderBottomWidth: 1,
    paddingBottom: 10,
    marginBottom: 50,
  },
  subtitle: {
    fontSize: 18,
    opacity: 0.6,
  },
  btn: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
    marginBottom: 10,
    
    // iOS 陰影
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    
    // Android 陰影
    elevation: 5, 
  },
});
