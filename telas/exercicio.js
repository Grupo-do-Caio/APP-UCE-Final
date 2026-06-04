import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, Image, ScrollView, Modal, ActivityIndicator } from 'react-native';

import { WebView } from 'react-native-webview';

import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

import React, { useState, useEffect } from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

const Exercicio = ({ navigation, route }) => {

  const [modalVisible, setModalVisible] = useState(false);
  const [Message, setMessage] = useState('');
  const [error, setError] = useState(false);
  const [concluindo, setConcluindo] = useState(false);

  const exercicio = route.params?.exercicio;

  useEffect(() => {

    const verificarToken = async () => {

      const token = await AsyncStorage.getItem('token');

      if (!token) {

        setMessage('Você não está logado');
        setError(true);
        setModalVisible(true);

        navigation.navigate('Entrar');
      }
    };

    verificarToken();

  }, []);

  async function concluirAtividade() {

    if (concluindo) return;

    setConcluindo(true);

    try {

      const token = await AsyncStorage.getItem('token');

      const response = await fetch(
        `http://185.217.125.219:3000/api/v1/app/home/plan/exercises/${exercicio?.prescriptionItemId}/complete`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      const data = await response.json();

      console.log('EXERCICIO CONCLUIDO:', data);

      if (!response.ok) {

        setMessage(
          data.message || 'Erro ao concluir exercício'
        );

        setError(true);
        setModalVisible(true);

        return;
      }

      setMessage(
        data.message ||
        'Exercício concluído com sucesso'
      );

      setError(false);
      setModalVisible(true);

      navigation.navigate(
        'Feedback',
        {
          executionId: data.executionId,
          exercicio
        }
      );

    } catch (error) {

      console.log(error);

      setMessage('Erro ao concluir exercício');

      setError(true);
      setModalVisible(true);
    } finally {

      setConcluindo(false);

    }
  }

  const passos = [
    {
      numero: 1,
      titulo: 'Descrição',
      descricao:
        exercicio?.description || 'Sem descrição',
      ativo: true
    },
    {
      numero: 2,
      titulo: 'Instruções',
      descricao:
        exercicio?.instructions || 'Sem instruções',
      ativo: true
    },
    {
      numero: 3,
      titulo: 'Objetivo',
      descricao:
        exercicio?.taxonomy?.objective || 'Sem objetivo',
      ativo: false
    }
  ];

  return (

    <View style={styles.container}>

      <StatusBar style="dark" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >

        <View style={styles.tagsContainer}>

          <View style={styles.tag}>
            <Text style={styles.tagText}>
              {exercicio?.taxonomy?.axis || 'SEM EIXO'}
            </Text>
          </View>

          <View style={styles.tag}>
            <Text style={styles.tagText}>
              {exercicio?.taxonomy?.objective || 'SEM OBJETIVO'}
            </Text>
          </View>

        </View>

        <Text style={styles.title}>
          {exercicio?.title || 'Exercício'}
        </Text>

        <View style={styles.videoContainer}>

          <WebView
            style={styles.video}
            javaScriptEnabled={true}
            domStorageEnabled={true}
            source={{
              uri:
                exercicio?.videoUrl ||
                'https://www.youtube.com/embed/FnrGqZSJtFg',
            }}
          />

        </View>

        <View style={styles.cardsContainer}>

          <View style={styles.card}>

            <View style={styles.iconBox}>

              <MaterialCommunityIcons
                name="swap-horizontal"
                size={24}
                color="#116b1c"
              />

            </View>

            <View>

              <Text style={styles.cardLabel}>
                SÉRIES
              </Text>

              <Text style={styles.cardValue}>
                {exercicio?.metrics?.series || '--'}
              </Text>

              <Text style={styles.cardSubtitle}>
                Séries
              </Text>

            </View>

          </View>

          <View style={styles.card}>

            <View style={styles.iconBox}>

              <MaterialCommunityIcons
                name="dumbbell"
                size={24}
                color="#116b1c"
              />

            </View>

            <View>

              <Text style={styles.cardLabel}>
                VOLUME
              </Text>

              <Text style={styles.cardValue}>
                {exercicio?.metrics?.volume || '--'}
              </Text>

              <Text style={styles.cardSubtitle}>
                Repetições
              </Text>

            </View>

          </View>

        </View>

        <Text style={styles.sectionTitle}>
          Informações
        </Text>

        <View style={styles.timeline}>

          {passos.map((item, index) => (

            <View
              key={index}
              style={styles.timelineItem}
            >

              {index !== passos.length - 1 && (
                <View style={styles.line} />
              )}

              <View
                style={[
                  styles.circle,
                  !item.ativo &&
                    styles.circleInactive
                ]}
              >

                <Text
                  style={[
                    styles.circleText,
                    !item.ativo &&
                      styles.circleTextInactive
                  ]}
                >
                  {item.numero}
                </Text>

              </View>

              <View style={styles.timelineContent}>

                <Text style={styles.timelineTitle}>
                  {item.titulo}
                </Text>

                <Text style={styles.timelineDescription}>
                  {item.descricao}
                </Text>

              </View>

            </View>

          ))}

        </View>

        <View style={styles.tipContainer}>

          <Image
            source={require('../assets/UnifaeCare.jpg')}
            style={styles.tipLogo}
          />

          <View style={styles.tipTextContainer}>

            <Text style={styles.tipTitle}>
              Dicas da Fisioterapeuta
            </Text>

            <Text style={styles.tipText}>
              {exercicio?.physiotherapistNotes ||
                'Sem observações'}
            </Text>

          </View>

        </View>

         {/* Esperando o servidor retornar + o botao de concluir*/}
        <TouchableOpacity
          style={[
            styles.button,
            concluindo && styles.buttonDisabled
          ]}
          onPress={concluirAtividade}
          disabled={concluindo}
        >

          {concluindo ? (
            <View style={styles.loadingButton}>

              <ActivityIndicator
                size="small"
                color="#fff"
              />

              <Text style={styles.buttonText}>
                Concluindo...
              </Text>

            </View>
          ) : (
            <Text style={styles.buttonText}>
              Concluir Atividade
            </Text>
          )}

        </TouchableOpacity>

      </ScrollView>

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
                {
                  color:
                    error
                      ? '#a94442'
                      : 'green'
                }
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
                    error
                      ? '#a94442'
                      : 'green'
                }
              ]}
              onPress={() =>
                setModalVisible(false)
              }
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

