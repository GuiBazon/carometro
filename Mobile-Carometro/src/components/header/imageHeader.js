import {
  ImageBackground,
  TouchableOpacity,
  View,
  Text,
  TextInput,
  Alert,
  StyleSheet,
  Image
} from "react-native";
import { useFonts, ChakraPetch_400Regular, ChakraPetch_600SemiBold,
  ChakraPetch_700Bold } from "@expo-google-fonts/chakra-petch";
import colors from "../../theme/colors";
import { useState } from "react";

// Header somente com a imagem.

export default function imageHeader({style}){

    return(
        <View style={styles.header}>
            <Image source={require("../../../assets/images/logo.png")} style={[styles.image, style]}/>
        </View>
    )
}

const styles = StyleSheet.create({
    header: {
        width:"100%",
        height:120,
        display: "flex",
        flexDirection:'row',
        justifyContent: "flex-end",
    },
    image: {
        width:100,
        height:80,
        bottom:-50
    },
})