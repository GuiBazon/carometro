import {
  ImageBackground,
  View,
  StyleSheet,
  TouchableOpacity,
  Text
} from "react-native";
import ImageHeader from "../header/imageHeader";
import colors from "../../theme/colors";
import { MaterialIcons } from "@expo/vector-icons";
import { useFonts, ChakraPetch_400Regular, ChakraPetch_600SemiBold,
  ChakraPetch_700Bold } from "@expo-google-fonts/chakra-petch";

export default function MidOverlayDefault({children, navigation, title = "HOUVE UM ERRO", subtitle = "NA REQUISIÇÃO", goWhere = "Menu", addButton = false, goWhereArrow}) {

    const [fontsLoaded] = useFonts({
        ChakraPetch_400Regular,
        ChakraPetch_600SemiBold,
        ChakraPetch_700Bold
    });

    if (!fontsLoaded) {
        return null;
    }

    return(
        <ImageBackground source={require("../../../assets/images/background.png")} resizeMode="cover" style={styles.background}>
            <View style={styles.overlay}>
                <View style={styles.midView}>
                    <ImageHeader style={styles.imageHeader}/>

                    <View style={styles.header}>
                        <TouchableOpacity onPress={() => goWhereArrow ? navigation.navigate(goWhereArrow) : navigation.goBack()} style={styles.backButton}>
                            <MaterialIcons name="arrow-back" size={35}/>
                        </TouchableOpacity>

                        <View style={styles.headerText}>

                            <Text style={styles.title}>
                                {title}
                            </Text>

                            <View style={styles.line}/>

                            <Text style={styles.subtitle}>
                                {subtitle}
                            </Text>
                        {addButton === true && (
                            <TouchableOpacity style={styles.addButton} onPress={() => navigation.navigate(goWhere)}>
                                <Text style={{color: "#fff", fontSize: 30}}>+</Text>
                            </TouchableOpacity>
                        )}

                        </View>

                    </View>

                    {children}
                </View>
            </View>
        </ImageBackground>
    )
}

const styles = StyleSheet.create({
    header: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        width: "100%",
        marginTop: "-22%",
        marginLeft:"5%"
    },

    backButton: {
        width: 60,
        height: 60,
        borderRadius: 26,
        borderWidth: 2,
        borderColor: "#000",
        justifyContent: "center",
        alignItems: "center",
    },

    headerText: {
        flex: 1,
    },

    title: {
        fontSize: 16,
        marginBottom:"-2%",
        fontFamily: "ChakraPetch_600SemiBold",
    },

    subtitle: {
        fontSize: 12,
        color: "#666",
        marginTop:"-2%",
        fontFamily: "ChakraPetch_400Regular",
    },

    line: {
        width: "70%",
        height: 2,
        backgroundColor: colors.black,
        marginVertical: 10,
    },

    addButton: {
        position: "absolute",
        right: "8%",
        top:"6%",
        backgroundColor: colors.primaryBlue,
        width: "15%",
        height: "68%",
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
    },

    background: {
        flex:1
    },

    overlay: {
        flex: 1,
        backgroundColor: colors.opacityOverlay, // controla o quão escuro fica
        alignItems: "center",
        justifyContent:"center"
    },

    midView: {
        width: "90%",
        height: "85%",
        backgroundColor: colors.white,
        borderRadius: 10,
        alignItems: "center",
    },

    imageHeader: {
        position: "absolute",
        top: "-25%",     // ajusta fino aqui
        right: "-5%",   // joga pro canto direito
        zIndex: 10, 
    }
}) 