export default Exercicio;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f3f3f3',
  },

  scroll: {
    padding: 24,
    paddingBottom: 40,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'green',
  },

  headerLogo: {
    width: 40,
    height: 40,
    borderRadius: 100,
  },

  tagsContainer: {
    flexDirection: 'row',
    marginTop: 25,
    gap: 10,
  },

  tag: {
    backgroundColor: '#8ad67e',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },

  tagText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1d1d1d',
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginTop: 22,
    color: '#111',
  },

  videoContainer: {
    marginTop: 30,
    height: 220,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#ddd',
  },

  video: {
    flex: 1,
    width: '100%',
  },

  cardsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 30,
  },

  card: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 18,
    flexDirection: 'row',
    gap: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#116b1c',
  },

  iconBox: {
    width: 42,
    height: 42,
    backgroundColor: '#8ad67e',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  cardLabel: {
    fontSize: 12,
    letterSpacing: 2,
    color: '#666',
  },

  cardValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 2,
    color: '#111',
  },

  cardSubtitle: {
    fontSize: 14,
    color: '#666',
  },

  sectionTitle: {
    marginTop: 35,
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111',
  },

  timeline: {
    marginTop: 30,
  },

  timelineItem: {
    flexDirection: 'row',
    position: 'relative',
    paddingBottom: 40,
  },

  line: {
    position: 'absolute',
    left: 24,
    top: 50,
    width: 2,
    height: '100%',
    backgroundColor: '#ddd',
  },

  circle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#116b1c',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },

  circleInactive: {
    backgroundColor: '#f3f3f3',
    borderWidth: 2,
    borderColor: '#116b1c',
  },

  circleText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },

  circleTextInactive: {
    color: '#116b1c',
  },

  timelineContent: {
    flex: 1,
    marginLeft: 18,
    paddingTop: 3,
  },

  timelineTitle: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 8,
    color: '#111',
  },

  timelineDescription: {
    fontSize: 16,
    lineHeight: 28,
    color: '#333',
  },

  tipContainer: {
    marginTop: 20,
    backgroundColor: '#ececec',
    borderRadius: 20,
    padding: 18,
    flexDirection: 'row',
    gap: 14,
  },

  tipLogo: {
    width: 60,
    height: 60,
    borderRadius: 15,
  },

  tipTextContainer: {
    flex: 1,
  },

  tipTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#111',
  },

  tipText: {
    fontSize: 16,
    lineHeight: 28,
    color: '#444',
    fontStyle: 'italic',
  },

  button: {
    marginTop: 40,
    backgroundColor: '#116b1c',
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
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

  // Esperando o servidor retornar
  buttonDisabled: {
    opacity: 0.7,
  },

  loadingButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
});