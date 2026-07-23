import {
  ImageBackground,
  TouchableOpacity,
  View,
  Text,
  TextInput,
  Alert,
  StyleSheet,
} from "react-native";
import { useFonts, ChakraPetch_400Regular, ChakraPetch_600SemiBold,
  ChakraPetch_700Bold } from "@expo-google-fonts/chakra-petch";
import { useState } from "react";
import api from "../services/api";
import Header from "../components/header/header";
import colors from "../theme/colors";

export default function Home({navigation}) {

    const [fontsLoaded] = useFonts({
        ChakraPetch_400Regular,
        ChakraPetch_600SemiBold,
        ChakraPetch_700Bold
    });

    if (!fontsLoaded) {
        return null;
    }

    return(
        <ImageBackground source={require("../../assets/images/background.png")} resizeMode="cover" style={styles.background}>
            <View style={styles.overlay}>
                <Header/>
                <Text style={styles.textWelcome}>Seja bem-vindo ao Cârometro Escolar Interativo</Text>
                <Text style={styles.textExplain}>➔ O CEI é um sistema escolar que busca facilitar o trabalho de docentes e coordenadores !</Text>
                <TouchableOpacity style={styles.button} onPress={() => {navigation.navigate("Login")}}>
                    <Text style={styles.buttonText}>É UM MEMBRO DA CORPORAÇÃO? ENTRE JÁ AQUI</Text>
                </TouchableOpacity>
            </View>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    background: {
        flex:1
    },
    overlay: {
        flex: 1,
        backgroundColor: colors.opacityOverlay, // controla o quão escuro fica
        alignItems: "center",
    },
    textWelcome: {
        fontSize:30,
        fontFamily: "ChakraPetch_700Bold",
        color: colors.white,
        alignSelf:"flex-start",
        marginLeft:30,
        marginTop:30
    },
    textExplain: {
        fontSize:28,
        fontFamily: "ChakraPetch_400Regular",
        color: colors.white,
        alignSelf:"flex-start",
        marginLeft:30,
        marginTop:10
    },
    button: {
        width: '90%',
        height:45,

        marginTop: 15,
        paddingHorizontal: 10,
        justifyContent:"center",
        backgroundColor: colors.primaryBlue,
        borderRadius:15,
    },
    buttonText: {
        fontSize:13,
        color:colors.white,
        alignSelf:"center",
        fontWeight: 'bold',
    },
});