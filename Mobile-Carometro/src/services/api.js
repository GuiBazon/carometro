import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

const api = axios.create({
    baseURL:"http://10.89.240.37:5000/carometro",
    headers:{
        'Accept':'application/json',
    }
});

api.interceptors.request.use(
    async(config) => {
        const token = await AsyncStorage.getItem("@token")

        if(token) {
            config.headers["Authorization"] = token;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error)
    }
)

const sheets = {
    // ROTAS DE USUÁRIO
    getUsers: () => api.get("/users"),
    postLogin: (user) => api.post('/auth/login', user),
    postCadastro: (user) => api.post('/users', user),
    editUser: (user_id, data) => api.patch(`/users/${user_id}`, data),
    deleteUsers: (user_id) => api.delete(`/users/${user_id}`),
    attPass: (users) => api.patch(`/users/me/password`, users),
    resetPass: (user_id) => api.patch(`/users/${user_id}/reset-password/`),

    // ROTAS DE CURSOS
    assignUser: (course_id, data) => api.post(`/courses/${course_id}/users`, data),
    getAllCourses: () => api.get("/courses"),
    postCourse: (course) => api.post('/courses', course),
    editCourse: (courseId, data) => api.patch(`/courses/${courseId}`, data),
    deleteCourse: (courseId) => api.delete(`/courses/${courseId}`),

    // ROTAS DE TURMAS
    getAllClasses: () => api.get("/classes"),
    getClassesUser: () => api.get('/classes/me'),
    postClass: (data) => api.post("/classes", data),
    editClass: (classId, data) => api.patch(`/classes/${classId}`, data),
    deleteClass: (classId) => api.delete(`/classes/${classId}`),

    // ROTAS DE OCORRÊNCIA
    getIncidentsByAluno: (studentId) => api.get(`/incidents/student/${studentId}`),
    getAllIncidents: () => api.get(`/incidents`),
    postIncidents: (data) => api.post(`/incidents`, data),
    editIncidents: (incidentId, data) => api.patch(`/incidents/${incidentId}`, data),
    deleteIncidents: (incidentId) => api.delete(`/incidents/${incidentId}`),

    // ROTAS DE ALUNOS
    getAlunosByClass: (classId) => api.get(`/students/class/${classId}`),
    postAlunos: (data) => api.post("/students", data),
    editAlunos: (studentId, data) => api.patch(`/students/${studentId}`, data),
    deleteAlunos: (studentId) => api.delete(`/students/${studentId}`),

    // ROTAS DE LOG
    getAllLogs: () => api.get('/logs')
}

export default sheets;