import {
  TouchableOpacity,
  View,
  Text,
  StyleSheet,
  FlatList,
} from "react-native";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

//Imports do projeto
import api from "../services/api";
import colors from "../theme/colors";
import { MaterialIcons } from "@expo/vector-icons";
import ModalCustom from "../components/modal/modal";
import MidOverlayDefault from "../components/overlays/midOverlay";

export default function LogsScreen ({navigation}) {
  const [logs, setLogs] = useState([]);
  const [visibleLogs, setVisibleLogs] = useState(20)
  
  async function getAllLogs(){
    try {
      const response = await api.getAllLogs()
      setLogs(response.data.data)
    } 
    catch (error) {
      console.log("Erro na requisição:", error)
    }
  }

  useEffect(() => {
        getAllLogs();
  }, []);

  return(
    <MidOverlayDefault 
      navigation={navigation}
      title={`Notificações Gerais do sistema !`}
      subtitle={`Visualize aqui os registros do sistema !`}
    >

    <View style={styles.container}>

      <View style={{flexDirection:"row", justifyContent:"center", marginTop:"5%"}}>
        <Text>Notificações GERAIS</Text>
      </View>
      
      <FlatList
        data={logs.slice(0, visibleLogs)}
        onEndReached={() => setVisibleLogs(prev => prev + 20)}
        keyExtractor={(item) => item.log_id.toString()}
        renderItem={({item}) => (
          <View style={[styles.viewRow, {gap:"5%"}]}>
            
            <View style={[styles.textCircle, {flexDirection:"column", gap:'4%', paddingVertical:"10%"}]}>
              <Text><Text style={{fontWeight:"bold"}}>Nome da tabela: </Text>{item.table_name}</Text>
              <Text><Text style={{fontWeight:"bold"}}>Tipo da Ação: </Text>{item.action_type}</Text>
              <Text><Text style={{fontWeight:"bold"}}>Nome do responsável: </Text>{item.target_name}</Text>
              <Text><Text style={{fontWeight:"bold"}}>Nome do usuário responsável: </Text>{item.responsible_name}</Text>
              <Text><Text style={{fontWeight:"bold"}}>Data de registro: </Text>{item.log_date}</Text>
            </View>

          </View>
        )} 
      />
    </View>
    </MidOverlayDefault>
  )
}


const styles = StyleSheet.create({

  container: {
    marginTop:10,
    width:"97%",
    height:"80%",
  },

  viewRow: {
    flex: 1,
    flexDirection: "row"
  },  

  textCircle: {
    marginTop:10,
    padding: 12,
    borderWidth: 1.5,
    borderColor: colors.black,
    justifyContent:"center",
    borderRadius: 12,
    width:"100%",
  },

})