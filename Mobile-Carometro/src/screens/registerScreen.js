import {
  ImageBackground,
  TouchableOpacity,
  View,
  Text,
  TextInput,
  Alert,
  StyleSheet,
  Modal
} from "react-native";
import { useFonts, ChakraPetch_400Regular, ChakraPetch_600SemiBold,
  ChakraPetch_700Bold } from "@expo-google-fonts/chakra-petch";
import { useState } from "react";
import api from "../services/api";
import { Picker } from '@react-native-picker/picker';
import { Platform } from "react-native";
import colors from "../theme/colors";
import ImageHeader from "../components/header/imageHeader";
import ModalCustom from "../components/modal/modal"

export default function Register({navigation}) {

    const [user, setUser] = useState({ user_name:"", user_cpf:"", user_email: "", user_type:""  });
    const[modal, openModal] = useState({
        visible: false,
        type: "",
        message: ""
    })

    const [fontsLoaded] = useFonts({
        ChakraPetch_400Regular,
        ChakraPetch_600SemiBold,
        ChakraPetch_700Bold
    });

    if (!fontsLoaded) {
        return null;
    }

    const closeModal = () => {
        openModal({ ...modal, visible: false });
    };

    function onChange(name, value) {
        setUser({ ...user, [name]: value });
    }

    async function register(){
        try {
            const response = await api.postCadastro(user);
            
            openModal({
                visible: true,
                type: "success",
                message: response.data.message
            })

        } catch (error) {
            openModal({
                visible: true,
                type: "error",
                message: error.response.data.message
            })

            console.log(error.response.data.message);
        }
    }
    return(
        <ImageBackground source={require("../../assets/images/background.png")} resizeMode="cover" style={styles.background}>
            <View style={styles.overlay}>

            <ModalCustom
                modal={modal}
                firstIcon="📧"
                iconError="❌"
                messageButton="OK"
                onClose={() => closeModal()}
            />

            <ImageHeader/>

            <Text style={styles.text}>Cadastro</Text>

            <TextInput
                style={styles.input}
                placeholder="Nome de Usuário" 
                placeholderTextColor={colors.gray}
                value={user.user_name}
                onChangeText={(value) => onChange("user_name", value)}
            />

            <TextInput
                style={styles.input}
                placeholder="CPF" 
                placeholderTextColor={colors.gray}
                value={user.user_cpf}
                maxLength={14}
                keyboardType="numeric"
                onChangeText={(value) => onChange("user_cpf", value)}
            />

            <TextInput
                style={styles.input}
                placeholder="Email" 
                autoCapitalize="none"
                placeholderTextColor={colors.gray}
                value={user.user_email}
                onChangeText={(value) => onChange("user_email", value)}
            />

            <View style={styles.pickerContainer}>
                <Picker selectedValue={user.user_type} onValueChange={(value) => onChange("user_type", value)} style={styles.picker}>
                    <Picker.Item label="Selecione um Cargo ↴" value=""/>
                    <Picker.Item label="REGULAR" value="regular"/>
                    <Picker.Item label="ADMIN" value="admin"/>
                </Picker>
            </View>

            <TouchableOpacity style={styles.button} onPress={register}>
                <Text style={styles.buttonText}>Cadastrar Usuário</Text>
            </TouchableOpacity>
            <Text style={{color:colors.white, marginTop:10, fontWeight:"bold"}} onPress={() => navigation.goBack()}>
                Voltar
            </Text>
            </View>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    background: {
        flex:1,
    },
    overlay: {
        flex: 1,
        backgroundColor: colors.opacityOverlay, // controla o quão escuro fica
        alignItems: "center",
    },
    
    text: {
        fontSize: 60,
        fontWeight: '',
        marginTop: -30,
        color: colors.white,
        fontFamily:"ChakraPetch_400Regular"
    },
    input: {
        width: '80%',
        borderBottomWidth: 1,
        marginTop: 30,
        paddingHorizontal: 10,
        paddingVertical: 18,
        backgroundColor: colors.white,
        borderRadius:15,
    },
    inputpass: {
        width: '80%',
        borderBottomWidth: 1,
        marginTop: 30,
        paddingHorizontal: 10,
        paddingVertical: 18,
        backgroundColor: colors.white,
        borderRadius:15,
    },
    pickerContainer: {
        width: "80%",
        backgroundColor: colors.white,
        borderRadius: 15,
        marginTop: 30,
        justifyContent: "center",
        height: 55,
        ...(Platform.OS === "ios" && {
            height:130
        }),
        overflow: "hidden"
    },

    picker: {
        width: "100%",
    },

    button: {
        width: '80%',
        height:45,

        marginTop: 30,
        paddingHorizontal: 10,
        justifyContent:"center",
        backgroundColor: colors.primaryBlue,
        borderRadius:15,
    },
    buttonText: {
        color:colors.white,
        fontWeight:"bold",
        alignSelf:"center",
        fontWeight: 'bold',
    },
    mensagem: {
        marginTop: 10,
        fontSize: 16,
        textAlign: "center",
    },

    boxMensagem: {
    width: "80%",
    padding: 12,
    borderRadius: 12,
    marginTop: 20,
    alignItems: "center",
    },

    textMensagem: {
        color: colors.white,
        fontSize: 14,
        textAlign: "center",
        fontWeight: "600",
    },

    erroBox: {
        backgroundColor: colors.error,
    },

    sucessoBox: {
        backgroundColor: colors.success,
    },
})