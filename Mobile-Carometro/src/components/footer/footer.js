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
import colors from "../../theme/colors";


export default function footer(){
    return(
        <View style={styles.footer}>

        </View>
    )
}

const styles = StyleSheet.create({
  footer: {
    position: "absolute",
    bottom: 0,

    width:"100%",
    height:120,
    backgroundColor: colors.primaryBlue,
    display: "flex",
    flexDirection:'row',
    justifyContent: "flex-end",

  }
})