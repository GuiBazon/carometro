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

export default function AllIncidentsScreen ({navigation}) {
  const [incidents, setIncidents] = useState([]);
  
  async function getAllIncidents(){
    try {
      const response = await api.getAllIncidents()
      setIncidents(response.data.data)
    } 
    catch (error) {
      console.log("Erro na requisição:", error)
    }
  }

  useEffect(() => {
        getAllIncidents();
  }, []);

  return(
    <MidOverlayDefault 
      navigation={navigation}
      title={`Ocorrências Gerais do Sistema`}
      subtitle={`Visualize aqui o registro de ocorrências \nDeseja alterar/excluir uma ocorrência ?\nTrate cada aluno individualmente !`}
    >

    <View style={styles.container}>

      <View style={{flexDirection:"row", justifyContent:"center", marginTop:"5%"}}>
        <Text>OCORRÊNCIAS GERAIS</Text>
      </View>
      
      <FlatList
        data={incidents}
        keyExtractor={(item) => item.incident_id.toString()}
        renderItem={({item}) => (
          <View style={[styles.viewRow, {gap:"5%"}]}>
            
            <View style={[styles.textCircle, {flexDirection:"column", gap:'4%', paddingVertical:"10%"}]}>
              <Text><Text style={{fontWeight:"bold"}}>Aluno alvo: </Text>{item.student_name}</Text>
              <Text><Text style={{fontWeight:"bold"}}>Usuário criador: </Text>{item.user_name}</Text>
              <Text><Text style={{fontWeight:"bold"}}>Tipo do ocorrido: </Text>{item.incident_type}</Text>
              <Text><Text style={{fontWeight:"bold"}}>Descrição do ocorrido: </Text>{item.incident_description}</Text>
              <Text><Text style={{fontWeight:"bold"}}>Data do ocorrido: </Text>{item.incident_date}</Text>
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