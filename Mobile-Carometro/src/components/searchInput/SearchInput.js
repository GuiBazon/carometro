import { View, TextInput, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import colors from "../../theme/colors"

export default function SearchInput({ value, onChange, page="teste" }) {
    return(
        <View style={styles.container}>
            <TextInput
                placeholder={`Filtrar ${page}`}
                value={value}
                onChangeText={onChange}
                placeholderTextColor={colors.gray}
            />
            <MaterialIcons name="search" size={32} style={styles.searchIcon}/>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        width: "97%",
        marginTop: "5%",
        marginBottom:"5%",
        flexDirection:"row",
        backgroundColor: colors.white,
        borderRadius: 12,
        padding: "3%",
        borderWidth: 1.5,
    },
    searchIcon: {
        position:"absolute",
        marginLeft:"95%",
        marginTop:"3.5%"
    }
})
