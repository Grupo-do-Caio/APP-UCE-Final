import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, Image, ActivityIndicator, ScrollView} from 'react-native';
import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons, Feather } from '@expo/vector-icons';
import Svg, { Circle } from 'react-native-svg';
import { Modal } from 'react-native';
import Progresso from './progresso';

const ProgressCircle = ({ percent = 0 }) => {

  const radius = 30;
  const strokeWidth = 6;
  const size = 70;

  const circumference = 2 * Math.PI * radius;

  const progress = Math.min(Math.max(percent, 0), 100);

  const strokeDashoffset =
    circumference - (circumference * progress) / 100;

  return (
    <View style={{ width: size, height: size }}>

      <Svg width={size} height={size}>

        <Circle
          stroke="#e6e6e6"
          fill="none"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
        />

        <Circle
          stroke="green"
          fill="none"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          rotation="-90"
          originX={size / 2}
          originY={size / 2}
        />

      </Svg>

      <View style={styles.circleText}>
        <Text style={styles.percent}>
          {progress}%
        </Text>
      </View>

    </View>
  );
};

const Home = ({ navigation }) => {

  const [homeData, setHomeData] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [Message, setMessage] = useState('');
  const [error, setError] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    iniciar();
  }, []);

  const iniciar = async () => {

    const token = await AsyncStorage.getItem('token');
    // await AsyncStorage.removeItem('token');

    if (!token) {

      setMessage('Você não está logado');
      setError(true);
      setModalVisible(true);

      setLoading(false);

      navigation.navigate('Entrar');

      return;
    }

    fetchHome(token);
  };

  async function irParaExercicio() {

  try {

    const token = await AsyncStorage.getItem('token');

    // lista exercícios
    const response = await fetch(
      'http://185.217.125.219:3000/api/v1/app/home/plan/exercises',
      {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const data = await response.json();

    if (!data?.items || data.items.length === 0) {

      setMessage('Nenhum exercício encontrado');
      setError(true);
      setModalVisible(true);

      return;
    }

    const exercicioBase =
      data.items.find(item => !item.completedToday) ||
      data.items[0];

    const detalhesResponse = await fetch(
      `http://185.217.125.219:3000/api/v1/app/home/plan/exercises/${exercicioBase.prescriptionItemId}`,
      {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const exercicioCompleto =
      await detalhesResponse.json();

    console.log(
      'EXERCICIO COMPLETO:',
      exercicioCompleto
    );

    navigation.navigate('Exercicio', {
      exercicio: exercicioCompleto
    });

    } catch (error) {

      console.log(error);

      setMessage('Erro ao abrir exercício');
      setError(true);
      setModalVisible(true);
    }
  }

  const fetchHome = async (token) => {

    try {

      const token = await AsyncStorage.getItem('token');

      // HOME
      const homeResponse = await fetch(
        'http://185.217.125.219:3000/api/v1/app/home',
        {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      const homeJson = await homeResponse.json();

      console.log('HOME:', homeJson);

      setHomeData(homeJson);

      // Dados do usuario
      const profileResponse = await fetch(
        'http://185.217.125.219:3000/api/v1/app/home/profile',
        {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      const profileJson = await profileResponse.json();

      console.log('PROFILE:', profileJson);

      setProfile(profileJson);

    } catch (error) {

      console.log('Erro ao buscar dados:', error);

    } finally {

      setLoading(false);

    }
  };

  function alterarParaPerfil() {
    navigation.navigate('Perfil');
  }

  function alterarParaRelatos() {
    navigation.navigate('Relatos');
  }

  function alterarProgresso() {
    navigation.navigate('Progresso');
  }

  function getStatus(percent) {

    if (percent <= 30) {
      return 'Você precisa se exercitar';
    }

    if (percent <= 70) {
      return 'Você está indo bem!';
    }

    return 'Parabéns pelo resultado da semana!';
  }

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="green" />
      </View>
    );
  }

  return (
    <View style={styles.container}>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >

        <View style={styles.notificacaoContainer}>
          <Ionicons
            style={styles.notificacao}
            name="notifications-outline"
            size={24}
            color="green"
          />
        </View>

        <View style={styles.bgContainer}>

          <StatusBar style="dark" />

          <View style={styles.header}>

            <View>

              <Text style={styles.title}>
                Olá, {profile?.profile?.name?.split(' ')[0] || 'Usuário'}!
              </Text>

              <Text style={styles.subtitle}>
                Seu cuidado diário faz toda a diferença na sua recuperação.
              </Text>
            </View>
          </View>

          <Image
            source={require('../assets/fisioterapia-preventiva.png')}
            style={styles.bg}
            resizeMode="cover"
          />

        </View>

        <View style={styles.card}>

          <View style={styles.rowBetween}>

            <Text style={styles.cardTitle}>
              Seu plano de hoje
            </Text>

            <Text style={styles.greenText}>
              {homeData?.plan?.totalExercises || 0} exercício(s)
            </Text>

          </View>

          {homeData?.nextExercise ? (

          <>
          
            <View style={styles.exerciseBox}>

              <View style={{ flex: 1 }}>

                <Text style={styles.exerciseTitle}>
                  {homeData?.nextExercise?.exerciseName}
                </Text>

                <Text style={styles.exerciseSub}>
                  {homeData?.nextExercise?.problem} •{' '}
                  {homeData?.nextExercise?.objective}
                </Text>

                <View style={styles.timeRow}>

                  <Feather
                    name="clock"
                    size={14}
                    color="#555"
                  />

                  <Text style={styles.timeText}>
                    Exercício recomendado
                  </Text>

                </View>

              </View>

              <Image
                source={require('../assets/download.png')}
                style={styles.image}
              />

            </View>

            <TouchableOpacity
              style={styles.button}
              onPress={irParaExercicio}
            >
              <Text style={styles.buttonText}>
                Iniciar exercício
              </Text>
            </TouchableOpacity>

          </>

          ) : (

            <View style={styles.semExercicioContainer}>

              <Ionicons
                name="checkmark-circle"
                size={60}
                color="green"
              />

              <Text style={styles.semExercicioTitulo}>
                Todos os exercícios concluídos
              </Text>

              <Text style={styles.semExercicioTexto}>
                Você finalizou todas as atividades de hoje.
                Parabéns pelo progresso!
              </Text>

            </View>

          )}

        </View>

        <View style={styles.card}>

          <Text style={styles.cardTitle}>
            Seu progresso
          </Text>

          <View style={styles.progressRow}>

  <ProgressCircle
    percent={homeData?.plan?.percentCompleted || 0}
  />

  <View style={styles.progressInfo}>

    <Text style={styles.progressTitle}>
      {getStatus(homeData?.plan?.percentCompleted || 0)}
    </Text>

    <Text style={styles.progressSub}>
      {homeData?.motivation?.message || 'Continue assim'}
    </Text>

  </View>

</View>
        </View>
      </ScrollView>

      <View style={styles.bottomNav}>

        <View style={styles.navItem}>
          <Ionicons name="home" size={20} color="green" />
          <Text style={styles.active}>Início</Text>
        </View>

        <View style={styles.navItem}>
          <Ionicons name="barbell" size={20} color="#999" />
          <Text style={styles.navText}>Exercícios</Text>
        </View>

        <TouchableOpacity style={styles.navItem} onPress={alterarParaRelatos}>
          <Ionicons name="calendar-outline" size={20} color="#999" />
          <Text style={styles.navText}>Relatos</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={alterarProgresso}>
          <Ionicons name="stats-chart" size={20} color="#999" />
          <Text style={styles.navText}>Progresso</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={alterarParaPerfil}
        >
          <Ionicons name="person" size={20} color="#999" />
          <Text style={styles.navText}>Perfil</Text>
        </TouchableOpacity>
      </View>

      <Modal
        transparent={true}
        animationType="fade"
        visible={modalVisible}
        >
            <View style={styles.ModalContainer}>
        
                <View style={styles.errorBox}>
                <Text style={[
                    styles.errorTitle,
                    { color: error ? '#a94442' : 'green' }
                ]}>
                    {error ? 'Erro' : 'Sucesso'}
                </Text>

                <Text style={styles.errorText}>
                    {Message}
                </Text>

                <TouchableOpacity
                    style={[
                    styles.errorButton,
                    { backgroundColor: error ? '#a94442' : 'green' }
                    ]}
                    onPress={() => setModalVisible(false)}
                >
                    <Text style={styles.errorButtonText}>Fechar</Text>
                </TouchableOpacity>
                </View>
            </View>
        </Modal>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({

  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    padding: 20,
    justifyContent: 'space-between',
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },

  subtitle: {
    fontSize: 14,
    color: '#555',
    marginTop: 5,
    width: 160,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
  },

  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  cardTitle: {
    fontWeight: 'bold',
    marginTop: 2,
    marginBottom: 10
  },

  greenText: {
    color: 'green',
  },

  exerciseBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f7f7f7',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
  },

  exerciseTitle: {
    fontWeight: 'bold',
  },

  exerciseSub: {
    fontSize: 12,
    color: '#555',
    marginTop: 5,
    marginBottom: 15
  },

  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  timeText: {
    fontSize: 12,
    marginLeft: 5,
    color: 'green',
  },

  image: {
    width: 80,
    height: 80,
    borderRadius: 10,
  },

  button: {
    backgroundColor: 'green',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  progressRow: {
  flexDirection: 'row',
  alignItems: 'flex-start',
  marginTop: 10,
},

progressInfo: {
  flex: 1,
  marginLeft: 15,
},

progressTitle: {
  fontWeight: 'bold',
  fontSize: 15,
},

progressSub: {
  color: '#555',
  marginTop: 5,
},

  circleText: {
    position: 'absolute',
    width: 70,
    height: 70,
    alignItems: 'center',
    justifyContent: 'center',
  },

  percent: {
    fontWeight: 'bold',
    fontSize: 16
  },

  progressTitle: {
    fontWeight: 'bold',
    marginLeft: 15
  },

  progressSub: {
    color: '#555',
    marginRight: 5,
    marginLeft: 15,
    width: 180
  },

  heartRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5
  },

  notificacao: {
    marginTop: 20,
  },

  bottomNav: {
    position: 'absolute',
  bottom: 20,
  left: 20,
  right: 20,

  flexDirection: 'row',
  justifyContent: 'space-around',
  paddingVertical: 12,

  backgroundColor: '#fff',
  borderRadius: 20,

  elevation: 10, // Android
  shadowColor: '#000', // iOS
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.2,
  shadowRadius: 5,
  },

  navItem: {
    alignItems: 'center',
  },

  navText: {
    fontSize: 12,
    color: '#999',
  },

  active: {
    color: 'green',
    fontWeight: 'bold',
    fontSize: 12,
  },

  bg: {
    height: 150,
    width: 190,
    marginTop: 10,
    marginBottom: 30,
    marginRight: '30%'
  },

  bgContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },

  notificacaoContainer: {
    width: '100%',
    alignItems: 'flex-end',
    height: 0,
    padding: 0,
    margin: 0
  },

  // Modal
  ModalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  errorBox: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    width: '80%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5, 
  },

  errorTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#a94442',
    marginBottom: 10,
  },

  errorText: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    marginBottom: 15,
  },

  errorButton: {
    backgroundColor: '#a94442',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },

  errorButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});