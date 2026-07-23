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
import SearchInput from "../components/searchInput/SearchInput";

export default function IncidentsScreen ({navigation}) {
  const [incidents, setIncidents] = useState([]);
  const [student, setStudent] = useState({});
  const [search, setSearch] = useState("");
  const [userLogged, setUserLogged] = useState({})
  const [reload, setReload] = useState(0)

  const [modalDelete, openModalDelete] = useState({
    visible: false,
    type: "",
    message: ""
  })

  const[deleteIncident, setDeleteIncident] = useState(null)

  const [modalEdit, openModalEdit] = useState({
    visible: false,
    type: "",
    message: ""
  })
  const[editIncident, setEditIncident] = useState(null)

  async function getIncidentsByStudent(studentId){
    try {
      const response = await api.getIncidentsByAluno(studentId)
      setIncidents(response.data.data)
    } 
    catch (error) {
      console.log("Erro na requisição:", error)
    }
  }

  const deleteIncidents = async (incident) => {
    try {
      await api.deleteIncidents(incident.incident_id)

      openModalDelete({
        visible: true,
        type: "success",
        message: response.data.message
      })

    } 
    catch (error) {
      openModalDelete({
        visible:true,
        type:"error",
        message: error.response.data.message
      })
      console.log(error)
    }
    finally {
      closeModalDelete()
      setDeleteIncident(null)
    }
  }

  const closeModalDelete = () => {
    openModalDelete({...modalDelete, visible:false});
    setReload((prev) => prev + 1)
  }

  const closeModalEdit = () => {
    openModalEdit({...modalEdit, visible:false});
    setReload((prev) => prev + 1)
  }

  const filteredIncidents = incidents.filter((incidents) => {
    return incidents.incident_type.toLowerCase().includes(search.toLowerCase()) ||
    incidents.incident_description.toLowerCase().includes(search.toLowerCase())
  })

  useEffect(() => {
    async function loadUsers() {
        const user = await AsyncStorage.getItem("@loggedUser")

        if (user) {
            const parsed = JSON.parse(user);
            setUserLogged(parsed)
        }
    }
    loadUsers();
  }, [])

  useEffect(() => {
    async function loadStudent() {
        const student = await AsyncStorage.getItem("@studentIncidentId")

        if (student) {
            const parsed = JSON.parse(student);
            setStudent(parsed);
        }
    }
    loadStudent();
  }, [])

  useEffect(() => {
        if (student) {
            getIncidentsByStudent(student.student_id);
        }
  }, [student, reload]);

  return(
    <MidOverlayDefault 
      navigation={navigation}
      title={`Ocorrências do Aluno -> \n${student.student_name}`}
      subtitle="Adicionar uma ocorrência a este aluno ? -->"
      goWhere="RegisterIncident"
      addButton = {true}
    >

    <ModalCustom
        modal={modalDelete}
        messageButton={"Excluir"}
        firstIcon={"🗑🗓"}
        onClose={() => closeModalDelete()}
        onConfirm={() => deleteIncidents(deleteIncident)}
        topBorderColor={colors.error}
        modalType="decisionModal"
    />

    <ModalCustom 
        modal={modalEdit}
        firstIcon="✏"
        messageButton="Atualizar Ocorrência"
        onClose={closeModalEdit}
        modalType="editIncident"
        target={editIncident}
        topBorderColor={colors.warning}
    />

    <SearchInput value={search} onChange={setSearch} page="Ocorrência -->"/>

    <View style={styles.container}>

      <View style={{flexDirection:"row", justifyContent:"space-between", marginLeft:"10%", marginRight:"9%"}}>
        <Text>OCORRÊNCIA</Text>
        <Text>AÇÕES</Text>
      </View>
      
      <FlatList
        data={filteredIncidents}
        keyExtractor={(item) => item.incident_id.toString()}
        renderItem={({item}) => (
          <View style={[styles.viewRow, {gap:"5%"}]}>
            
            <View style={[styles.textCircle, {flexDirection:"column", gap:'4%', paddingVertical:"10%"}]}>
              <Text><Text style={{fontWeight:"bold"}}>Tipo do ocorrido: </Text>{item.incident_type}</Text>
              <Text><Text style={{fontWeight:"bold"}}>Descrição do ocorrido: </Text>{item.incident_description}</Text>
              <Text><Text style={{fontWeight:"bold"}}>Data do ocorrido: </Text>{item.incident_date}</Text>
            </View>

            <View style={[styles.viewRow, styles.switchCircle]}>

            <View style={[styles.viewRow, {alignItems:"center", justifyContent:"center"}]}>

                <TouchableOpacity onPress={() => {setEditIncident(item); openModalEdit(prev => ({...prev, visible:true}))}}>
                    <MaterialIcons name="edit" size={37} color={colors.warning}/>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => {setDeleteIncident(item); openModalDelete({
                  visible:true, 
                  message: `Você deseja deletar a Ocorrência: ${item.incident_id} ?`, 
                  })}}>
                    <MaterialIcons name="delete" size={37} color={colors.error}/>
                </TouchableOpacity>
            </View>
              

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
    width:"65%",
  },
  

  switchCircle: {
    marginTop:10,
    padding: 12,
    borderWidth: 1.5,
    borderColor: colors.black,
    justifyContent:"center",
    borderRadius: 12,
    width:"25%"
  },

})