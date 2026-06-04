import React, { useEffect, useState } from 'react';
import {View, Text, StyleSheet, Image, TouchableOpacity, ActivityIndicator, ScrollView, Modal
} from 'react-native';

import { StatusBar } from 'expo-status-bar';
import { Ionicons, MaterialIcons, Feather } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Perfil = ({ navigation }) => {

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const [modalVisible, setModalVisible] = useState(false);
  const [Message, setMessage] = useState('');
  const [error, setError] = useState(false);

  useEffect(() => {
    verificarToken();
  }, []);

  const verificarToken = async () => {

    const token = await AsyncStorage.getItem('token');

    if (!token) {

      setMessage('Você não está logado');
      setError(true);
      setModalVisible(true);

      setLoading(false);

      navigation.navigate('Entrar');

      return;
    }

    fetchProfile(token);
  };

  const fetchProfile = async (token) => {

    try {

      const response = await fetch(
        'http://185.217.125.219:3000/api/v1/app/home/profile',
        {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      const json = await response.json();

      console.log(json);

      setData(json);

    } catch (error) {

      console.log('Erro ao buscar perfil:', error);

      setMessage('Erro ao carregar perfil');
      setError(true);
      setModalVisible(true);

    } finally {

      setLoading(false);

    }
  };

  async function sair() {

    await AsyncStorage.removeItem('token');

    navigation.navigate('Entrar');
  }

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="green" />
      </View>
    );
  }

  function alterarParaPerfil() {
    navigation.navigate('Perfil');
  }

  function alterarParaRelatos() {
    navigation.navigate('Relatos');
  }

  function alterarProgresso() {
    navigation.navigate('Progresso');
  }

  function alterarHome() {
    navigation.navigate('Home');
  }

  return (
    <View style={styles.container}>
      <ScrollView
        style={{ flex: 1, backgroundColor: '#f2f2f2' }}
        contentContainerStyle={{ padding: 20, paddingBottom: 80 }}
        showsVerticalScrollIndicator={false}
      >

        <StatusBar style="dark" />

        <Text style={styles.header}>
          {data?.app?.name || 'Aplicativo'}
        </Text>

        <View style={styles.profileContainer}>

          <Image
            source={{
              uri:
                data?.profile?.photoUrl ||
                'https://i.pravatar.cc/150?img=5'
            }}
            style={styles.avatar}
          />

          <Text style={styles.name}>
            {data?.profile?.name || 'Usuário'}
          </Text>

          <Text style={styles.cpf}>
            ID: #{data?.profile?.id || '000'}-REHAB
          </Text>

        </View>

        <View style={styles.card}>

          <Text style={styles.cardTitle}>
            Fisioterapeuta Responsável
          </Text>

          <View style={styles.row}>

            <Image
              source={{ uri: 'https://i.pravatar.cc/100?img=12' }}
              style={styles.smallAvatar}
            />

            <View>

              <Text style={styles.cardName}>
                {data?.responsibleStudent?.name || 'Não informado'}
              </Text>

              <Text style={styles.cardSubtitle}>
                {data?.course?.name || 'Curso não informado'}
              </Text>

            </View>

          </View>

        </View>

        <View style={styles.card}>

          <Text style={styles.cardTitle}>
            Coordenador Responsável
          </Text>

          <View style={styles.row}>

            <Image
              source={{ uri: 'https://i.pravatar.cc/100?img=32' }}
              style={styles.smallAvatar}
            />

            <View>

              <Text style={styles.cardName}>
                {data?.coordinator?.name || 'Não informado'}
              </Text>

              <Text style={styles.cardSubtitle}>
                Especialista Ortopédica
              </Text>

            </View>

          </View>

        </View>

        <View style={styles.metaBox}>

          <Text style={styles.metaTitle}>
            Meta Semanal
          </Text>

          <Text style={styles.metaValue}>
            {data?.weeklyProgress?.percentCompleted || 0}% Concluído
          </Text>

          <View style={styles.progressBar}>

            <View
              style={[
                styles.progress,
                {
                  width: `${data?.weeklyProgress?.percentCompleted || 0}%`
                }
              ]}
            />

          </View>

        </View>

        <View style={styles.options}>

          <Text style={styles.sectionTitle}>
            CONFIGURAÇÕES E SUPORTE
          </Text>

          <TouchableOpacity style={styles.optionItem}>

            <View style={styles.optionLeft}>
              <Ionicons name="alarm-outline" size={22} color="green" />
              <Text style={styles.optionText}>Lembretes</Text>
            </View>

            <Feather name="chevron-right" size={20} color="#999" />

          </TouchableOpacity>

          <TouchableOpacity style={styles.optionItem}>

            <View style={styles.optionLeft}>
              <Ionicons
                name="notifications-outline"
                size={22}
                color="green"
              />
              <Text style={styles.optionText}>Notificações</Text>
            </View>

            <Feather name="chevron-right" size={20} color="#999" />

          </TouchableOpacity>

          <TouchableOpacity style={styles.optionItem}>

            <View style={styles.optionLeft}>
              <MaterialIcons
                name="security"
                size={22}
                color="green"
              />
              <Text style={styles.optionText}>
                Privacidade e Dados
              </Text>
            </View>

            <Feather name="chevron-right" size={20} color="#999" />

          </TouchableOpacity>

        </View>

        <TouchableOpacity
          style={styles.logout}
          onPress={sair}
        >
          <Text style={styles.logoutText}>
            Sair
          </Text>
        </TouchableOpacity>

        <Text style={styles.version}>
          v2.4.0
        </Text>
      </ScrollView>
      

      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={alterarHome}>
          <Ionicons name="home" size={20} color="#999" />
          <Text style={styles.navText}>Início</Text>
        </TouchableOpacity>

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
          <Ionicons name="person" size={20} color="green" />
          <Text style={styles.navActive}>Perfil</Text>
        </TouchableOpacity>
      </View>

      <Modal
        transparent={true}
        animationType="fade"
        visible={modalVisible}
      >

        <View style={styles.ModalContainer}>

          <View style={styles.errorBox}>

            <Text
              style={[
                styles.errorTitle,
                { color: error ? '#a94442' : 'green' }
              ]}
            >
              {error ? 'Erro' : 'Sucesso'}
            </Text>

            <Text style={styles.errorText}>
              {Message}
            </Text>

            <TouchableOpacity
              style={[
                styles.errorButton,
                {
                  backgroundColor:
                    error ? '#a94442' : 'green'
                }
              ]}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.errorButtonText}>
                Fechar
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default Perfil;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
  },

  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  header: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 20,
  },

  profileContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 50,
    marginBottom: 10,
  },

  name: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  cpf: {
    color: '#777',
  },

  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },

  cardTitle: {
    fontSize: 12,
    color: '#888',
    marginBottom: 10,
  },

  cardName: {
    fontWeight: 'bold',
  },

  cardSubtitle: {
    color: '#555',
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  smallAvatar: {
    width: 45,
    height: 45,
    borderRadius: 10,
    marginRight: 10,
  },

  metaBox: {
    backgroundColor: '#dff0e0',
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
  },

  metaTitle: {
    fontSize: 12,
    color: '#555',
  },

  metaValue: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 5,
    color: 'green',
  },

  progressBar: {
    height: 8,
    backgroundColor: '#ccc',
    borderRadius: 10,
  },

  progress: {
    height: '100%',
    backgroundColor: 'green',
    borderRadius: 10,
  },

  options: {
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 10,
    color: '#999',
    marginBottom: 10,
  },

  optionItem: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  optionText: {
    marginLeft: 10,
  },

  logout: {
    backgroundColor: '#e6cccc',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },

  logoutText: {
    color: '#a94442',
    fontWeight: 'bold',
  },

  version: {
    textAlign: 'center',
    marginTop: 10,
    color: '#777',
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

    elevation: 10,
    shadowColor: '#000', 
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
    elevation: 5,
  },

  errorTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  errorText: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    marginBottom: 15,
  },

  errorButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },

  errorButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});